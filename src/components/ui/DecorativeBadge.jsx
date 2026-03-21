function DecorativeBadge({ children, className = '' }) {
  return <span className={`decorative-badge ${className}`.trim()}>{children}</span>
}

export default DecorativeBadge
