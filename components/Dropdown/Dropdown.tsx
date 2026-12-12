'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { RxChevronDown, RxChevronUp } from 'react-icons/rx';
import css from './Dropdown.module.css';

export interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  label: string;
  placeholder: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  /** text shown in the closed select for the chosen option, e.g. "To $40" */
  formatSelected?: (option: DropdownOption) => string;
  className?: string;
}

export default function Dropdown({
  label,
  placeholder,
  options,
  value,
  onChange,
  formatSelected,
  className,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const labelId = useId();
  const listId = useId();

  const selected = options.find(option => option.value === value);
  const selectedText = selected
    ? formatSelected
      ? formatSelected(selected)
      : selected.label
    : placeholder;

  // close the list on click outside or on Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const handleOptionKeyDown = (event: KeyboardEvent<HTMLLIElement>, optionValue: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSelect(optionValue);
    }
  };

  return (
    <div className={`${css.wrapper} ${className ?? ''}`} ref={wrapperRef}>
      <span className={css.label} id={labelId}>
        {label}
      </span>

      <button
        type="button"
        className={css.select}
        onClick={() => setIsOpen(prev => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-labelledby={labelId}
      >
        <span className={css.selectText}>{selectedText}</span>
        {isOpen ? (
          <RxChevronUp className={css.icon} aria-hidden />
        ) : (
          <RxChevronDown className={css.icon} aria-hidden />
        )}
      </button>

      {isOpen && (
        <div className={css.dropdown}>
          <ul className={css.options} role="listbox" id={listId} aria-labelledby={labelId}>
            {options.map(option => {
              const isSelected = option.value === value;

              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  tabIndex={0}
                  className={isSelected ? `${css.option} ${css.selected}` : css.option}
                  onClick={() => handleSelect(option.value)}
                  onKeyDown={event => handleOptionKeyDown(event, option.value)}
                >
                  {option.label}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
