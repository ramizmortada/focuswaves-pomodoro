import Script from 'next/script'

export function YouTubeScript() {
  return (
    <Script
      src="https://www.youtube-nocookie.com/iframe_api"
      strategy="lazyOnload"
      onLoad={() => {
        // Script has loaded
      }}
    />
  )
}