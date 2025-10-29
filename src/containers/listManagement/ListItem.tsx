import type { Item } from "@/types/item";
import Button from "@/components/button/Button";
import EditIcon from "@/assets/edit-icon.svg";
import DeleteIcon from "@/assets/delete-icon.svg";
import { formatDate } from "@/utils/formatters";

interface ListItemProps {
  item: Item;
  onEdit: (item: Item) => void;
  onDelete: (id: string) => void;
}

const ListItem = ({ item, onEdit, onDelete }: ListItemProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-4 md:p-6 border border-gray-200">
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
            <p className="text-xs md:text-sm text-gray-500">
              {formatDate(item.dateCreated)}
            </p>
          </div>
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 truncate">
            {item.title}
          </h3>
          <p className="text-sm md:text-base text-gray-600 line-clamp-2">
            {item.subtitle}
          </p>
        </div>

        <div className="flex gap-2 w-full md:w-auto md:shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(item)}
            aria-label={`Edit ${item.title}`}
            className="flex-1 md:flex-none"
          >
            <img src={EditIcon} alt="edit button" className="w-4 h-4 mr-1" />
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(item.id)}
            aria-label={`Delete ${item.title}`}
            className="flex-1 md:flex-none"
          >
            <img
              src={DeleteIcon}
              alt="delete button"
              className="w-4 h-4 mr-1 invert"
            />
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ListItem;
