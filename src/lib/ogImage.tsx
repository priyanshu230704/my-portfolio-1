import { ImageResponse } from 'next/og';
import { getSiteUrl } from './site';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = 'Priyanshu Chavda — Software Engineer, Mobile & Web';

/** Share-card image used for both OpenGraph and Twitter/X link previews. */
export function renderOgImage() {
  const host = getSiteUrl().replace(/^https?:\/\//, '');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#080a11',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          color: '#f9fafb',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: '#34d399',
            }}
          />
          <div style={{ fontSize: 26, color: '#a7f3d0' }}>
            Available for full-time &amp; contract roles
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>
            Priyanshu Chavda
          </div>
          <div style={{ fontSize: 40, color: '#3b82f6' }}>Software Engineer — Mobile &amp; Web</div>
          <div style={{ fontSize: 30, color: '#94a3b8', maxWidth: 900, lineHeight: 1.4 }}>
            Flutter apps, Django APIs and React interfaces — shipped to the Play Store and App
            Store.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 26,
            color: '#94a3b8',
          }}
        >
          <div style={{ display: 'flex', gap: 28 }}>
            <span>Flutter</span>
            <span>Django</span>
            <span>React</span>
            <span>AWS</span>
          </div>
          <span>{host}</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
