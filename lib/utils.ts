import { z } from 'zod';
import { TaskDoc } from '@/types';

export { cn } from 'cn';

export const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'ID inválido');

export const toTask = ({ _id, title, description, createdAt }: TaskDoc) => ({
  id: _id.toString(),
  title,
  description,
  createdAt,
});
