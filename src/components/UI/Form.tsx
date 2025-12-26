import {
  forwardRef, // Allows this component to accept a ref from the parent
  useImperativeHandle, // Lets us expose custom methods (like `clear`) to the parent via ref
  useRef, // For keeping a reference to the actual <form> DOM element
  type ComponentPropsWithoutRef, // TypeScript type for standard form props
  type FormEvent, // Type for the form's submit event
} from "react";

// Props for the Form component
// Extends all standard form props and adds an onSave callback
type FormProps = ComponentPropsWithoutRef<"form"> & {
  onSave: (value: unknown) => void; // Called when form is submitted
};

// Type for the form's ref methods exposed to the parent
export type FormHandle = {
  clear: () => void; // Method to clear/reset the form
};

// The Form component itself
const Form = forwardRef<FormHandle, FormProps>(
  ({ onSave, children, ...otherProps }, ref) => {
    // Reference to the actual <form> element in the DOM
    const formRef = useRef<HTMLFormElement>(null);

    // Expose custom methods to parent via ref
    useImperativeHandle(ref, () => {
      return {
        clear() {
          console.log("Clearing...");
          // Resets all input fields inside the form
          formRef.current?.reset();
        },
      };
    });

    // Handle form submission
    function handleSubmit(e: FormEvent<HTMLFormElement>) {
      e.preventDefault(); // Prevent default browser behavior (page reload)

      // Collect all form inputs as key-value pairs
      const formData = new FormData(e.currentTarget);

      // Convert FormData into a plain object for easier access
      const data = Object.fromEntries(formData); // e.g., { name: "John", age: "30" }

      // Call the parent's onSave function with the collected data
      onSave(data);

      // Optionally reset the form after submission
      formRef.current?.reset();
    }

    return (
      // Render the actual <form> element
      <form {...otherProps} onSubmit={handleSubmit} ref={formRef}>
        {children} {/* Render any child inputs or buttons inside the form */}
      </form>
    );
  }
);

export default Form;
