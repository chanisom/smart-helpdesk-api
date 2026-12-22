const tickets = [];

export function findAllTickets() {
  return tickets;
}

export function findTicketById(id) {
  return tickets.find((ticket) => ticket.id === id);
}

export function createTicket(ticket) {
  const newTicket = {
    id: crypto.randomUUID(),
    ...ticket,
  };

  tickets.push(newTicket);
  return newTicket;
}

export function updateTicket(id, updates) {
  const index = tickets.findIndex((ticket) => ticket.id === id);

  if (index === -1) {
    return null;
  }

  tickets[index] = {
    ...tickets[index],
    ...updates,
  };

  return tickets[index];
}

export function deleteTicket(id) {
  const index = tickets.findIndex((ticket) => ticket.id === id);

  if (index === -1) {
    return null;
  }

  return tickets.splice(index, 1)[0];
}

export function countTicketsByCategoryId(categoryId) {
  return tickets.filter((ticket) => ticket.categoryId === categoryId).length;
}