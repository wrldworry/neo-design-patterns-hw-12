import type { IBlock } from './BlockFactory';
import { HighlightDecorator } from '../decorators/HighlightDecorator';

interface ProjectVM {
  name: string;
  description?: string;
  isRecent: boolean;
}

export class ProjectBlock implements IBlock {
  constructor(private project: ProjectVM) {}

  render(): HTMLElement {
    const el = document.createElement('div');
    el.className = 'project';
    el.innerHTML = `
      <p><strong>${this.project.name}</strong>${this.project.description ? ` — ${this.project.description}` : ''}</p>
    `;

    // Decorator: підсвічуємо свіжі
    if (this.project.isRecent) {
      return new HighlightDecorator(el).apply();
    }
    return el;
  }
}
