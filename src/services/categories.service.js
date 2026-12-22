import AppError from '../utils/AppError.js';
import {
  findAllCategories,
  findCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../repositories/categories.repository.js';
import { countTicketsByCategoryId } from '../repositories/tickets.repository.js';

export function getCategories() {
  return findAllCategories();
}

export function getCategoryById(id) {
  const category = findCategoryById(id);

  if (!category) {
    throw new AppError('Category not found', 404);
  }

  return category;
}

export function addCategory(category) {
  return createCategory(category);
}

export function editCategory(id, updates) {
  const category = updateCategory(id, updates);

  if (!category) {
    throw new AppError('Category not found', 404);
  }

  return category;
}

export function removeCategory(id) {
  const categoryExists = findCategoryById(id);

  if (!categoryExists) {
    throw new AppError('Category not found', 404);
  }

  if (countTicketsByCategoryId(id) > 0) {
    throw new AppError('Category is assigned to existing tickets', 409);
  }

  const category = deleteCategory(id);

  return category;
}