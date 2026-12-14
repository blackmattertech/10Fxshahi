export function Eyebrow({ children, accent = false, className = "" }) {
  return (
    <p
      className={`eyebrow${accent ? " eyebrow--accent" : ""} ${className}`.trim()}
      data-reveal
    >
      {children}
    </p>
  );
}

export function Headline({ as: Tag = "h1", children, className = "" }) {
  return (
    <Tag className={`headline ${className}`.trim()} data-reveal-mask>
      <span>{children}</span>
    </Tag>
  );
}

export function Lede({ children, className = "" }) {
  return (
    <p className={`lede ${className}`.trim()} data-reveal>
      {children}
    </p>
  );
}

export default function AnimatedText({ children, className = "" }) {
  return (
    <div className={className} data-reveal>
      {children}
    </div>
  );
}
