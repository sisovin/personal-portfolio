import type { ComponentPropsWithoutRef } from 'react';

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export function Button({ variant = 'primary', type = 'button', ...props }: ButtonProps) {
  let className = '';

  switch (variant) {
    case 'primary':
      className = 'bg-blue-500 text-white hover:bg-blue-600';
      break;
    case 'secondary':
      className = 'bg-gray-500 text-white hover:bg-gray-600';
      break;
    case 'danger':
      className = 'bg-red-500 text-white hover:bg-red-600';
      break;
    default:
      className = 'bg-blue-500 text-white hover:bg-blue-600';
  }

  return <button type={type} {...props} className={[className, props.className].filter(Boolean).join(' ')} />;
}

export default Button;
