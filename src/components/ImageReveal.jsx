export default function ImageReveal({
  src,
  alt = "",
  className = "",
  caption,
  loading = "lazy",
  fetchPriority,
}) {
  const rootClass = className.includes("gallery-")
    ? className
    : `gallery-main ${className}`.trim();

  return (
    <div className={rootClass}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          data-reveal-image
        />
      ) : (
        <div className="visual-panel" data-reveal-image style={{ height: "100%", minHeight: 0 }}>
          <div className="visual-panel__grid" aria-hidden="true" />
          <div className="visual-panel__frame" aria-hidden="true" />
          <div className="visual-panel__meta">
            <p className="visual-panel__title">{alt || "Visual"}</p>
            <p className="visual-panel__sub">Add showroom photograph</p>
          </div>
        </div>
      )}
      {caption ? <span className="gallery-caption">{caption}</span> : null}
    </div>
  );
}
