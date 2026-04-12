function Button({ children, size = 'medium', variant = 'primary' }) {
  return (
    <button className={`button button-${variant} button-${size}`} type="button">
      {children}
    </button>
  )
}

export default Button
