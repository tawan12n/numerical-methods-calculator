import { useEffect, useState } from "react";

type Props = {
  value: number;
  onChange: (value: number) => void;
  label: string;
  className?: string;
};

/** Number field that keeps what is being typed (such as "-" or "0.0") until it is a number. */
export default function NumberInput({ value, onChange, label, className = "" }: Props) {
  const [text, setText] = useState(String(value));

  useEffect(() => {
    setText((current) => (Number(current) === value ? current : String(value)));
  }, [value]);

  return (
    <input
      type="number"
      step="any"
      aria-label={label}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        onChange(Number(e.target.value));
      }}
      onBlur={() => setText(String(value))}
      className={`p-2 rounded border border-gray-300 mr-2 text-black ${className}`}
    />
  );
}
