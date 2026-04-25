export const YOUTUBE_PLAYER_CONFIG = {
    height: '0',
    width: '0',
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      modestbranding: 1,
      playsinline: 1,
      rel: 0,
      showinfo: 0,
      origin: typeof window !== 'undefined' ? window.location.origin : '',
      enablejsapi: 1,
      host: 'https://www.youtube-nocookie.com',
      nocookie: true,
      live_playback: 1
    }
  } as const;
  
  export function loadYouTubeAPI(): Promise<void> {
    return new Promise((resolve) => {
      if (typeof window.YT !== 'undefined' && window.YT.Player) {
        resolve();
        return;
      }

      const originalFetch = window.fetch;
      window.fetch = function(input, init) {
        return originalFetch(input, init).catch(error => {
          if (error.message.includes('ERR_BLOCKED_BY_CLIENT')) {
            return Promise.resolve(new Response());
          }
          throw error;
        });
      };

      const loadScript = () => {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube-nocookie.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      };

      window.onYouTubeIframeAPIReady = () => {
        resolve();
      };

      loadScript();
    });
  }