import clsx from 'clsx';

import type { CheckboxProps } from './checkbox.interface';

export default function Checkbox({
  checked,
  children,
  onChange,
}: Readonly<CheckboxProps>) {
  return (
    <label
      aria-label="checkbox-label"
      className="inline-flex align-middle items-end ml-2"
    >
      <div style={{ height: '20px' }}>
        <input
          className="peer sr-only"
          type="checkbox"
          checked={checked}
          onChange={onChange}
        />
        <div
          className={clsx(
            'inline-block size-4.5 rounded-[3px] transition-all duration-150',
            'peer-focus:ring-4 peer-focus:ring-[#63a4ff]',
            checked ? 'bg-[#1976d2]' : 'bg-[#e0e0e0]'
          )}
        >
          {checked && (
            <svg
              aria-label="checkbox-icon"
              className="fill-none stroke-white stroke-2"
              viewBox="0 0 24 24"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
      </div>
      <div>
        <label className="text-white text-sm ml-2">{children}</label>
      </div>
    </label>
  );
}
