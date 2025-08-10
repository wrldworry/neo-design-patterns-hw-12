import { ResumeImporter } from '../importer/ResumeImporter';

export class ResumePage {
  async init(jsonPath: string): Promise<void> {
    const root = document.getElementById('resume-content');
    if (!root) throw new Error('Не знайдено контейнер #resume-content');

    const importer = new ResumeImporter();
    await importer.run(jsonPath, root);
  }
}
