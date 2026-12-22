import { useId } from "react";

import type {
  InputHTMLAttributes,
} from "react";

type TextFieldProps =
  InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    hint?: string;
    error?: string;
  };

function TextField({
  label,
  hint,
  error,
  id,
  className = "",
  ...props
}: TextFieldProps) {

  const generatedId = useId();

  const inputId = id ?? generatedId;
  const message = error || hint;
  const messageId = `${inputId}-message`;

  return (
    <div className="form-field">

      <label htmlFor={inputId}>
        {label}
      </label>

      <input
        id={inputId}
        className={`form-input ${className}`}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? messageId : undefined}
        {...props}
      />

      {message && (
        <p
          id={messageId}
          className={`form-message ${error ? "form-error" : ""}`}
        >
          {message}
        </p>
      )}

    </div>
  );
}

export default TextField;