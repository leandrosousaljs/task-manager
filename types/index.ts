export type TaskDoc = {
  _id: { toString(): string };
  title: string;
  description?: string;
  createdAt: Date;
};
