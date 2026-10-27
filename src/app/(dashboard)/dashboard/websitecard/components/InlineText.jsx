"use client";

import React, { useRef, useState, useEffect } from "react";
import { useInlineEdit } from "./InlineEditContext";

/**
 * InlineText
 * Universal click-to-edit inline component with blinking cursor,
 * keyboard accessibility (Enter/Escape), plain-text paste sanitation,
 * and seamless integration with website builder state & autosave.
 *
 * When isEditor is false (e.g. public website, theme preview modal),
 * renders standard semantic HTML with 0 overhead and 0 editing markup.
 */
export default function InlineText({
  as: Component = "span",
  sectionKey,
  fieldKey,
  value,
  fallback = "",
  placeholder = "Click to edit...",
  multiline = false,
  className = "",
  disabled = false,
  title = "Click to edit text",
  ...props
}) {
  const { isEditor, updateField } = useInlineEdit();
  const elementRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  const rawValue =
    value !== undefined && value !== null && value !== "" ? value : fallback;
  const isPlaceholder = !rawValue;
  const displayText = isPlaceholder ? placeholder : rawValue;
  const initialTextRef = useRef(displayText);

  // Synchronize DOM text when external state changes while not actively focused
  useEffect(() => {
    if (!isFocused && elementRef.current) {
      if (elementRef.current.innerText !== displayText) {
        elementRef.current.innerText = displayText;
      }
      initialTextRef.current = displayText;
    }
  }, [displayText, isFocused]);

  // When not in editor mode or explicitly disabled, render clean semantic tag
  if (!isEditor || disabled) {
    if (!rawValue) {
      return null;
    }
    return (
      <Component className={className} {...props}>
        {rawValue}
      </Component>
    );
  }

  const handleFocus = () => {
    setIsFocused(true);
    initialTextRef.current = elementRef.current?.innerText || "";

    if (isPlaceholder && elementRef.current) {
      elementRef.current.innerText = "";
    }

    // Place blinking cursor at the end of text
    setTimeout(() => {
      if (elementRef.current && typeof window !== "undefined" && window.getSelection) {
        const sel = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(elementRef.current);
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }, 0);
  };

  const handleBlur = () => {
    setIsFocused(false);
    const text = (elementRef.current?.innerText || "").trim();

    if (!text) {
      if (elementRef.current) {
        elementRef.current.innerText = placeholder;
      }
      if (initialTextRef.current !== "") {
        updateField(sectionKey, fieldKey, "");
      }
    } else if (text !== initialTextRef.current) {
      updateField(sectionKey, fieldKey, text);
    }
  };

  const handleKeyDown = (e) => {
    if (!multiline && e.key === "Enter") {
      e.preventDefault();
      elementRef.current?.blur();
    } else if (e.key === "Escape") {
      e.preventDefault();
      if (elementRef.current) {
        elementRef.current.innerText = initialTextRef.current;
      }
      elementRef.current?.blur();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const clip =
      (e.clipboardData || window.clipboardData)?.getData("text/plain") || "";
    const clean = multiline
      ? clip.replace(/\r\n/g, "\n")
      : clip.replace(/[\r\n]+/g, " ");

    if (
      typeof document !== "undefined" &&
      document.queryCommandSupported &&
      document.queryCommandSupported("insertText")
    ) {
      document.execCommand("insertText", false, clean);
    } else {
      const sel = window.getSelection();
      if (!sel || !sel.rangeCount) return;
      sel.deleteFromDocument();
      sel.getRangeAt(0).insertNode(document.createTextNode(clean));
    }
  };

  const handleClick = (e) => {
    // Intercept clicks to prevent triggering parent links (e.g. #contact) or button actions
    e.stopPropagation();
  };

  return (
    <Component
      ref={elementRef}
      contentEditable={true}
      suppressContentEditableWarning={true}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      onClick={handleClick}
      title={title}
      className={`
        ${className}
        inline-edit-target
        outline-none
        transition-all
        duration-150
        ${
          isFocused
            ? "ring-2 ring-blue-500/80 bg-blue-500/10 rounded-sm cursor-text"
            : "hover:outline-dashed hover:outline-1 hover:outline-blue-400 hover:bg-blue-500/10 cursor-text rounded-xs"
        }
        ${isPlaceholder && !isFocused ? "italic opacity-60" : ""}
      `}
      data-inline-field={`${sectionKey}.${fieldKey}`}
      {...props}
    >
      {displayText}
    </Component>
  );
}
