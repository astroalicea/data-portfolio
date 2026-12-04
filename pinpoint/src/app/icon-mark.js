// Shared by icon.js and apple-icon.js. Full-bleed square so maskable crops stay clean.
export function Mark({ px }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0a0a',
        color: '#fafafa',
        fontSize: px * 0.6,
        fontWeight: 800,
        position: 'relative',
      }}
    >
      P
      <div
        style={{
          position: 'absolute',
          right: px * 0.24,
          bottom: px * 0.24,
          width: px * 0.1,
          height: px * 0.1,
          borderRadius: '50%',
          background: '#ef4444',
        }}
      />
    </div>
  );
}

