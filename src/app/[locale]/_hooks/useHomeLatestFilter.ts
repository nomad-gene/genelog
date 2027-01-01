'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

type FilterRow = { category: string; label: string };

/**
 * Home latest category filter
 * Client Hook
 * @returns Filter tabs, the selected key and the rows that pass the filter
 */
export function useHomeLatestFilter<Row extends FilterRow>(rows: Row[]) {
  const t = useTranslations('Common');
  const [selected, setSelected] = useState('');
  const categories = new Map(
    rows.map(({ category, label }) => [category, label]),
  );
  const filters = [
    { key: '', label: t('all') },
    ...Array.from(categories, ([key, label]) => ({ key, label })),
  ];

  return {
    filters,
    // One category needs no tabs
    showFilters: categories.size > 1,
    selected,
    select: setSelected,
    visibleRows: rows.filter((row) => !selected || row.category === selected),
  };
}
