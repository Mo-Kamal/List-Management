import Skeleton from "@/components/skeleton/Skeleton";

const ListItemSkeleton = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 border border-gray-200">
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div className="flex-1 min-w-0 space-y-3">
          {/* Date section */}
          <div className="flex items-center gap-2">
            <Skeleton variant="circle" className="w-2 h-2" />
            <Skeleton variant="text" width="1/4" />
          </div>

          {/* Title */}
          <Skeleton variant="title" width="3/4" />

          {/* Subtitle - 2 lines */}
          <div className="space-y-2">
            <Skeleton variant="text" width="full" />
            <Skeleton variant="text" width="1/2" />
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 w-full md:w-auto md:shrink-0">
          <Skeleton
            variant="button"
            className="flex-1 md:flex-none w-auto md:w-16"
          />
          <Skeleton
            variant="button"
            className="flex-1 md:flex-none w-auto md:w-20"
          />
        </div>
      </div>
    </div>
  );
};

export default ListItemSkeleton;
