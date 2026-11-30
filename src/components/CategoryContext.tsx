import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { InventoryCategoryRecord } from '../types/inventory';
import {
  buildActiveDeviceCategories,
  DEVICE_INPUT_CATEGORIES,
  type DeviceCategoryDefinition,
} from '../utils/deviceCatalog';

interface CategoryDefinitionsContextValue {
  records: InventoryCategoryRecord[];
  activeCategories: DeviceCategoryDefinition[];
}

const CategoryDefinitionsContext =
  createContext<CategoryDefinitionsContextValue>({
    records: [],
    activeCategories: DEVICE_INPUT_CATEGORIES,
  });

export function CategoryDefinitionsProvider({
  categories,
  children,
}: {
  categories: InventoryCategoryRecord[];
  children: ReactNode;
}) {
  const activeCategories = useMemo(
    () => buildActiveDeviceCategories(categories),
    [categories],
  );

  const value = useMemo(
    () => ({
      records: categories,
      activeCategories,
    }),
    [categories, activeCategories],
  );

  return (
    <CategoryDefinitionsContext.Provider value={value}>
      {children}
    </CategoryDefinitionsContext.Provider>
  );
}

export function useCategoryDefinitions(): CategoryDefinitionsContextValue {
  return useContext(CategoryDefinitionsContext);
}
