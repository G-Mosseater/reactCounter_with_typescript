import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";

// Props for our custom Input component
// Extends standard input props with a label and id
type InputProps = {
  label: string; // Text shown for the label
  id: string;    // Unique identifier for input and label connection
} & ComponentPropsWithoutRef<"input">; // Include all valid input props (type, placeholder, etc.)

// ForwardRef allows parent components to get a ref to the <input> element
const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, id, ...props }, // Destructure props
  ref                      // The forwarded ref from parent
) {
  return (
    <>
      <p>
        <label htmlFor={id}>{label}</label>

        <input id={id} name={id} {...props} ref={ref} />
      </p>
    </>
  );
});

export default Input;
