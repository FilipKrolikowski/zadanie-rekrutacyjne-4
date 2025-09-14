export enum StatusTypes {
  Planned = "Zaplanowane",
  InProgress = "W trakcie",
  Done = "Zrobione",
}

export type task = {
  id: number;
  content: string;
  status: StatusTypes;
};
