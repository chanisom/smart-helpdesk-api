import express from 'express';
import {
  getAllTickets,
  getTicket,
  createTicket,
  updateTicket,
  deleteTicket,
} from '../controllers/tickets.controller.js';
import { validate } from '../middlewares/validate.js';
import {
  createTicketSchema,
  updateTicketSchema,
} from '../schemas/tickets.schema.js';

const router = express.Router();

router.get('/tickets', getAllTickets);
router.get('/tickets/:id', getTicket);
router.post('/tickets', validate(createTicketSchema), createTicket);
router.put('/tickets/:id', validate(updateTicketSchema), updateTicket);
router.delete('/tickets/:id', deleteTicket);

export default router;