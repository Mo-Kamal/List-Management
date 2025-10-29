import { DB_KEY } from "@/constants/config";
import dbData from "../../db/db.json";
import { Item } from "../types/item";

// Simulate a database with local storage
export const initializeDB = (): Item[] => {
  const stored = localStorage.getItem(DB_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with data from db.json
  const items = dbData.items as Item[];
  localStorage.setItem(DB_KEY, JSON.stringify(items));
  return items;
};

export const getItems = (): Item[] => {
  const stored = localStorage.getItem(DB_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const addItem = (item: Omit<Item, "id" | "dateCreated">): Item => {
  const items = getItems();
  const newItem: Item = {
    ...item,
    id: Date.now().toString(),
    dateCreated: new Date().toISOString(),
  };
  items.push(newItem);
  localStorage.setItem(DB_KEY, JSON.stringify(items));
  return newItem;
};

export const updateItem = (id: string, updates: Partial<Item>): Item | null => {
  const items = getItems();
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;

  items[index] = { ...items[index], ...updates };
  localStorage.setItem(DB_KEY, JSON.stringify(items));
  return items[index];
};

export const deleteItem = (id: string): boolean => {
  const items = getItems();
  const filtered = items.filter((item) => item.id !== id);
  if (filtered.length === items.length) return false;

  localStorage.setItem(DB_KEY, JSON.stringify(filtered));
  return true;
};
