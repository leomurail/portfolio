import {
  categoryGetAll,
  categoryGetById,
  categoryDelete,
  categorySave,
  tagGetAll,
  tagGetById,
  tagDelete,
  tagSave,
  thumbnailGetAll,
  thumbnailGetById,
  thumbnailDelete,
  thumbnailSave,
  projectGetAll,
  projectGetById,
  projectSave,
  projectDelete,
} from "./admin-server";

export const CategoryActions = {
  getAll: categoryGetAll,
  getById: categoryGetById,
  delete: categoryDelete,
  save: categorySave,
};

export const TagActions = {
  getAll: tagGetAll,
  getById: tagGetById,
  delete: tagDelete,
  save: tagSave,
};

export const ThumbnailActions = {
  getAll: thumbnailGetAll,
  getById: thumbnailGetById,
  delete: thumbnailDelete,
  save: thumbnailSave,
};

export const ProjectActions = {
  getAll: projectGetAll,
  getById: projectGetById,
  save: projectSave,
  delete: projectDelete,
};
