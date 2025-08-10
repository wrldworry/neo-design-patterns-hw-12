import type { IBlock } from './BlockFactory';
import type { ResumeModel } from '../models/ResumeModel';

export class HeaderBlock implements IBlock {
  constructor(private header: ResumeModel['header']) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    section.className = 'header';

    const { name, title, contacts } = this.header;

    section.innerHTML = `
      <div class="header-top">
        <h1>${name || ''}</h1>
        <small>${title || ''}</small>
      </div>
      <div class="header-contacts">
        ${contacts?.email ? `<span>${contacts.email}</span>` : ''}
        ${contacts?.phone ? `<span>${contacts.phone}</span>` : ''}
        ${contacts?.site ? `<span>${contacts.site}</span>` : ''}
        ${contacts?.location ? `<span>${contacts.location}</span>` : ''}
      </div>
    `;

    return section;
  }
}