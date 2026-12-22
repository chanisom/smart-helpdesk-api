import {
  getCategories,
  getCategoryById,
  addCategory,
  editCategory,
  removeCategory,
} from '../services/categories.service.js';

export function getAllCategories(req, res) {
  const categories = getCategories();

  res.status(200).json({
    success: true,
    data: categories,
  });
}

export function getCategory(req, res) {
  const category = getCategoryById(req.params.id);

  res.status(200).json({
    success: true,
    data: category,
  });
}

export function createCategory(req, res) {
  const category = addCategory(req.body);

  res.status(201).json({
    success: true,
    data: category,
  });
}

export function updateCategory(req, res) {
  const category = editCategory(req.params.id, req.body);

  res.status(200).json({
    success: true,
    data: category,
  });
}

export function deleteCategory(req, res) {
  const category = removeCategory(req.params.id);

  res.status(200).json({
    success: true,
    data: category,
  });
}