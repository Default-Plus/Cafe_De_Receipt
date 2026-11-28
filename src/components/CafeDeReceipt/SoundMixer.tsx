'use client';

import React from 'react';
import {
  useAudioMixer,
  SOUND_LIST,
  SOUND_PRESETS,
  SoundType,
  SoundConfig,
} from '@/hooks/useAudioMixer';

export default function SoundMixer() {
  const {
    isPlaying,
    volumes,
    activePreset,
    togglePlay,
    changeVolume,
    applyPreset,
  } = useAudioMixer();

  return (
    <section
      aria-label="카페 앰비언트 사운드 믹서"
      className="w-full max-w-4xl mx-auto rounded-2xl bg-[#FAF7F1]/90 backdrop-blur-md border border-[#231F1B]/12 px-5 py-4 sm:px-6 shadow-[0_14px_34px_rgba(60,45,30,0.09)] space-y-4"
    >
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5">
        {/* Left: Play / Pause & Status */}
        <div className="flex items-center justify-between md:justify-start gap-3.5 shrink-0">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? '앰비언스 일시정지' : '앰비언스 재생'}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
                isPlaying
                  ? 'bg-[#1C1917] text-[#FAF7F1] shadow-md shadow-[#1C1917]/20'
                  : 'bg-[#E6DFD2] hover:bg-[#DDD4C4] text-[#1C1917]'
              }`}
            >
              {isPlaying ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="translate-x-[1px]"
                >
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              )}
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold tracking-wide text-[#1C1917]">
                  Cafe Ambience
                </span>
                {/* Subtle Equalizer Bars */}
                <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                  {isPlaying ? (
                    <>
                      <span className="w-[2px] h-full bg-[#8C6239] rounded-full animate-eq-1" />
                      <span className="w-[2px] h-full bg-[#8C6239] rounded-full animate-eq-2" />
                      <span className="w-[2px] h-full bg-[#8C6239] rounded-full animate-eq-3" />
                      <span className="w-[2px] h-full bg-[#8C6239] rounded-full animate-eq-4" />
                    </>
                  ) : (
                    <>
                      <span className="w-[2px] h-1 bg-[#8C8275]/45 rounded-full" />
                      <span className="w-[2px] h-1 bg-[#8C8275]/45 rounded-full" />
                      <span className="w-[2px] h-1 bg-[#8C8275]/45 rounded-full" />
                    </>
                  )}
                </span>
              </div>
              <p className="text-[11px] font-receipt text-[#8C8275] mt-0.5">
                {isPlaying ? 'Playing 3 ambient layers' : 'Paused · Click to start'}
              </p>
            </div>
          </div>
        </div>

        {/* Divider on Desktop */}
        <div className="hidden md:block w-px h-9 bg-[#231F1B]/10" />

        {/* Right: 3 Track Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 flex-1 md:max-w-lg">
          {SOUND_LIST.map(({ id, label, maxVolume = 1 }: SoundConfig) => {
            const currentValue = volumes[id as SoundType];
            const displayPercent = Math.round((currentValue / maxVolume) * 100);

            return (
              <div key={id} className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <label
                    htmlFor={`sound-slider-${id}`}
                    className="text-[#4A423A] font-medium"
                  >
                    {label}
                  </label>
                  <span className="font-receipt text-[#8C8275] tabular-nums">
                    {displayPercent}%
                  </span>
                </div>
                <input
                  id={`sound-slider-${id}`}
                  type="range"
                  min="0"
                  max={maxVolume}
                  step="0.01"
                  value={currentValue}
                  onChange={(e) =>
                    changeVolume(id as SoundType, parseFloat(e.target.value))
                  }
                  className="w-full sunlit-slider"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Mood Preset Strip */}
      <div className="pt-2.5 border-t border-[#231F1B]/8 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10px] font-receipt uppercase tracking-[0.18em] text-[#8C8275]">
          Atmosphere Presets
        </span>
        <div className="flex items-center gap-1.5">
          {SOUND_PRESETS.map((preset) => {
            const isSelected = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`px-2.5 py-1 rounded-full text-[11px] transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#1C1917] text-[#FAF7F1] border-[#1C1917]'
                    : 'bg-transparent text-[#6B6155] border-[#231F1B]/12 hover:border-[#231F1B]/35 hover:text-[#1C1917]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
