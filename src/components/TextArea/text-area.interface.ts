import { ChangeEvent } from "react";

export interface TextAreaProps {
  title: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
}
