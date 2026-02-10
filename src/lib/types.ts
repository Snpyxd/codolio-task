export interface Question {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  link: string;
  videoLink: string;
  platform: string;
  tags: string[];
  isCompleted: boolean;
  isFavorited: boolean;
  notes: string;
}

export interface SubTopic {
  id: string;
  name: string;
  questions: Question[];
}

export interface Topic {
  id: string;
  name: string;
  subTopics: SubTopic[];
}

export interface SheetData {
  sheetName: string;
  topics: Topic[];
}
