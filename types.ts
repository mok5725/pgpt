export interface DataNode {
  id: string;
  name: string;
  prompt?: string;
  description?: string;
  image?: string;
  multiContent?: { title: string; description: string; prompt: string; image?: string }[];
  children: DataNode[];
  isUrl?: boolean;
}

export interface CsvRow {
  grand: string;
  middle: string;
  small: string;
  description: string;
  prompt: string;
  image?: string;
}