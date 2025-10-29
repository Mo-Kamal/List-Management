import { useState, useEffect } from "react";
import type { Item, ItemFormData } from "@/types/item";
import {
  initializeDB,
  getItems,
  addItem,
  updateItem,
  deleteItem,
} from "@/utils/db";
import Button from "@/components/button/Button";
import ListItem from "@/containers/listManagement/ListItem";
import ListItemSkeleton from "@/containers/listManagement/ListItemSkeleton";
import CreateEditItemModal from "@/containers/listManagement/CreateEditItemModal";
import DeleteConfirmationModal from "@/containers/listManagement/DeleteConfirmationModal";
import DocumentIcon from "@/assets/document-icon.svg";
import ListHeader from "@/containers/listManagement/ListHeader";

const ListManagement = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading delay to show skeleton
    setIsLoading(true);
    const timer = setTimeout(() => {
      const initialized = initializeDB();
      setItems(initialized);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const handleCreateConfirmClick = (data: ItemFormData) => {
    addItem(data);
    setItems(getItems());
    setIsModalOpen(false);
  };

  const handleEditClick = (item: Item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleUpdateClick = (data: ItemFormData) => {
    if (editingItem) {
      updateItem(editingItem.id, data);
      setItems(getItems());
      setIsModalOpen(false);
      setEditingItem(null);
    }
  };

  const handleDeleteClick = (id: string) => {
    setItemToDelete(id);
    setIsDeleteConfirmOpen(true);
  };

  const handleDeleteConfirmClick = () => {
    if (itemToDelete) {
      deleteItem(itemToDelete);
      setItems(getItems());
      setIsDeleteConfirmOpen(false);
      setItemToDelete(null);
    }
  };

  const handleDeleteCancelClick = () => {
    setIsDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

  const handleModalCloseClick = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleCreateNewClick = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 md:px-6 py-6 md:py-8 max-w-4xl">
        {/* Header */}
        <ListHeader handleCreateNew={handleCreateNewClick} />

        {/* Items List */}
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <ListItemSkeleton key={index} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 md:p-12 text-center">
            <img
              src={DocumentIcon}
              alt="document icon"
              className="w-16 h-16 md:w-24 md:h-24 mx-auto mb-4 text-gray-300"
            />
            <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-2">
              No items yet
            </h2>
            <p className="text-sm md:text-base text-gray-500 mb-6">
              Get started by creating your first item
            </p>
            <Button
              variant="primary"
              onClick={handleCreateNewClick}
              className="w-full md:w-auto"
            >
              Create Your First Item
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <ListItem
                key={item.id}
                item={item}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            ))}
          </div>
        )}

        {/* Create/Edit Modal */}
        <CreateEditItemModal
          isOpen={isModalOpen}
          onClose={handleModalCloseClick}
          editingItem={editingItem}
          onSubmit={editingItem ? handleUpdateClick : handleCreateConfirmClick}
        />

        {/* Delete Confirmation Modal */}
        <DeleteConfirmationModal
          isOpen={isDeleteConfirmOpen}
          onClose={handleDeleteCancelClick}
          onConfirm={handleDeleteConfirmClick}
        />
      </div>
    </div>
  );
};

export default ListManagement;
