import type { ButtonProps } from './button.interface';

const baseButtonClasses = [
  'inline-flex',
  'items-center',
  'rounded',
  'text-base',
  'my-2 gap-2',
  'px-4 py-1.5',
  'cursor-pointer',
  'transition-[background-color,box-shadow,border] duration-[250ms] ease-in-out',
  'focus-visible:shadow-[0_0_0_3px_#63a4ff]',
  'max-[375px]:w-full',
  'max-[375px]:justify-center',
].join(' ');

const variantClasses = {
  primary: 'bg-[#e0e0e0] hover:bg-[#aeaeae]',
  secondary: 'text-white bg-[#222629] hover:bg-[#363b40]',
  cancel: 'text-white bg-[#d32f2f] hover:bg-[#9a0007]',
} as const;

export default function Button({
  variant = 'primary',
  className = '',
  ...props
}: Readonly<ButtonProps>) {
  return (
    <button
      className={`${baseButtonClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    />
  );
}
