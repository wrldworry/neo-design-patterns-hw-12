import type { ResumeModel } from '../models/ResumeModel';
import { HeaderBlock } from './HeaderBlock';
import { SummaryBlock } from './SummaryBlock';
import { ExperienceBlock } from './ExperienceBlock';
import { EducationBlock } from './EducationBlock';
import { SkillsBlock } from './SkillsBlock';

export interface IBlock {
  render(): HTMLElement;
}

export class BlockFactory {
  createBlock(type: 'header' | 'summary' | 'experience' | 'education' | 'skills', model: ResumeModel): IBlock {
    switch (type) {
      case 'header': return new HeaderBlock(model.header);
      case 'summary': return new SummaryBlock(model.summary);
      case 'experience': return new ExperienceBlock(model.experience);
      case 'education': return new EducationBlock(model.education);
      case 'skills': return new SkillsBlock(model.skills);
      default: throw new Error(`Невідомий тип блоку: ${type}`);
    }
  }
}