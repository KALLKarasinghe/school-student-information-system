export default function FormInput({
  action,
  autoComplete,
  error,
  id,
  label,
  leadingIcon,
  onChange,
  placeholder,
  type = "text",
  value,
}) {
  const describedBy = error ? `${id}-error` : undefined;

  return (
    <div className={`form-field${error ? " form-field--invalid" : ""}`}>
      <label className="form-field__label" htmlFor={id}>
        {label}
        <span aria-hidden="true" className="form-field__required">
          *
        </span>
      </label>
      <div className="form-field__control">
        {leadingIcon ? (
          <span className="form-field__icon" aria-hidden="true">
            {leadingIcon}
          </span>
        ) : null}
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          required
        />
        {action ? <div className="form-field__action">{action}</div> : null}
      </div>
      {error ? (
        <p className="form-field__error" id={describedBy}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
