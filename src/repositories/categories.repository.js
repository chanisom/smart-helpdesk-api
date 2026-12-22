const categories = [
  {
    id: '1',
    name: 'Network',
    description: 'Network and internet issues',
  },
  {
    id: '2',
    name: 'Hardware',
    description: 'Computer and peripheral issues',
  },
];

export function findAllCategories() {
  return categories;
}

export function findCategoryById(id) {
  return categories.find((category) => category.id === id);
}

export function createCategory(category) {
  const newCategory = {
    id: crypto.randomUUID(),
    ...category,
  };

  categories.push(newCategory);
  return newCategory;
}

export function updateCategory(id, updates) {
  const index = categories.findIndex((category) => category.id === id);

  if (index === -1) {
    return null;
  }

  categories[index] = {
    ...categories[index],
    ...updates,
  };

  return categories[index];
}

export function deleteCategory(id) {
  const index = categories.findIndex((category) => category.id === id);

  if (index === -1) {
    return null;
  }

  return categories.splice(index, 1)[0];
}