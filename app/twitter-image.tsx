import { ImageResponse } from 'next/og';

export const alt = "Салон красоты Al'mita";
export const size = {
  width: 1200,
  height: 675,
};
export const contentType = 'image/png';

export default function TwitterImage() {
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
            'linear-gradient(135deg, #FAF7F4 0%, #F5E0DB 42%, #D4918F 100%)',
          color: '#2D2D2D',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            textAlign: 'center',
            alignItems: 'center',
            padding: '0 84px',
          }}
        >
          <div style={{ fontSize: 60, marginBottom: 14 }}>Al&apos;mita</div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.25,
              maxWidth: 980,
              marginBottom: 14,
            }}
          >
            Стрижки, окрашивание, маникюр и онлайн-запись
          </div>
          <div style={{ fontSize: 26, opacity: 0.86 }}>
            Калининский район • Новосибирск
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
