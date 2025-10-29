# List Management Interface

A responsive list management application built with React, TypeScript, and Tailwind CSS. Features a clean UI with skeleton loading states and form validation.

## Features

- Create, read, update, and delete list items
- Form validation with real-time feedback
- Skeleton loading states for better UX
- Responsive design (mobile and desktop)
- LocalStorage persistence
- Clean component architecture

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS
- **CVA (Class Variance Authority)** - Component variant management
- **LocalStorage** - Client-side data persistence

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── button/         # Button with CVA variants
│   ├── input/          # Input with error states
│   ├── textarea/       # Textarea with error states
│   ├── modal/          # Modal wrapper
│   └── skeleton/       # Loading skeleton
├── containers/         # Feature-specific components
│   └── listManagement/ # List management feature
│       ├── ListManagement.tsx
│       ├── ListItem.tsx
│       ├── ListHeader.tsx
│       ├── ItemForm.tsx
│       ├── CreateEditItemModal.tsx
│       ├── DeleteConfirmationModal.tsx
│       └── ListItemSkeleton.tsx
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
│   ├── db.ts          # LocalStorage operations
│   ├── validations.ts # Form validation logic
│   └── formatters.ts  # Date formatting
└── constants/          # App constants
```

## LocalStorage as Database

The application uses browser LocalStorage to persist data between sessions. The database implementation provides a simple API:

```typescript
// Initialize from db.json or load from storage
initializeDB(): Item[]

// CRUD operations
getItems(): Item[]
addItem(item): Item
updateItem(id, updates): Item
deleteItem(id): boolean
```

Data is stored as JSON and automatically synced on every operation. On first load, the app seeds the database from `db/db.json`.

## Styling with CVA

Class Variance Authority (CVA) is used for component variant management without runtime overhead. Example:

```typescript
const buttonVariants = cva("base classes here", {
  variants: {
    variant: {
      primary: "bg-blue-600 text-white hover:bg-blue-700",
      secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
      danger: "bg-red-600 text-white hover:bg-red-700",
      outline: "border border-gray-300 bg-transparent",
    },
    size: {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-base",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});
```

Benefits:

- Type-safe variants
- Zero runtime overhead
- Easy to maintain

## Form Validation

Simple, effective validation with real-time feedback:

**Implementation:**

```typescript
// Validation function
export const validateItemForm = (data: ItemFormData): ItemErrors => {
  const errors: ItemErrors = {};

  if (!data.title.trim()) {
    errors.title = "Title is required";
  } else if (data.title.trim().length < 3) {
    errors.title = "Title must be at least 3 characters";
  }

  return errors;
};
```

State management tracks:

- Form data
- Validation errors
- Touched fields (only show errors after interaction)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start dev server (http://localhost:5173)
npm run dev
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Lint

```bash
# Run ESLint
npm run lint
```

## Responsive Design

The application is fully responsive with a single `md` breakpoint (768px):

- **Mobile**: Stacked layouts, full-width buttons
- **Desktop**: Side-by-side layouts, compact components

## License

MIT
