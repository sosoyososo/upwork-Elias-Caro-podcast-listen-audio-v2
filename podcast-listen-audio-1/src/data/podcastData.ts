export interface Episode {
  id: string;
  title: string;
  description: string;
  duration: number;
  category: string;
  coverArt: string;
  audioUrl: string;
  plays: number;
  date: string;
}

export const episodes: Episode[] = [];

export const categories = ['Drug Development', '3Ci Phase 1', '3Ci Phase 2', 'Other'];
