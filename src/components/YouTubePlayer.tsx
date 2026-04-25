import Script from 'next/script';

export function YouTubePlayer() {
  return (
    <>
      <Script
        src="https://www.youtube.com/iframe_api"
        strategy="lazyOnload"
      />
      <div 
        id="youtube-player"
        style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          opacity: 0,
          pointerEvents: 'none',
          overflow: 'hidden'
        }}
      />
    </>
  );
}