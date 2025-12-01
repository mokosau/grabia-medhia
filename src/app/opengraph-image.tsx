// src/app/opengraph-image.tsx
import { ImageResponse } from 'next/og';

// Route segment config
export const runtime = 'edge';

// Image metadata
export const alt = 'Gravure Collection';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

// Image generation
export default async function Image() {
  // Font
  // const inter = await fetch(
  //   new URL('./Inter-SemiBold.ttf', import.meta.url)
  // ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '"Inter"',
        }}
      >
        <div
          style={{
            background: 'linear-gradient(to right, #ec4899, #8b5cf6)',
            width: '100%',
            height: '20px',
          }}
        />
        <div style={{ marginTop: 40 }}>Gravure Collection</div>
        <div
          style={{
            fontSize: 48,
            color: 'gray',
            marginTop: 20,
          }}
        >
          心揺さぶる、一瞬を。
        </div>
      </div>
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported icons size metadata
      // config to also set the ImageResponse's width and height.
      ...size,
      // fonts: [
      //   {
      //     name: 'Inter',
      //     data: inter,
      //     style: 'normal',
      //     weight: 400,
      //   },
      // ],
    }
  );
}
