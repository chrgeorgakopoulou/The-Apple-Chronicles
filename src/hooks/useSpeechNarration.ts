import { useCallback, useEffect, useState } from 'react';

export interface SpeechState {
  supported: boolean;
  speakingId: string | null;
  rate: number;
  setRate: (rate: number) => void;
  speak: (id: string, text: string) => void;
  stop: () => void;
  toggle: (id: string, text: string) => void;
}

export function useSpeechNarration(): SpeechState {
  const [supported, setSupported] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [rate, setRate] = useState(0.92);

  useEffect(() => {
    setSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const speak = useCallback(
    (id: string, text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = rate;
      utterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      const englishVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en-'));
      if (englishVoice) {
        utterance.voice = englishVoice;
      }

      utterance.onstart = () => setSpeakingId(id);
      utterance.onend = () => setSpeakingId((prev) => (prev === id ? null : prev));
      utterance.onerror = () => setSpeakingId((prev) => (prev === id ? null : prev));

      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    },
    [rate]
  );

  const toggle = useCallback(
    (id: string, text: string) => {
      if (speakingId === id) {
        stop();
      } else {
        speak(id, text);
      }
    },
    [speakingId, speak, stop]
  );

  return {
    supported,
    speakingId,
    rate,
    setRate,
    speak,
    stop,
    toggle,
  };
}
