import {
  getTickets,
  getTicketById,
  addTicket,
  editTicket,
  removeTicket,
} from '../services/tickets.service.js';

export function getAllTickets(req, res) {
  const tickets = getTickets();

  res.status(200).json({
    success: true,
    data: tickets,
  });
}

export function getTicket(req, res) {
  const ticket = getTicketById(req.params.id);

  res.status(200).json({
    success: true,
    data: ticket,
  });
}

export function createTicket(req, res) {
  const ticket = addTicket(req.body);

  res.status(201).json({
    success: true,
    data: ticket,
  });
}

export function updateTicket(req, res) {
  const ticket = editTicket(req.params.id, req.body);

  res.status(200).json({
    success: true,
    data: ticket,
  });
}

export function deleteTicket(req, res) {
  const ticket = removeTicket(req.params.id);

  res.status(200).json({
    success: true,
    data: ticket,
  });
}