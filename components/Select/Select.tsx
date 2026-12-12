"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./Select.module.css";

type Props = {
  label: string;
  placeholder: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  formatOption?: (value: string) => string;
};

export default function Select({
  label,
  placeholder,
  options,
  value,
  onChange,
  formatOption,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const labelId = useId();
  const listId = useId();

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function selectOption(option: string) {
    onChange(option);
    setIsOpen(false);
  }

  function handleOptionKeyDown(event: KeyboardEvent<HTMLLIElement>, option: string) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectOption(option);
    }
  }

  const selectedLabel = options.includes(value)
    ? formatOption?.(value) ?? value
    : placeholder;

  return (
    <div className={styles.field} ref={wrapperRef}>
      <span className={styles.label} id={labelId}>{label}</span>
      <button
        type="button"
        className={styles.trigger}
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className={styles.selected}>{selectedLabel}</span>
        <span className={isOpen ? styles.chevronOpen : styles.chevron} aria-hidden="true">⌄</span>
      </button>

      {isOpen && (
        <div className={styles.menu}>
          <ul className={styles.options} id={listId} role="listbox" aria-labelledby={labelId}>
            {options.map((option) => (
              <li
                key={option}
                role="option"
                aria-selected={value === option}
                tabIndex={0}
                className={value === option ? styles.optionSelected : styles.option}
                onClick={() => selectOption(option)}
                onKeyDown={(event) => handleOptionKeyDown(event, option)}
              >
                {formatOption?.(option) ?? option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
