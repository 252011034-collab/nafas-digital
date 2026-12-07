"use client";

interface ToastProps {
  message: string;
  visible: boolean;
}

export function Toast({ message, visible }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 sm:bottom-5 left-4 right-4 sm:left-auto sm:right-5 z-50 rounded-full bg-primary text-on-primary px-4 sm:px-5 py-3 shadow-lg items-center gap-2 max-w-[calc(100vw-2rem)] sm:max-w-sm ${
        visible ? "inline-flex" : "hidden"
      }`}
    >
      <span className="material-symbols-outlined text-accent text-title-md shrink-0" aria-hidden="true">
        check_circle
      </span>
      <span className="font-headline text-sm sm:text-label-lg text-on-primary min-w-0 break-words" data-design-text-token="label-lg">
        {message}
      </span>
    </div>
  );
}
