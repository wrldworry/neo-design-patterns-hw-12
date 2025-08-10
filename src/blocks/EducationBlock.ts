import type { IBlock } from './BlockFactory';
import type { ResumeModel } from '../models/ResumeModel';

export class EducationBlock implements IBlock {
  constructor(private items: ResumeModel['education']) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    section.innerHTML = `<h2>Освіта</h2>`;
    const ul = document.createElement('ul');
    ul.className = 'list';

    for (const e of this.items) {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${e.institution}</strong> — ${e.degree}, ${e.year}`;
      ul.appendChild(li);
    }

    section.appendChild(ul);
    return section;
  }
}
