export type PaceConcept = {id: string};
export type PaceMaterial = {id: string; title: string; content: string; reviewed: boolean};
export type PaceQuestion = {id: string; prompt: string; options: string[]};
export type PaceSession = {id: string; questions: PaceQuestion[]};
export type PaceAnswer = {question_id: string; selected_index: number};
export type PaceResult = {
  score: number;
  correct: number;
  total: number;
  feedback: {question_id: string; correct: boolean; explanation: string}[];
};
export type BatasKuFood = {
  id: string; name: string; portion_label: string; is_verified: boolean;
  sugar: number; salt: number; fat: number; caffeine: number; alcohol: number;
};
