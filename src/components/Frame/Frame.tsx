import type { FrameProps } from './frame.interface';

export default function Frame({ title, children }: Readonly<FrameProps>) {
  return (
    <div className="bg-[#424242] my-6 mx-0 rounded-sm">
      <h3 className="text-xl font-bold bg-[#111] text-white px-4 py-2.5 rounded-t-sm">
        {title}
      </h3>
      <div className="flex flex-row flex-wrap">{children}</div>
    </div>
  );
}
