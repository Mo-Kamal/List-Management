import Button from "@/components/button/Button";
import PlusIcon from "@/assets/plus-icon.svg";

interface ListHeaderProps {
  handleCreateNew: () => void;
}
export default function ListHeader({ handleCreateNew }: ListHeaderProps) {
  return (
    <div className="mb-6 md:mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">
            List Management
          </h1>
          <p className="text-sm md:text-base text-gray-600">
            Manage your items with ease - create, edit, and delete items
          </p>
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={handleCreateNew}
          className="shadow-lg md:size-lg w-full md:w-auto"
        >
          <img
            src={PlusIcon}
            alt="create new"
            className="w-5 h-5 mr-2 invert"
          />
          Create New
        </Button>
      </div>
      <div className="h-1 bg-linear-to-r from-blue-500 to-indigo-500 rounded-full" />
    </div>
  );
}
