import { useEffect, useId, useRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import Button from './Button';

type DialogProps = Omit<ComponentPropsWithoutRef<'dialog'>, 'open' | 'onClose' | 'onCancel'> & {
  isOpen: boolean;
  onClose: () => void;
};

export function Dialog({ isOpen, onClose, title = 'Dialog', children, ...props }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open === isOpen) return;

    if (isOpen) dialog.showModal();
    else dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      {...props}
    >
      <h2 id={titleId}>{title}</h2>
      {children}
      <Button onClick={onClose}>Close</Button>
    </dialog>
  );
}

export default Dialog;
