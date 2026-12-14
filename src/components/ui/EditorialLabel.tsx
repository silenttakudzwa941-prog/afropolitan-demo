type EditorialLabelProps = {
  children: string;
  number?: string;
  className?: string;
};

export function EditorialLabel({
  children,
  number,
  className = "",
}: EditorialLabelProps) {
  return (
    <div
      className={`flex items-center gap-3 ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-px w-8 shrink-0 bg-champagne"
      />

      {number && (
        <span className="eyebrow text-champagne">
          {number}
        </span>
      )}

      <span className="eyebrow">
        {children}
      </span>
    </div>
  );
}