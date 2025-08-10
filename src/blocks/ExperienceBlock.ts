import type { IBlock } from './BlockFactory';
import type { ResumeModel } from '../models/ResumeModel';
import { ProjectBlock } from './ProjectBlock';

export class ExperienceBlock implements IBlock {
  constructor(private items: ResumeModel['experience']) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    section.innerHTML = `<h2>Досвід</h2>`;

    for (const exp of this.items) {
      const wrap = document.createElement('div');
      wrap.className = 'experience-item';

      wrap.innerHTML = `
        <div class="company">
          <h3>${exp.company}</h3>
          <span class="period">${exp.period}</span>
        </div>
        <div><strong>${exp.role}</strong></div>
        ${exp.description ? `<p>${exp.description}</p>` : ''}
      `;

      // дочірні елементи – проєкти
      if (exp.projects?.length) {
        const projectsEl = document.createElement('div');
        for (const p of exp.projects) {
          const proj = new ProjectBlock(p);
          projectsEl.appendChild(proj.render());
        }
        wrap.appendChild(projectsEl);
      }

      section.appendChild(wrap);
    }

    return section;
  }
}
