/**
 * Render the experience timeline from data; each entry expands on click.
 */
import { roles } from '../data/experience.js';

export function createTimeline(root) {
  if (!root) return;

  roles.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = 'tl-item';
    el.innerHTML = `
      <span class="tl-dot" aria-hidden="true"></span>
      <button class="tl-head" type="button" aria-expanded="false" aria-controls="tl-body-${index}">
        <span class="tl-date">${item.date}</span>
        <span class="tl-role">${item.role}</span>
        <span class="tl-org">${item.org}</span>
        <span class="tl-toggle" aria-hidden="true">+</span>
      </button>
      <div class="tl-body" id="tl-body-${index}">
        <div class="tl-body-inner">
          <p>${item.detail}</p>
          <div class="tl-tags">${item.tags.map((t) => `<span>${t}</span>`).join('')}</div>
          ${item.link ? `<a class="tl-link" ${item.link.work ? `data-work-open="${item.link.work}"` : ''} href="${item.link.href}">${item.link.label} <span aria-hidden="true">↗</span></a>` : ''}
        </div>
      </div>
    `;
    root.appendChild(el);

    const head = el.querySelector('.tl-head');
    const dot = el.querySelector('.tl-dot');
    const toggle = () => {
      const open = el.classList.toggle('is-open');
      head.setAttribute('aria-expanded', String(open));
    };
    head.addEventListener('click', toggle);
    dot.addEventListener('click', toggle);
  });
}
