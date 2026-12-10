const Input = ({
  type,
  placeholder,
  onChange,
  onBlur,
  value,
  name
}) => {
  return (
    <input 
      type={type}
      placeholder={placeholder} 
      onChange={onChange} 
      onBlur={onBlur}
      value={value}
      name={name}
    />
  )
}

export default Input