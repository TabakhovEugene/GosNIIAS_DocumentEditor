export interface Fragment {
  id: number;
  content: string;
  type: string;
  description?: string;
  task?: {
    id: number;
    title: string;
  };
  relatedIds: number[];
}