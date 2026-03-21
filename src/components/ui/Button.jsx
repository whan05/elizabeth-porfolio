function Button({
  href,
  children,
  variant = 'primary',
  className = '',
  type = 'button',
}) {
  const classes = `button button--${variant} ${className}`.trim()

  if (href) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type={type}>
      {children}
    </button>
  )
}

export default Button
