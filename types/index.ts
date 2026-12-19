export type Task = {
  id: string;
  title: string;
  description?: string;
  createdAt: Date;
};

export type TaskDoc = {
  _id: { toString(): string };
  title: string;
  description?: string;
  createdAt: Date;
};
