/**
 * FloatingInput
 * Renders a bordered input with a small purple label pinned to the top-left
 * of the border — matching the Adobe XD design exactly.
 */
export default function FloatingInput({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
}) {
  return (
    <div className="field-wrap">
      <span className="field-label">
        {label}
        {required && '*'}
      </span>
      <input
        className="field-input"
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete="off"
      />
    </div>
  );
}
