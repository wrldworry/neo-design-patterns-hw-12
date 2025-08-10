// src/importer/ResumeImporter.ts
import { AbstractImporter } from './AbstractImporter';
import type { RawResume, ResumeModel } from '../models/ResumeModel';
import { BlockFactory } from '../blocks/BlockFactory';

export class ResumeImporter extends AbstractImporter<ResumeModel> {
  /** Перевірка «сирих» даних */
  protected validate(raw: RawResume): void {
    if (!raw) throw new Error('Порожні дані резюме');

    const required: Array<keyof RawResume> = [
      'header',
      'summary',
      'experience',
      'education',
      'skills',
    ];

    for (const key of required) {
      if ((raw as any)[key] === undefined || (raw as any)[key] === null) {
        throw new Error(`Відсутній обовʼязковий блок: ${key}`);
      }
    }
  }

  /** Мапінг «сирого» JSON → внутрішня модель */
  protected map(raw: RawResume): ResumeModel {
    // summary → рядок
    const summaryText =
      typeof raw.summary === 'object' && (raw.summary as any)?.text
        ? String((raw.summary as any).text)
        : String(raw.summary ?? '');

    // header: нормалізація fullName/name + контакти
    const header = {
      name: raw.header.fullName ?? raw.header.name ?? '',
      title: raw.header.title,
      contacts: {
        email: raw.header.contacts?.email,
        phone: raw.header.contacts?.phone,
        site: raw.header.contacts?.site,
        location: raw.header.contacts?.location,
      },
    };

    // experience: позиція/роль + період зі start/end або готовий period
    const experience = (raw.experience ?? []).map((e) => {
      const role = e.role ?? e.position ?? '';
      const period =
        e.period ??
        [e.start, e.end].filter(Boolean).join(' — ');

      return {
        company: e.company ?? '',
        role,
        period,
        description: e.description,
        projects: (e.projects ?? []).map((p) => ({
          name: p.name,
          description: p.description,
          isRecent: !!p.isRecent,
        })),
      };
    });

    // education: graduation/year → year (рядок)
    const education = (raw.education ?? []).map((ed) => ({
      institution: ed.institution,
      degree: ed.degree,
      year: String(ed.graduation ?? ed.year ?? ''),
    }));

    // skills: або масив, або складання з груп
    const skills: string[] = Array.isArray(raw.skills)
      ? [...raw.skills]
      : [
          ...(raw.skills.core ?? []),
          ...(raw.skills.tools ?? []),
          ...(raw.skills.languages ?? []),
        ];

    return { header, summary: summaryText, experience, education, skills };
  }

  /** Рендер внутрішньої моделі в DOM */
  protected async render(model: ResumeModel, root: HTMLElement): Promise<void> {
    root.innerHTML = '';

    const factory = new BlockFactory();
    const types: Array<'header' | 'summary' | 'experience' | 'education' | 'skills'> = [
      'header',
      'summary',
      'experience',
      'education',
      'skills',
    ];

    for (const t of types) {
      const block = factory.createBlock(t, model);
      root.appendChild(block.render());
    }
  }
}