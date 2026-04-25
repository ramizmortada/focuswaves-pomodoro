export default function YouTubePlayer() {
    return (
      <>
        <div id="youtube-player" />
        <style jsx>{`
          #youtube-player {
            position: fixed;
            top: -9999px;
            left: -9999px;
            width: 1px;
            height: 1px;
            pointer-events: none;
            opacity: 0;
          }
        `}</style>
      </>
    );
  }