import { cva, type VariantProps } from "class-variance-authority";
import { InputHTMLAttributes } from "react";

const inputVariants = cva(
  "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors",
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

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  error?: boolean;
}

const Input = ({ className, state, error, ...props }: InputProps) => {
  return (
    <input
      className={inputVariants({
        state: error ? "error" : state,
        className,
      })}
      {...props}
    />
  );
};

export default Input;
