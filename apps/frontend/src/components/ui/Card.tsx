import type { ComponentPropsWithoutRef } from 'react';

interface CardProps extends ComponentPropsWithoutRef<'div'> {
  variant?: 'default' | 'outlined' | 'elevated';
}

export function Card({ variant = 'default', ...props }: CardProps) {
  let className = '';

  switch (variant) {
    case 'default':
      className = 'bg-white shadow-md';
      break;
    case 'outlined':
      className = 'bg-white border border-gray-300';
      break;
    case 'elevated':
      className = 'bg-white shadow-lg';
      break;
    default:
      className = 'bg-white shadow-md';
  }

  return <div {...props} className={[className, props.className].filter(Boolean).join(' ')} />;
}

export default Card;
