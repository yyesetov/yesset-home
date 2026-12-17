// Кнопка-филёнка: фаски по углам и внутренний молдинг.
export default function Button({ as: Tag = 'a', variant = 'solid', className = '', children, ...rest }) {
  return (
    <Tag className={`btn btn--${variant} ${className}`} {...rest}>
      <span className="btn__label">{children}</span>
    </Tag>
  );
}
