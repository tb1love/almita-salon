import { ImageResponse } from 'next/og';

export const alt = "Салон красоты Al'mita";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background:
            'linear-gradient(135deg, #FDF8F6 0%, #FAF0ED 40%, #ECC8BF 100%)',
          color: '#2D2D2D',
          fontFamily: 'Inter, system-ui, sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 48,
            left: 60,
            fontSize: 34,
            opacity: 0.7,
          }}
        >
          Al&apos;mita
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '0 80px',
          }}
        >
          <div style={{ fontSize: 64, marginBottom: 18 }}>Al&apos;mita</div>
          <div
            style={{
              fontSize: 36,
              lineHeight: 1.25,
              maxWidth: 980,
              marginBottom: 16,
            }}
          >
            Салон красоты в Калининском районе Новосибирска
          </div>
          <div style={{ fontSize: 28, opacity: 0.85 }}>
            Ул. Мясниковой, 30 • Ежедневно 10:00-20:00
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
