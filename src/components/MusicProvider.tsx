"use client";

import { createContext, useContext, useState } from "react";

interface MusicContextType {
  isMuted: boolean;
  toggleMute: () => void;
  playMusic: () => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => setIsMuted((prev) => !prev);
  const playMusic = () => console.log("Music play requested (stub)");

  return (
    <MusicContext.Provider value={{ isMuted, toggleMute, playMusic }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return context;
}
