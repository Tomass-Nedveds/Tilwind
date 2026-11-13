interface LoadingBoxProps {
  text: string;
}

interface ErrorBoxProps {
  message: string;
  onRetry: () => void;
}

interface EmptyBoxProps {
  title: string;
  text: string;
}

const boxBase = "col-span-full rounded-[18px] px-6 py-10 text-center";

export function LoadingBox({ text }: LoadingBoxProps) {
  return (
    <div
      role="status"
      className={`${boxBase} border border-dashed border-line bg-surface-soft text-sm text-muted`}
    >
      {text}
    </div>
  );
}

export function ErrorBox({ message, onRetry }: ErrorBoxProps) {
  return (
    <div role="alert" className={`${boxBase} border border-[#f3d3d3] bg-[#fdf4f4]`}>
      <p className="m-0 text-sm font-bold text-[#c64444]">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-xl border border-line bg-white px-4 text-xs font-bold transition-transform duration-150 hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Try again
      </button>
    </div>
  );
}

export function EmptyBox({ title, text }: EmptyBoxProps) {
  return (
    <div className={`${boxBase} border border-dashed border-line bg-surface-soft`}>
      <strong className="block text-sm">{title}</strong>
      <p className="mb-0 mt-1 text-xs text-muted">{text}</p>
    </div>
  );
}
