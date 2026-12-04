import { ImageResponse } from 'next/og';
import { Mark } from './icon-mark';

export const alt = 'PinPoint: one focus before every roll';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 64,
          padding: 96,
          background: '#0a0a0a',
          color: '#fafafa',
        }}
      >
        <div style={{ width: 240, height: 240, display: 'flex', borderRadius: 48, overflow: 'hidden', border: '2px solid #27272a' }}>
          <Mark px={240} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -2 }}>PinPoint</div>
          <div style={{ fontSize: 44, color: '#a1a1aa' }}>One focus. Every roll.</div>
          <div style={{ fontSize: 30, color: '#71717a' }}>For BJJ white and blue belts</div>
        </div>
      </div>
    ),
    size,
  );
}
