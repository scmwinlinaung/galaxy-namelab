import React, { useEffect, useRef, useState } from 'react';
import { FiCheck, FiChevronDown } from 'react-icons/fi';

export interface SelectMenuOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  lang?: string;
}

interface SelectMenuProps {
  // The label element must have the id `${id}-label`.
  id: string;
  name: string;
  value: string;
  options: SelectMenuOption[];
  // Shown while nothing is chosen, and as the message if the form is sent like that.
  placeholder: string;
  hint?: string;
  onChange: (next: string) => void;
  disabled?: boolean;
  className?: string;
}

// A required dropdown in the site's own style. Unlike a native <select> it can
// show icons, and long choices wrap instead of being cut off on phones.
const SelectMenu: React.FC<SelectMenuProps> = ({ id, name, value, options, placeholder, hint, onChange, disabled, className = '' }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [missing, setMissing] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const selected = options.find((o) => o.value === value);
  const showMissing = missing && !value;

  useEffect(() => {
    if (!open) return;
    // Bring the whole list into view (the checkout form scrolls inside its modal).
    listRef.current?.scrollIntoView({ block: 'nearest' });
    const closeOutside = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', closeOutside);
    return () => document.removeEventListener('mousedown', closeOutside);
  }, [open]);

  useEffect(() => {
    if (open) document.getElementById(`${id}-option-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active, id]);

  const openList = () => {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  const choose = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      setOpen(false);
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' ', 'Escape'].includes(e.key)) return;
    if (!open && e.key === 'Escape') return;
    e.preventDefault();
    if (!open) openList();
    else if (e.key === 'Escape') setOpen(false);
    else if (e.key === 'Enter' || e.key === ' ') choose(active);
    else if (e.key === 'Home') setActive(0);
    else if (e.key === 'End') setActive(options.length - 1);
    else setActive((i) => Math.min(options.length - 1, Math.max(0, i + (e.key === 'ArrowDown' ? 1 : -1))));
  };

  // Submitted without an answer: point the visitor here, unless an earlier
  // field is also missing (the browser points at that one).
  const handleInvalid = (e: React.FormEvent<HTMLSelectElement>) => {
    e.preventDefault();
    setMissing(true);
    if (e.currentTarget.form?.querySelector(':invalid') === e.currentTarget) {
      buttonRef.current?.focus();
      buttonRef.current?.scrollIntoView({ block: 'center' });
    }
  };

  return (
    <div ref={rootRef} className="relative">
      {/* Carries the value so the form's own "required" check still works. */}
      <select
        name={name}
        value={value}
        onChange={() => {}}
        onInvalid={handleInvalid}
        required
        disabled={disabled}
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-12 w-full opacity-0 pointer-events-none"
      >
        <option value="" />
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>

      <button
        ref={buttonRef}
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-option-${active}` : undefined}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-describedby={hint || showMissing ? `${id}-hint` : undefined}
        aria-required="true"
        aria-invalid={showMissing || undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        className={`relative flex items-center justify-between gap-3 text-left ${className}`}
      >
        <span id={`${id}-value`} lang={selected?.lang} className="flex items-center gap-3 min-w-0">
          {selected?.icon}
          <span className="min-w-0 break-words">{selected ? selected.label : placeholder}</span>
        </span>
        <FiChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="absolute inset-x-0 top-full mt-2 z-30 max-h-96 overflow-y-auto py-2 bg-primary-900 rounded-xl border border-primary-500/40 shadow-2xl font-body text-sm md:text-base"
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-option-${i}`}
              role="option"
              aria-selected={o.value === value}
              lang={o.lang}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={`flex items-center justify-between gap-3 px-4 py-2.5 text-white cursor-pointer ${i === active ? 'bg-primary-700/60' : ''}`}
            >
              <span className="flex items-center gap-3 min-w-0">
                {o.icon}
                <span className="min-w-0 break-words">{o.label}</span>
              </span>
              {o.value === value && <FiCheck className="w-4 h-4 shrink-0" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}

      {(hint || showMissing) && <p id={`${id}-hint`} role={showMissing ? 'alert' : undefined} className={`text-xs mt-2 font-body ${showMissing ? 'text-red-300 font-semibold' : 'text-primary-300'}`}>
        {showMissing ? placeholder : hint}
      </p>}
    </div>
  );
};

export default SelectMenu;
