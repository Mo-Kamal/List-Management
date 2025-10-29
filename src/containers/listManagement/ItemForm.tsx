import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import type { ItemFormData, ItemErrors } from "@/types/item";
import Button from "@/components/button/Button";
import Input from "@/components/input/Input";
import Textarea from "@/components/textarea/Textarea";
import { validateItemForm } from "@/utils/validations";

interface ItemFormProps {
  initialData?: ItemFormData;
  onSubmit: (data: ItemFormData) => void;
  onCancel: () => void;
  submitLabel?: string;
}

const ItemForm = ({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Create",
}: ItemFormProps) => {
  const [formData, setFormData] = useState<ItemFormData>(
    initialData || { title: "", subtitle: "" }
  );
  const [errors, setErrors] = useState<ItemErrors>({});
  const [touched, setTouched] = useState<{ title: boolean; subtitle: boolean }>(
    {
      title: false,
      subtitle: false,
    }
  );

  const FIELD_NAMES: Record<string, keyof typeof touched> = {
    TITLE: "title" as const,
    SUBTITLE: "subtitle" as const,
  };

  // Set initial data if it exists
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Only set errors if the field has been touched
    if (touched[name as keyof typeof touched]) {
      const newErrors = validateItemForm({ ...formData, [name]: value });
      setErrors(newErrors);
    }
  };

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = validateItemForm(formData);
    setErrors(newErrors);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({ title: true, subtitle: true });

    const newErrors = validateItemForm(formData);
    setErrors(newErrors);

    // Only submit if there are no errors
    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
      setFormData({ title: "", subtitle: "" });
      setTouched({ title: false, subtitle: false });
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Title <span className="text-red-500">*</span>
        </label>
        <Input
          type="text"
          id={FIELD_NAMES.TITLE}
          name={FIELD_NAMES.TITLE}
          value={formData.title}
          onChange={handleChange}
          onBlur={() => handleBlur(FIELD_NAMES.TITLE)}
          error={!!(errors.title && touched.title)}
          placeholder="Enter item title"
        />
        {errors.title && touched.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="subtitle"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Subtitle <span className="text-red-500">*</span>
        </label>
        <Textarea
          id={FIELD_NAMES.SUBTITLE}
          name={FIELD_NAMES.SUBTITLE}
          value={formData.subtitle}
          onChange={handleChange}
          onBlur={() => handleBlur(FIELD_NAMES.SUBTITLE)}
          error={!!(errors.subtitle && touched.subtitle)}
          placeholder="Enter item subtitle"
        />
        {errors.subtitle && touched.subtitle && (
          <p className="mt-1 text-sm text-red-600">{errors.subtitle}</p>
        )}
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default ItemForm;
