import { createContext } from "react";
import type { Fragment } from "./types";

interface fragmentsContext {
  fragments: Fragment[];
  addRelatedFragment: (fragmentId: number, newRelatedId: number) => void;
  editRelatedfragment: (fragmentId: number, oldRelatedId: number, newRelatedId: number) => void;
  deleteRelatedFragment: (fragmentId: number, deletedRelatedId: number) => void;
}

export const FragmentsContext = createContext<fragmentsContext | undefined>(undefined);