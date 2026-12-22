import AppError from '../utils/AppError.js';
import { findCategoryById } from '../repositories/categories.repository.js';
import {
  findAllTickets,
  findTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
} from '../repositories/tickets.repository.js';

function ensureCategoryExists(categoryId) {
  const category = findCategoryById(categoryId);

  if (!category) {
    throw new AppError('Category not found', 404);
  }
}

export function getTickets() {
  return findAllTickets();
}

export function getTicketById(id) {
  const ticket = findTicketById(id);

  if (!ticket) {
    throw new AppError('Ticket not found', 404);
  }

  return ticket;
}

export function addTicket(ticket) {
  ensureCategoryExists(ticket.categoryId);

  return createTicket({
    ...ticket,
    priority: ticket.priority ?? 'medium',
    status: 'open',
    createdAt: new Date().toISOString(),
  });
}

export function editTicket(id, updates) {
  const existingTicket = findTicketById(id);

  if (!existingTicket) {
    throw new AppError('Ticket not found', 404);
  }

  if (updates.categoryId) {
    ensureCategoryExists(updates.categoryId);
  }

  return updateTicket(id, updates);
}

export function removeTicket(id) {
  const ticket = deleteTicket(id);

  if (!ticket) {
    throw new AppError('Ticket not found', 404);
  }

  return ticket;
}