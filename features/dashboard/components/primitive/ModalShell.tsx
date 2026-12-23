'use client';

import { useEffect, type ReactNode } from 'react';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  maxWidthClass?: string;
  borderClass?: string;
  children: ReactNode;
}

export function ModalShell({
  isOpen,
  onClose,
  maxWidthClass = 'max-w-xl',
  borderClass = 'border-surface-border',
  children,
}: ModalShellProps) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-xs'
      onClick={onClose}
      role='dialog'
      aria-modal='true'
    >
      <div
        className={`bg-white w-full ${maxWidthClass} max-h-[92vh] rounded-2xl border ${borderClass} shadow-2xl flex flex-col overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
