export enum TaskStatus {
  Pending = 0,
  InProgress = 1,
  Completed = 2,
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
  userId: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  email: string;
}