import { useEffect, useRef, useState } from 'react';

export type SoundType = 'rain' | 'drip' | 'cafe';

export interface SoundConfig {
  id: SoundType;
  label: string;
  src: string;
  maxVolume?: number;
}

export interface SoundPreset {
  id: string;
  label: string;
  volumes: Record<SoundType, number>;
}

export const SOUND_LIST: SoundConfig[] = [
  { id: 'rain', label: '빗소리', src: '/audio/rain.mp3', maxVolume: 1 },
  { id: 'drip', label: '드립 커피', src: '/audio/drip.mp3', maxVolume: 1 },
  { id: 'cafe', label: '카페 소음', src: '/audio/cafe.mp3', maxVolume: 2 },
];

export const SOUND_PRESETS: SoundPreset[] = [
  {
    id: 'default',
    label: '기본',
    volumes: { rain: 0.125, drip: 0.3, cafe: 0.8 },
  },
  {
    id: 'rainy',
    label: '비 오는 오후',
    volumes: { rain: 0.55, drip: 0.25, cafe: 0.45 },
  },
  {
    id: 'drip',
    label: '고요한 드립',
    volumes: { rain: 0.08, drip: 0.65, cafe: 0.25 },
  },
];

export function useAudioMixer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePreset, setActivePreset] = useState<string | null>('default');

  // 기본 비율 유지 (빗소리 0.125, 드립 0.3, 카페 소음 0.8)
  const [volumes, setVolumes] = useState<Record<SoundType, number>>({
    rain: 0.125,
    drip: 0.3,
    cafe: 0.8,
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioElementsRef = useRef<Map<SoundType, HTMLAudioElement>>(new Map());
  const gainNodesRef = useRef<Map<SoundType, GainNode>>(new Map());

  useEffect(() => {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const initialVolumes: Record<SoundType, number> = {
      rain: 0.125,
      drip: 0.3,
      cafe: 0.8,
    };

    SOUND_LIST.forEach(({ id, src }) => {
      const audio = new Audio(src);
      audio.loop = true;
      audio.crossOrigin = 'anonymous';

      const track = ctx.createMediaElementSource(audio);
      const gainNode = ctx.createGain();

      gainNode.gain.value = initialVolumes[id];

      track.connect(gainNode);
      gainNode.connect(ctx.destination);

      audioElementsRef.current.set(id, audio);
      gainNodesRef.current.set(id, gainNode);
    });

    return () => {
      ctx.close();
    };
  }, []);

  const togglePlay = async () => {
    if (!audioCtxRef.current) return;

    if (audioCtxRef.current.state === 'suspended') {
      await audioCtxRef.current.resume();
    }

    if (isPlaying) {
      audioElementsRef.current.forEach((audio) => audio.pause());
      setIsPlaying(false);
    } else {
      audioElementsRef.current.forEach((audio) => {
        audio.play().catch(() => {
          // Autoplay restriction fallback
        });
      });
      setIsPlaying(true);
    }
  };

  const changeVolume = (id: SoundType, value: number) => {
    setActivePreset(null);
    setVolumes((prev) => ({ ...prev, [id]: value }));
    const gainNode = gainNodesRef.current.get(id);
    if (gainNode && audioCtxRef.current) {
      gainNode.gain.setTargetAtTime(value, audioCtxRef.current.currentTime, 0.05);
    }
  };

  const applyPreset = (preset: SoundPreset) => {
    setActivePreset(preset.id);
    setVolumes(preset.volumes);
    if (!audioCtxRef.current) return;

    const now = audioCtxRef.current.currentTime;
    (Object.keys(preset.volumes) as SoundType[]).forEach((id) => {
      const gainNode = gainNodesRef.current.get(id);
      if (gainNode) {
        gainNode.gain.setTargetAtTime(preset.volumes[id], now, 0.12);
      }
    });
  };

  return {
    isPlaying,
    volumes,
    activePreset,
    togglePlay,
    changeVolume,
    applyPreset,
  };
}
