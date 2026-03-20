export default function FormField({
  id,
  label,
  value,
  onChange,
  type = "text",
  min,
  step,
  options,
  error,
}) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>

      {options ? (
        <select id={id} name={id} value={value} onChange={onChange} aria-invalid={Boolean(error)}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          min={min}
          step={step}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
        />
      )}

      {error ? <small className="field-error">{error}</small> : null}
    </div>
  );
}