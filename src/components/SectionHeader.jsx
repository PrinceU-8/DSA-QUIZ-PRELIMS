function SectionHeader({ eyebrow, title, subtitle, align = 'center' }) {
  const alignmentClass = align === 'left' ? 'text-start' : 'text-center mx-auto';

  return (
    <div className={`mb-5 ${alignmentClass}`} style={{ maxWidth: align === 'center' ? '720px' : '100%' }}>
      {eyebrow && (
        <p className="text-danger text-uppercase fw-semibold small mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="fw-bold text-uppercase mb-3">{title}</h2>
      {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
    </div>
  );
}

export default SectionHeader;