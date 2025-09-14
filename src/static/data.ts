import { StatusTypes } from "../types/types";
export const defaultTasks = [
  {
    id: 1,
    content: "Zrobić zakupy",
    status: StatusTypes.Planned,
  },
  {
    id: 2,
    content: "Wyjść z psem",
    status: StatusTypes.Planned,
  },
  {
    id: 3,
    content: "Zdobyć pracę w Państwowy Instytut Badawczy",
    status: StatusTypes.InProgress,
  },
];
