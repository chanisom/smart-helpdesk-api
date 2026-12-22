import { z } from 'zod';

export const createTicketSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  categoryId: z.string().min(1),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  reporterEmail: z.string().email().optional(),
});

export const updateTicketSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().min(10).optional(),
  categoryId: z.string().min(1).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  status: z.enum(['open', 'in_progress', 'resolved']).optional(),
  reporterEmail: z.string().email().optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field is required',
});
