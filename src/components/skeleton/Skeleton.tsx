import { cva, type VariantProps } from "class-variance-authority";
import { HTMLAttributes } from "react";

const skeletonVariants = cva("animate-pulse bg-gray-200 rounded", {
  variants: {
    variant: {
      text: "h-4",
      title: "h-6",
      button: "h-8",
      circle: "rounded-full",
    },
    width: {
      full: "w-full",
      "3/4": "w-3/4",
      "1/2": "w-1/2",
      "1/3": "w-1/3",
      "1/4": "w-1/4",
    },
  },
  defaultVariants: {
    variant: "text",
    width: "full",
  },
});

export interface SkeletonProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {}

const Skeleton = ({ className, variant, width, ...props }: SkeletonProps) => {
  return (
    <div
      className={skeletonVariants({ variant, width, className })}
      {...props}
    />
  );
};

export default Skeleton;
