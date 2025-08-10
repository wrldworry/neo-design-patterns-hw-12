import type { IBlock } from './BlockFactory';

export class SkillsBlock implements IBlock {
  constructor(private skills: string[]) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    section.innerHTML = `<h2>Навички</h2>`;
    const ul = document.createElement('ul');
    ul.className = 'list';
    for (const s of this.skills) {
      const li = document.createElement('li');
      li.textContent = s;
      ul.appendChild(li);
    }
    section.appendChild(ul);
    return section;
  }
}