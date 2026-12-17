import { z } from 'zod';
import type { NewBoard } from './types.ts';

const NewBoardSchema = z.object({
    name: z.string(),
    creator: z.string(),
    dueDate: z.iso.date(),
    urgent: z.boolean(),
    tasks: z.array(z.string())
});

export const parseNewBoardSchema = (object: unknown): NewBoard => {
    return NewBoardSchema.parse(object);
};