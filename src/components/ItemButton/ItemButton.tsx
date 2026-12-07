import type { ItemButtonProps } from './item-button.interface';

export default function ItemButton({
  onClick,
  children,
}: Readonly<ItemButtonProps>) {
  return (
    <button
      className="w-45 m-0.5 py-4 px-0 rounded-sm max-[512px]:w-full
       bg-[#222629] hover:bg-[#363b40] cursor-pointer"
      onClick={onClick}
    >
      <p className="text-sm text-center text-white">{children}</p>
    </button>
  );
}
