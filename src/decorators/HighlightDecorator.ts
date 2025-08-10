export class HighlightDecorator {
  constructor(private element: HTMLElement) {}
  apply(): HTMLElement {
    this.element.classList.add('highlight');
    return this.element;
  }
}