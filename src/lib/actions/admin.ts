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
import {
  journeyGetAll,
  journeyGetById,
  journeySave,
  journeyDelete,
  skillGetAll,
  skillGetById,
  skillSaveCategory,
  skillDeleteCategory,
  skillSaveTool,
  skillDeleteTool,
  workProcessGetAll,
  workProcessGetById,
  workProcessSave,
  workProcessDelete,
  faqGetAll,
  faqGetById,
  faqSave,
  faqDelete,
  brandProductGetAll,
  brandProductGetById,
  brandProductSave,
  brandProductDelete,
  contactGetSettings,
  contactSaveSettings,
  socialLinkGetAll,
  socialLinkSave,
  socialLinkDelete,
  socialLinkReorder,
  contactReasonGetAll,
  contactReasonSave,
  contactReasonDelete,
  contactReasonReorder,
  legalPageGetAll,
  legalPageSave,
} from "./admin-content-server";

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

export const JourneyActions = {
  getAll: journeyGetAll,
  getById: journeyGetById,
  save: journeySave,
  delete: journeyDelete,
};

export const SkillActions = {
  getAll: skillGetAll,
  getById: skillGetById,
  saveCategory: skillSaveCategory,
  deleteCategory: skillDeleteCategory,
  saveTool: skillSaveTool,
  deleteTool: skillDeleteTool,
};

export const WorkProcessActions = {
  getAll: workProcessGetAll,
  getById: workProcessGetById,
  save: workProcessSave,
  delete: workProcessDelete,
};

export const FaqActions = {
  getAll: faqGetAll,
  getById: faqGetById,
  save: faqSave,
  delete: faqDelete,
};

export const BrandActions = {
  getProducts: brandProductGetAll,
  getProductById: brandProductGetById,
  saveProduct: brandProductSave,
  deleteProduct: brandProductDelete,
};

export const ContactActions = {
  getSettings: contactGetSettings,
  saveSettings: contactSaveSettings,
  getSocialLinks: socialLinkGetAll,
  saveSocialLink: socialLinkSave,
  deleteSocialLink: socialLinkDelete,
  reorderSocialLinks: socialLinkReorder,
  getReasons: contactReasonGetAll,
  saveReason: contactReasonSave,
  deleteReason: contactReasonDelete,
  reorderReasons: contactReasonReorder,
};

export const LegalActions = {
  getAll: legalPageGetAll,
  save: legalPageSave,
};
