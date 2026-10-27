"use client";

import React, { createContext, useContext, useMemo } from "react";

const InlineEditContext = createContext({
  isEditor: false,
  updateField: () => {},
});

export function InlineEditProvider({
  children,
  isEditor = false,
  onUpdateField,
}) {
  const value = useMemo(
    () => ({
      isEditor: Boolean(isEditor),
      updateField: onUpdateField || (() => {}),
    }),
    [isEditor, onUpdateField]
  );

  return (
    <InlineEditContext.Provider value={value}>
      {children}
    </InlineEditContext.Provider>
  );
}

export function useInlineEdit() {
  return useContext(InlineEditContext);
}
