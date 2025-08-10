/** RAW дані з JSON (джерело правди) */
export interface RawResume {
  header: {
    /** У твоєму JSON ім’я у fullName; але дозволимо і name */
    fullName?: string;
    name?: string;
    title: string;
    contacts?: {
      email?: string;
      phone?: string;
      site?: string;
      location?: string;
    };
  };
  /** summary може бути рядком або об’єктом { text } */
  summary: { text?: string } | string;

  experience: Array<{
    position?: string;     // у твоєму JSON
    role?: string;         // іноді так
    company: string;
    start?: string;        // у твоєму JSON
    end?: string;          // у твоєму JSON
    period?: string;       // альтернативно
    description?: string;
    projects?: Array<{
      name: string;
      description?: string;
      isRecent?: boolean;
    }>;
  }>;

  education: Array<{
    degree: string;
    field?: string;
    institution: string;
    graduation?: string;     // у твоєму JSON
    year?: string | number;  // альтернативно
  }>;

  /** skills може бути масивом або об’єктом з групами */
  skills: string[] | {
    core?: string[];
    tools?: string[];
    languages?: string[];
  };
}

/** Внутрішня модель (нормалізована) */
export interface ResumeModel {
  header: {
    name: string;
    title?: string;
    contacts: {
      email?: string;
      phone?: string;
      site?: string;
      location?: string;
    };
  };

  summary: string;

  experience: Array<{
    company: string;
    role: string;
    period: string;
    description?: string;
    projects: Array<{ name: string; description?: string; isRecent: boolean }>;
  }>;

  education: Array<{ institution: string; degree: string; year: string }>;

  skills: string[];
}