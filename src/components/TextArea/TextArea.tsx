import { TextAreaProps } from './text-area.interface';

export default function TextArea({
  title,
  value,
  onChange,
}: Readonly<TextAreaProps>) {
  return (
    <div className="my-2">
      <p className="text-white bg-black py-3 px-4 rounded-t-sm">{title}</p>
      <textarea
        className="text-white text-sm bg-[#484848] p-4 
        w-full sm:min-h-auto md:min-h-40
        resize-none rounded-b-sm"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
