export interface Prompt {
  category: 'personal' | 'random' | 'company';
  text: string;
}

export interface PromptsFile {
  personal: string[];
  random: string[];
  company: string[];
}

export interface BingoCard {
  id: string;
  layout: Prompt[];
}

export interface Player {
  id: number;
  email: string;
  name?: string;
  cardLayout: Prompt[];
  createdAt: Date;
}

export interface Completion {
  tilePosition: number;
  promptText: string;
  answerText: string;
  completedAt: Date;
}

export interface GameSession {
  id: number;
  promptsData: PromptsFile;
  active: boolean;
  createdAt: Date;
}