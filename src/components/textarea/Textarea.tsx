import { cva, type VariantProps } from "class-variance-authority";
import { TextareaHTMLAttributes } from "react";

const textareaVariants = cva(
  "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors resize-none",
  {
    variants: {
      state: {
        default: "border-gray-300 focus:ring-blue-500 focus:border-blue-500",
        error: "border-red-500 focus:ring-red-500",
      },
    },
    defaultVariants: {
      state: "default",
    },
  }
);

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  error?: boolean;
}

const Textarea = ({
  className,
  state,
  error,
  rows = 3,
  ...props
}: TextareaProps) => {
  return (
    <textarea
      className={textareaVariants({
        state: error ? "error" : state,
        className,
      })}
      rows={rows}
      {...props}
    />
  );
};

export default Textarea;
