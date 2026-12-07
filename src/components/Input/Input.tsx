import type { InputProps } from './input.interface';

export default function Input({
  label,
  type = 'text',
  size = 'normal',
  placeholder,
  value,
  onChange,
}: Readonly<InputProps>) {
  const sizeClassName =
    size === 'large' ? 'max-[512px]:w-full' : 'max-[512px]:w-auto';
  return (
    <div className="flex min-[513px]:flex-row min-[513px]:items-center max-[512px]:flex-col">
      {!!label && (
        <label className="text-white min-[513px]:mr-2 max-[512px]:mb-2">
          {label}
        </label>
      )}
      <input
        className={`text-sm rounded bg-[#d3d3d3] p-1.5 focus-visible:shadow-[0_0_0_3px_#63a4ff]
        max-[375px]:w-full 
        ${sizeClassName}`}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  );
}
