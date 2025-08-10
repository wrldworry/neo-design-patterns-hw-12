import type { RawResume, ResumeModel } from '../models/ResumeModel';

export abstract class AbstractImporter<TModel> {
  async run(jsonPath: string, root: HTMLElement): Promise<void> {
    const res = await fetch(jsonPath);
    if (!res.ok) throw new Error(`Помилка завантаження JSON: ${res.status}`);
    const raw: RawResume = await res.json();

    this.validate(raw);
    const model: TModel = this.map(raw);

    await this.beforeRender(model);
    await this.render(model, root);
    await this.afterRender(model);
  }

  protected abstract validate(raw: RawResume): void;
  protected abstract map(raw: RawResume): TModel;
  protected abstract render(model: TModel, root: HTMLElement): Promise<void>;

  // hooks
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  protected async beforeRender(_model: TModel): Promise<void> {}
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  protected async afterRender(_model: TModel): Promise<void> {}
}