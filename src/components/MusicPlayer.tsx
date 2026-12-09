import { Music2, Play } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";

/**
 * Background music control, rendered once by the root route so the same button
 * is available on the home page and on every case-study page — and so playback
 * keeps going while navigating between them.
 *
 * The audio comes from a hidden YouTube IFrame player: the visitor starts it
 * with an explicit click (no autoplay), and the volume is forwarded through the
 * IFrame API postMessage protocol.
 */
export function MusicPlayer() {
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(45);
  const playerRef = useRef<HTMLIFrameElement>(null);

  const playerCommand = (func: string, args: number[] = []) =>
    playerRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "*",
    );

  const toggleMusic = () => {
    if (musicPlaying) playerCommand("pauseVideo");
    else playerCommand("playVideo");
    setMusicPlaying((value) => !value);
  };

  const changeVolume = (next: number) => {
    setVolume(next);
    playerCommand("setVolume", [next]);
  };

  return (
    <>
      <div className="group fixed bottom-14 left-5 z-[60] flex items-center gap-2">
        <div className="glass-panel pointer-events-none w-0 overflow-hidden rounded-full opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:w-28 group-hover:px-3 group-hover:opacity-100">
          <input
            aria-label="Music volume"
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(event) => changeVolume(Number(event.target.value))}
            className="w-20 accent-primary"
          />
        </div>
        <Button
          variant="icon"
          size="icon"
          onClick={toggleMusic}
          aria-label={musicPlaying ? "Pause background music" : "Play background music"}
          className="animate-pulse-ring size-12"
        >
          {musicPlaying ? (
            <>
              <Music2 />
              <span className="flex h-4 items-end gap-0.5">
                {[0, 1, 2].map((bar) => (
                  <i
                    key={bar}
                    className="animate-equalize w-0.5 bg-primary-bright"
                    style={{ animationDelay: `${bar * 0.15}s` }}
                  />
                ))}
              </span>
            </>
          ) : (
            <Play className="fill-current" />
          )}
        </Button>
      </div>
      <iframe
        ref={playerRef}
        title="Background music"
        aria-hidden
        className="pointer-events-none fixed -left-[9999px] size-px opacity-0"
        src="https://www.youtube.com/embed/xAR6N9N8e6U?enablejsapi=1&autoplay=0&loop=1&playlist=xAR6N9N8e6U&playsinline=1"
        allow="autoplay"
      />
    </>
  );
}
