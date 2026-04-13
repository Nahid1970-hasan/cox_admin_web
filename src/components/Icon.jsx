/**
 * Material Icons helper.
 * Usage: <Icon name="dashboard" size={18} />
 *
 * Icon names come from: https://fonts.google.com/icons
 */
export function Icon({ name, size = 18, className = '', title }) {
  const sizeClass =
    size === 15
      ? 'md-15'
      : size === 18
        ? 'md-18'
        : size === 24
          ? 'md-24'
          : size === 36
            ? 'md-36'
            : size === 48
              ? 'md-48'
              : ''

  return (
    <span
      className={`material-icons ${sizeClass} ${className}`.trim()}
      aria-hidden={title ? undefined : 'true'}
      title={title}
    >
      {name}
    </span>
  )
}

