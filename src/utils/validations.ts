import { ItemFormData, ItemErrors } from "@/types/item";

export const validateItemForm = (data: ItemFormData): ItemErrors => {
  const newErrors: ItemErrors = {};

  if (!data.title.trim()) {
    newErrors.title = "Title is required";
  } else if (data.title.trim().length < 3) {
    newErrors.title = "Title must be at least 3 characters";
  } else if (data.title.trim().length > 100) {
    newErrors.title = "Title must be less than 100 characters";
  }

  if (!data.subtitle.trim()) {
    newErrors.subtitle = "Subtitle is required";
  } else if (data.subtitle.trim().length < 3) {
    newErrors.subtitle = "Subtitle must be at least 3 characters";
  } else if (data.subtitle.trim().length > 200) {
    newErrors.subtitle = "Subtitle must be less than 200 characters";
  }

  return newErrors;
};
