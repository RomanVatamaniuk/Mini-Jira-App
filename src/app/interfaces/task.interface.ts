import { TaskStatus } from "./statuses.type";

export interface Task {
  id: string;
  userId: string;
  name: string;
  description: string;
  estimate: number;
  status: TaskStatus;
  createdAt: Date;
}