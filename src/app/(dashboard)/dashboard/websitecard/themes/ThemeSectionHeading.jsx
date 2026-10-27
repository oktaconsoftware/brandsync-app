"use client";

import React from "react";
import InlineText from "../components/InlineText";
import { useInlineEdit } from "../components/InlineEditContext";

/**
 * ThemeSectionHeading
 * Reusable section heading component for all 14 themes.
 * Supports inline editing of eyebrow, title, and description while keeping
 * theme-specific overrides isolated per theme under headerData.themeOverrides[themeKey].
 */
export default function ThemeSectionHeading({
  themeKey,
  sectionPrefix,
  headerData = {},
  eyebrow = "",
  title = "",
  description = "",
  eyebrowClass = "",
  titleClass = "",
  descClass = "",
  containerClass = "text-center space-y-2",
  asTitle = "h2",
  asEyebrow = "span",
  eyebrowWrapperClass = "",
}) {
  const inlineEdit = useInlineEdit();
  const isEditor = Boolean(inlineEdit?.isEditor);
  const overrides = headerData?.themeOverrides?.[themeKey] || {};
  const eyebrowVal = overrides[`${sectionPrefix}Eyebrow`];
  const titleVal = overrides[`${sectionPrefix}Title`];
  const descVal = overrides[`${sectionPrefix}Description`];
  const targetSectionKey = themeKey ? `themeOverrides.${themeKey}` : "themeOverrides";

  return (
    <div className={containerClass}>
      {(eyebrow || eyebrowVal || (isEditor && eyebrow !== false)) && (
        <div className={eyebrowWrapperClass}>
          <InlineText
            as={asEyebrow}
            sectionKey={targetSectionKey}
            fieldKey={`${sectionPrefix}Eyebrow`}
            value={eyebrowVal}
            fallback={eyebrow}
            placeholder="Section eyebrow..."
            className={eyebrowClass}
          />
        </div>
      )}
      {(title || titleVal || isEditor) && (
        <InlineText
          as={asTitle}
          sectionKey={targetSectionKey}
          fieldKey={`${sectionPrefix}Title`}
          value={titleVal}
          fallback={title}
          placeholder="Section heading..."
          className={titleClass}
        />
      )}
      {(description || descVal || (isEditor && description !== false)) && (
        <InlineText
          as="p"
          sectionKey={targetSectionKey}
          fieldKey={`${sectionPrefix}Description`}
          value={descVal}
          fallback={description}
          placeholder="Section description..."
          multiline={true}
          className={descClass}
        />
      )}
    </div>
  );
}
