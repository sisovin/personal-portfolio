import type { ComponentPropsWithoutRef } from 'react';

interface FormProps extends ComponentPropsWithoutRef<'form'> {
  variant?: 'default' | 'outlined' | 'elevated';
}

export function Form({ variant = 'default', ...props }: FormProps) {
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

  return <form {...props} className={[className, props.className].filter(Boolean).join(' ')} />;
}

export default Form;
