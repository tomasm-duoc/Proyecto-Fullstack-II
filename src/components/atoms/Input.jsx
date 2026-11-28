function Input({ tipo = 'text', id, valor, onChange, autoComplete, placeholder, maxLength }) {
  return (
    <input
      type={tipo}
      id={id}
      value={valor}
      onChange={onChange}
      autoComplete={autoComplete}
      placeholder={placeholder}
      maxLength={maxLength}
    />
  )
}

export default Input
