import Modal from "@/components/modal/Modal";
import ItemForm from "@/containers/listManagement/ItemForm";
import type { Item, ItemFormData } from "@/types/item";

interface CreateEditItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingItem: Item | null;
  onSubmit: (data: ItemFormData) => void;
}

const CreateEditItemModal = ({
  isOpen,
  onClose,
  editingItem,
  onSubmit,
}: CreateEditItemModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingItem ? "Edit Item" : "Create New Item"}
    >
      <ItemForm
        initialData={
          editingItem
            ? { title: editingItem.title, subtitle: editingItem.subtitle }
            : undefined
        }
        onSubmit={onSubmit}
        onCancel={onClose}
        submitLabel={editingItem ? "Update" : "Create"}
      />
    </Modal>
  );
};

export default CreateEditItemModal;
