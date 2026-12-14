import { EditorialLabel } from "./EditorialLabel";

type SectionHeadingProps = {
  eyebrow?: string;
  number?: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
};

export function SectionHeading({
  eyebrow,
  number,
  title,
  accent,
  description,
  align = "left",
  className = "",
  id,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={[
        "flex flex-col gap-6",
        centered
          ? "items-center text-center"
          : "items-start text-left",
        className,
      ].join(" ")}
    >
      {eyebrow && (
        <EditorialLabel number={number}>
          {eyebrow}
        </EditorialLabel>
      )}

      <h2 id={id} className="display-title">
        {title}
        {accent && (
          <>
            {" "}
            <span className="editorial-italic">
              {accent}
            </span>
          </>
        )}
      </h2>

      {description && (
        <p className="body-large body-muted max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}