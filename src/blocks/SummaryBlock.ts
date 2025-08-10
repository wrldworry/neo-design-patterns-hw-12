import type { IBlock } from './BlockFactory';

export class SummaryBlock implements IBlock {
  constructor(private summary: string) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    section.innerHTML = `<h2>Summary</h2><p>${this.summary}</p>`;
    return section;
  }
}
