/**
 * Bucket-wheel reclaimer digital twin — the actual GLB delivered for the
 * Changsha University of Science & Technology FStudio component.
 *
 * The model is bound to six motion channels (travel, slew, luff, wheel, belt,
 * tripper). three.js and the 444 KB GLB are fetched only when the viewer
 * scrolls into view, and the render loop stops when it leaves the viewport.
 */

const D2R = Math.PI / 180;
const MODEL_URL = new URL('../../assets/models/Shimen_Bucketwheel_HMI01.glb', import.meta.url).href;
const WHEEL_DIR = -1;
const BELT_DIR = -1;

const REST = { slew: -12, luff: 3 };

export function createTwin3D({ stage, loading, controlsRoot } = {}) {
  if (!stage) return;

  let THREE = null;
  let scene, camera, renderer, controls, clock, modelBox;
  let nodes = null;
  let beltInfo = null, beltTex = null;
  let beltCleats = [], beltDrums = [];
  let modelRadius = 40;
  let userMoved = false;
  let inited = false, ready = false, visible = false;
  let raf = 0, camTween = null, demo = null;
  let activeView = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    travel: 0, slew: REST.slew, luff: REST.luff, tripper: 4,
    wheelRpm: 2, wheelAngle: 0, beltSpeed: 0.3
  };

  const buttons = controlsRoot ? Array.from(controlsRoot.querySelectorAll('button')) : [];

  /* ---------- procedural belt texture ---------- */
  function makeBeltTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 336;
    const g = c.getContext('2d');
    g.fillStyle = '#24282b'; g.fillRect(0, 0, 256, 336);
    g.strokeStyle = 'rgba(196,206,214,.5)'; g.lineWidth = 7; g.lineCap = 'butt';
    for (const o of [0, 128]) {
      g.beginPath(); g.moveTo(o + 14, 0); g.lineTo(o + 78, 336); g.stroke();
      g.beginPath(); g.moveTo(o + 70, 0); g.lineTo(o + 6, 336); g.stroke();
    }
    g.fillStyle = '#cbd5dc';
    g.fillRect(0, 0, 4.5, 336); g.fillRect(251.5, 0, 4.5, 336);
    g.fillStyle = '#8d99a3';
    for (let y = 26; y < 336; y += 46) {
      g.beginPath(); g.arc(2.2, y, 2.3, 0, 6.283); g.fill();
      g.beginPath(); g.arc(253.8, y, 2.3, 0, 6.283); g.fill();
    }
    g.fillStyle = 'rgba(14,17,19,.9)'; g.fillRect(0, 0, 256, 9); g.fillRect(0, 327, 256, 9);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    return tex;
  }

  function makeDrumTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 24;
    const g = c.getContext('2d');
    g.fillStyle = '#5f6b75'; g.fillRect(0, 0, 256, 24);
    g.fillStyle = '#d9e0e6';
    for (let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 13, 24);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function buildBeltVisual(beltNode) {
    const bb = new THREE.Box3();
    beltNode.traverse((o) => {
      if (o.isMesh && o.geometry) { o.geometry.computeBoundingBox(); bb.union(o.geometry.boundingBox); }
    });
    if (bb.isEmpty()) return;
    const x0 = bb.min.x, x1 = bb.max.x, y0 = bb.min.y;
    const W = bb.max.y - y0, L = x1 - x0, topZ = bb.max.z;
    beltInfo = { x0, x1, y0, W, L, topZ, pitch: 1.0, travel: 0, spin: 0 };

    beltTex = makeBeltTexture();
    beltNode.traverse((o) => {
      if (!o.isMesh) return;
      const pos = o.geometry.attributes.position;
      if (!pos) return;
      const uv = new Float32Array(pos.count * 2);
      for (let i = 0; i < pos.count; i++) {
        uv[i * 2] = (pos.getX(i) - x0) / beltInfo.pitch;
        uv[i * 2 + 1] = (pos.getY(i) - y0) / W;
      }
      o.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      o.material = new THREE.MeshStandardMaterial({
        map: beltTex, roughness: .92, metalness: 0, color: 0xffffff, side: THREE.DoubleSide
      });
    });

    const cleatGeo = new THREE.BoxGeometry(.07, W * .9, .11);
    const cleatMat = new THREE.MeshStandardMaterial({ color: 0xd3dae0, roughness: .5, metalness: .28 });
    const n = Math.max(1, Math.round(L / beltInfo.pitch));
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(cleatGeo, cleatMat);
      m.position.set(x0 + i * beltInfo.pitch, 0, topZ + .055);
      beltNode.add(m); beltCleats.push(m);
    }

    const r = .22, drumTex = makeDrumTexture();
    const drumMat = new THREE.MeshStandardMaterial({ map: drumTex, roughness: .45, metalness: .5 });
    for (const x of [x0 + .12, x1 - .12]) {
      const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, W * .96, 24, 1, false), drumMat);
      d.position.set(x, 0, topZ - r);
      beltNode.add(d); beltDrums.push(d);
    }
  }

  /* ---------- camera presets ---------- */
  function viewFor(i) {
    const center = new THREE.Vector3();
    modelBox.getCenter(center);
    const vFov = camera.fov * D2R;
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
    const fit = (r, k) => r / Math.sin(Math.min(vFov, hFov) / 2) * k;

    if (i === 1 && nodes && nodes.wheel) {
      const target = new THREE.Vector3();
      nodes.wheel.getWorldPosition(target);
      const dir = new THREE.Vector3(.52, .26, .81).normalize();
      return { pos: target.clone().add(dir.multiplyScalar(15)), target };
    }
    if (i === 2) {
      const target = center.clone();
      target.y = modelBox.min.y + (modelBox.max.y - modelBox.min.y) * .45;
      const dir = new THREE.Vector3(-.18, .30, .94).normalize();
      return { pos: target.clone().add(dir.multiplyScalar(fit(modelRadius, .62))), target };
    }
    const target = center.clone();
    target.y = modelBox.min.y + (modelBox.max.y - modelBox.min.y) * .45;
    const dir = new THREE.Vector3(.72, .42, .55).normalize();
    return { pos: target.clone().add(dir.multiplyScalar(fit(modelRadius, .68))), target };
  }

  function applyView(i, animateCam) {
    activeView = i;
    const v = viewFor(i);
    if (animateCam && ready && !reducedMotion) {
      camTween = {
        p0: camera.position.clone(), t0: controls.target.clone(),
        p1: v.pos, t1: v.target, t: 0, dur: .9
      };
    } else {
      camTween = null;
      controls.target.copy(v.target);
      camera.position.copy(v.pos);
      controls.update();
    }
  }

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h || !renderer || !ready) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (!userMoved) applyView(activeView, false);
  }

  function applyStaticPose() {
    if (!nodes) return;
    nodes.travel.position.x = state.travel;
    nodes.slew.rotation.z = state.slew * D2R;
    nodes.luff.rotation.y = -state.luff * D2R;
    if (nodes.tripper) nodes.tripper.rotation.y = state.tripper * D2R;
  }

  function clearSelection() {
    buttons.forEach((b) => b.classList.remove('on', 'playing'));
    buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
  }

  function stepDemo(dt) {
    if (!demo || !nodes) return;
    demo.t += dt;
    const k = Math.min(1, demo.t / demo.dur);
    const tri = k < .5 ? k * 2 : (1 - k) * 2;
    const e = .5 - Math.cos(tri * Math.PI) / 2;
    const val = demo.from + (demo.to - demo.from) * e;
    if (demo.kind === 'slew') state.slew = val;
    else state.luff = val;
    applyStaticPose();

    if (k >= 1) {
      state.slew = REST.slew;
      state.luff = REST.luff;
      applyStaticPose();
      demo = null;
      buttons.forEach((b) => b.classList.remove('playing'));
    }
  }

  function startDemo(kind) {
    if (!ready || !nodes) return;
    applyView(0, true);
    userMoved = false;
    demo = {
      kind, t: 0,
      dur: kind === 'slew' ? 4.6 : 3.6,
      from: kind === 'slew' ? state.slew : state.luff,
      to: kind === 'slew' ? 48 : 18
    };
    clearSelection();
    const btn = controlsRoot?.querySelector('[data-demo="' + kind + '"]');
    if (btn) {
      btn.classList.add('on', 'playing');
      btn.setAttribute('aria-pressed', 'true');
    }
  }

  /* ---------- render loop ---------- */
  const MOBILE_FRAME_GAP = window.matchMedia('(max-width:760px)').matches ? 32 : 0;
  let lastDraw = 0;

  function animate(ts) {
    raf = requestAnimationFrame(animate);
    if (MOBILE_FRAME_GAP && ts && ts - lastDraw < MOBILE_FRAME_GAP) return;
    lastDraw = ts || performance.now();

    const dt = Math.min(clock.getDelta(), .1);
    stepDemo(dt);

    if (nodes) {
      if (!reducedMotion) {
        state.wheelAngle = (state.wheelAngle + state.wheelRpm * 6 * dt) % 360;
        nodes.wheel.rotation.y = WHEEL_DIR * state.wheelAngle * D2R;
      }
      if (beltInfo && state.beltSpeed !== 0 && !reducedMotion) {
        const ds = BELT_DIR * state.beltSpeed * dt;
        beltInfo.travel += ds;
        beltInfo.spin += ds / .22;
      }
      if (beltInfo) {
        const { x0, L, pitch } = beltInfo;
        for (let i = 0; i < beltCleats.length; i++) {
          const x = ((i * pitch + beltInfo.travel) % L + L) % L;
          beltCleats[i].position.x = x0 + x;
        }
        for (const d of beltDrums) d.rotation.y = beltInfo.spin;
        if (beltTex) beltTex.offset.x = -(((beltInfo.travel % pitch) + pitch) % pitch) / pitch;
      }
    }

    if (camTween) {
      camTween.t += dt;
      const k = Math.min(1, camTween.t / camTween.dur);
      const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      camera.position.lerpVectors(camTween.p0, camTween.p1, e);
      controls.target.lerpVectors(camTween.t0, camTween.t1, e);
      if (k >= 1) camTween = null;
    }
    controls.update();
    renderer.render(scene, camera);
  }

  function startLoop() {
    if (raf || !ready || !visible || document.hidden) return;
    clock.getDelta();
    animate();
  }

  function stopLoop() {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  /* ---------- lazy init ---------- */
  async function ensureInit() {
    if (inited) return;
    inited = true;
    try {
      THREE = await import('three');
      const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
      const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, 1, .1, 3000);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearAlpha(0);
      stage.appendChild(renderer.domElement);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 1.25));
      const sun = new THREE.DirectionalLight(0xffffff, 1.4);
      sun.position.set(40, 60, 30);
      scene.add(sun);
      const grid = new THREE.GridHelper(180, 90, 0xbcc7d2, 0xdce3e9);
      grid.material.transparent = true;
      grid.material.opacity = .08;
      grid.position.y = -0.01;
      scene.add(grid);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = .08;
      controls.maxPolarAngle = Math.PI / 2.03;
      controls.minDistance = 8;
      controls.maxDistance = 260;
      controls.enableZoom = false;   // keep the page scroll usable
      controls.enablePan = false;
      controls.addEventListener('start', () => { userMoved = true; });

      clock = new THREE.Clock();
      modelBox = new THREE.Box3();

      const gltf = await new Promise((resolve, reject) => {
        new GLTFLoader().load(MODEL_URL, resolve, undefined, reject);
      });
      scene.add(gltf.scene);
      const find = (name) => gltf.scene.getObjectByName(name);
      nodes = {
        travel: find('travel_base'),
        slew: find('slew_platform'),
        luff: find('luff_boom'),
        wheel: find('bucket_wheel'),
        belt: find('boom_belt'),
        tripper: find('tripper_lift')
      };
      if (nodes.belt) buildBeltVisual(nodes.belt);
      applyStaticPose();
      modelBox.setFromObject(gltf.scene);
      const size = new THREE.Vector3();
      modelBox.getSize(size);
      modelRadius = size.length() / 2;

      ready = true;
      applyView(0, false);
      if (loading) loading.remove();
      stage.classList.add('is-ready');

      if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
      else window.addEventListener('resize', resize);
      resize();
      startLoop();
    } catch (err) {
      console.error('[twin3d] model failed to load', err);
      if (loading) loading.textContent = '3D MODEL UNAVAILABLE';
    }
  }

  /* ---------- controls ---------- */
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!ready) return;
      if (btn.dataset.demo) { startDemo(btn.dataset.demo); return; }
      const i = parseInt(btn.dataset.view, 10) || 0;
      userMoved = false;
      clearSelection();
      btn.classList.add('on');
      btn.setAttribute('aria-pressed', 'true');
      applyView(i, true);
    });
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting;
        if (visible) { ensureInit(); startLoop(); }
        else stopLoop();
      });
    }, { rootMargin: '300px 0px' });
    io.observe(stage);
  } else {
    visible = true;
    ensureInit();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });
}
