import { useState } from "react";

type Props = {
  value: number;
  onChange: (value: number) => void;
  label: string;
  className?: string;
};

/** Number field that keeps what is being typed (such as "-" or "0.0") until it is a number. */
export default function NumberInput({ value, onChange, label, className = "" }: Props) {
  const [text, setText] = useState(String(value));

  // Show a value set from outside, such as a random matrix, without touching what is being typed.
  const [shownValue, setShownValue] = useState(value);
  if (value !== shownValue) {
    setShownValue(value);
    if (Number(text) !== value) setText(String(value));
  }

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
