import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Music,
  RotateCcw,
  Sliders,
  X,
  Bluetooth,
  Headphones,
  Speaker,
  Check,
} from 'lucide-react';
import { codexAudio, AudioOutputDevice } from '../utils/audioPlayerService';

interface CodexAudioBarProps {
  darkMode?: boolean;
}

function formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export const CodexAudioBar: React.FC<CodexAudioBarProps> = () => {
  const [isPlaying, setIsPlaying] = useState(codexAudio.isPlaying);
  const [trackTitle, setTrackTitle] = useState(codexAudio.trackTitle);
  const [trackArtist, setTrackArtist] = useState(codexAudio.trackArtist);
  const [volume, setVolume] = useState(codexAudio.volume);
  const [currentTime, setCurrentTime] = useState(codexAudio.currentTime);
  const [duration, setDuration] = useState(codexAudio.duration);
  const [showControls, setShowControls] = useState(false);

  // Bluetooth & Normal Device routing state
  const [outputDevices, setOutputDevices] = useState<AudioOutputDevice[]>(codexAudio.outputDevices);
  const [activeSinkId, setActiveSinkId] = useState(codexAudio.activeSinkId);
  const [activeDeviceLabel, setActiveDeviceLabel] = useState(codexAudio.activeDeviceLabel);
  const [isBluetoothActive, setIsBluetoothActive] = useState(codexAudio.isBluetoothActive);
  const [isRoutingPending, setIsRoutingPending] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const unsubscribe = codexAudio.subscribe(() => {
      setIsPlaying(codexAudio.isPlaying);
      setTrackTitle(codexAudio.trackTitle);
      setTrackArtist(codexAudio.trackArtist);
      setVolume(codexAudio.volume);
      setCurrentTime(codexAudio.currentTime);
      setDuration(codexAudio.duration);
      setOutputDevices([...codexAudio.outputDevices]);
      setActiveSinkId(codexAudio.activeSinkId);
      setActiveDeviceLabel(codexAudio.activeDeviceLabel);
      setIsBluetoothActive(codexAudio.isBluetoothActive);
    });
    return unsubscribe;
  }, []);

  // Close dropdown on outside click or escape
  useEffect(() => {
    if (!showControls) return;

    // Refresh devices when opening the control panel
    codexAudio.refreshDevices();

    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowControls(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowControls(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showControls]);

  const handleTogglePlay = () => {
    codexAudio.toggle();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    codexAudio.seek(val);
  };

  const handleRestart = () => {
    codexAudio.restart();
  };

  const handleToggleMute = () => {
    if (volume > 0) {
      codexAudio.setVolume(0);
    } else {
      codexAudio.setVolume(0.85);
    }
  };

  const handleRouteToBluetooth = async () => {
    setIsRoutingPending(true);
    try {
      await codexAudio.requestBluetoothOrDevice();
    } finally {
      setIsRoutingPending(false);
    }
  };

  const handleRouteToNormal = async () => {
    setIsRoutingPending(true);
    try {
      await codexAudio.routeToNormalDevice();
    } finally {
      setIsRoutingPending(false);
    }
  };

  const handleDeviceChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    setIsRoutingPending(true);
    try {
      await codexAudio.setOutputDevice(selectedId);
    } finally {
      setIsRoutingPending(false);
    }
  };

  return (
    <div ref={containerRef} className="relative inline-flex items-center gap-1.5">
      {/* Main Play / Pause Button with Track Indicator & Bluetooth/Speaker Icon */}
      <button
        type="button"
        onClick={handleTogglePlay}
        className={`inline-flex items-center gap-2 px-3 py-1.5 border transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 rounded-sm ${
          isPlaying
            ? 'bg-[#4A151B] text-[#F5E6CC] border-[#C5A059] shadow-md'
            : 'border-[#C5A059]/30 text-[#B89F7D] hover:text-[#EAD4A6] hover:border-[#C5A059]/60 bg-[#140D0A]/60'
        }`}
        title={
          isPlaying
            ? `Pause audio (${isBluetoothActive ? 'Bluetooth' : 'Normal'} output active)`
            : `Play audio through ${isBluetoothActive ? 'Bluetooth' : 'Normal'} device`
        }
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5 text-[#D9B671] animate-pulse" />
        ) : (
          <Play className="w-3.5 h-3.5 text-[#C5A059]" />
        )}

        <div className="flex items-center gap-1.5 text-xs font-display tracking-wider">
          <Music className="w-3 h-3 text-[#D9B671]" />
          <span className="font-semibold text-[#EAD4A6] max-w-[130px] sm:max-w-[170px] truncate">
            {trackTitle}
          </span>

          {/* Current Device Type Indicator badge */}
          {isBluetoothActive ? (
            <span
              className="inline-flex items-center gap-0.5 text-[9px] uppercase px-1.5 py-0.5 bg-blue-950/80 text-blue-300 border border-blue-500/40 rounded"
              title="Routing through Bluetooth device"
            >
              <Bluetooth className="w-2.5 h-2.5 text-blue-400" />
              BT
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-0.5 text-[9px] uppercase px-1.5 py-0.5 bg-[#2A1810] text-[#C5A059] border border-[#C5A059]/30 rounded"
              title="Routing through normal device speakers"
            >
              <Speaker className="w-2.5 h-2.5 text-[#C5A059]" />
              NORMAL
            </span>
          )}

          {duration > 0 && (
            <span className="text-[10px] text-[#A68F72] hidden sm:inline ml-0.5">
              ({formatTime(currentTime)} / {formatTime(duration)})
            </span>
          )}
          {isPlaying && (
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D9B671] animate-ping ml-1" />
          )}
        </div>
      </button>

      {/* Audio Controls & Device Routing Dropdown Trigger */}
      <button
        type="button"
        onClick={() => setShowControls(!showControls)}
        className={`p-1.5 border transition-colors cursor-pointer rounded-sm flex items-center gap-1 ${
          showControls
            ? 'bg-[#2A1810] text-[#EAD4A6] border-[#C5A059]'
            : isBluetoothActive
            ? 'text-blue-300 border-blue-500/40 bg-blue-950/40 hover:border-blue-400'
            : 'text-[#B89F7D] hover:text-[#EAD4A6] border-[#C5A059]/25 hover:border-[#C5A059]/60 bg-[#140D0A]/60'
        }`}
        title="Volume & Bluetooth / Speaker Device Settings"
      >
        {volume === 0 ? (
          <VolumeX className="w-3.5 h-3.5 text-red-400" />
        ) : isBluetoothActive ? (
          <Headphones className="w-3.5 h-3.5 text-blue-400" />
        ) : (
          <Volume2 className="w-3.5 h-3.5 text-[#C5A059]" />
        )}
      </button>

      {/* Floating Audio Controls & Bluetooth Routing Panel */}
      {showControls && (
        <div className="absolute top-full right-0 mt-2 z-50 w-80 p-4 bg-[#140D0A] border border-[#C5A059]/60 rounded-sm shadow-2xl space-y-3.5 text-xs text-[#EAD4A6]">
          {/* Panel Header */}
          <div className="flex items-center justify-between border-b border-[#C5A059]/30 pb-2">
            <span className="font-display font-semibold tracking-wider text-[#D9B671] flex items-center gap-1.5">
              <Sliders className="w-3 h-3 text-[#C5A059]" />
              AUDIO CONTROLS & ROUTING
            </span>
            <button
              type="button"
              onClick={() => setShowControls(false)}
              className="p-0.5 text-[#A68F72] hover:text-[#EAD4A6] transition-colors cursor-pointer"
              title="Close controls"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Track Details */}
          <div className="space-y-0.5 text-[#C8B294]">
            <p className="font-semibold text-[#F5E6CC] truncate">{trackTitle}</p>
            <p className="text-[11px] italic text-[#9E8566]">{trackArtist}</p>
          </div>

          {/* AUDIO ROUTING: BLUETOOTH & NORMAL DEVICES */}
          <div className="p-2.5 rounded-sm bg-[#1A100C]/90 border border-[#C5A059]/30 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#D9B671] flex items-center gap-1">
                <RadioWaveIcon className="w-3 h-3 text-[#D9B671]" />
                Audio Output Target
              </span>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                  isBluetoothActive
                    ? 'bg-blue-950 text-blue-300 border border-blue-500/50'
                    : 'bg-[#2A1810] text-[#EAD4A6] border border-[#C5A059]/40'
                }`}
              >
                {isBluetoothActive ? 'Bluetooth Active' : 'Normal Speakers'}
              </span>
            </div>

            {/* Quick Switch Buttons for Normal vs Bluetooth */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleRouteToNormal}
                disabled={isRoutingPending}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 border rounded-sm transition-all cursor-pointer text-[11px] ${
                  !isBluetoothActive
                    ? 'bg-[#4A151B] border-[#C5A059] text-[#F5E6CC] shadow-inner font-semibold'
                    : 'bg-[#140D0A] border-[#C5A059]/25 text-[#B89F7D] hover:text-[#EAD4A6] hover:border-[#C5A059]/50'
                }`}
                title="Play through normal built-in device speakers"
              >
                <Speaker className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Normal Device</span>
                {!isBluetoothActive && <Check className="w-3 h-3 text-[#D9B671] ml-auto" />}
              </button>

              <button
                type="button"
                onClick={handleRouteToBluetooth}
                disabled={isRoutingPending}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 border rounded-sm transition-all cursor-pointer text-[11px] ${
                  isBluetoothActive
                    ? 'bg-blue-950/90 border-blue-400 text-blue-200 shadow-inner font-semibold'
                    : 'bg-[#140D0A] border-[#C5A059]/25 text-[#B89F7D] hover:text-blue-300 hover:border-blue-500/50'
                }`}
                title="Switch/Pair with Bluetooth headset, AirPods, or wireless speaker"
              >
                <Bluetooth className="w-3.5 h-3.5 text-blue-400" />
                <span>Bluetooth Device</span>
                {isBluetoothActive && <Check className="w-3 h-3 text-blue-300 ml-auto" />}
              </button>
            </div>

            {/* Active Output Device Label */}
            <div className="text-[10px] text-[#A68F72] flex items-center justify-between truncate bg-[#120B09] px-2 py-1 rounded border border-[#C5A059]/15">
              <span className="text-[#8C7456] truncate max-w-[230px]" title={activeDeviceLabel}>
                Route: <span className="text-[#EAD4A6]">{activeDeviceLabel}</span>
              </span>
            </div>

            {/* If multiple audio output devices detected in browser, show explicit selection */}
            {outputDevices.length > 1 && (
              <div className="space-y-1">
                <label className="text-[10px] text-[#A68F72] block">Select Specific Output Device:</label>
                <select
                  value={activeSinkId}
                  onChange={handleDeviceChange}
                  disabled={isRoutingPending}
                  className="w-full bg-[#140D0A] border border-[#C5A059]/40 text-[#EAD4A6] text-[10px] py-1 px-1.5 rounded-sm focus:outline-none focus:border-[#C5A059]"
                >
                  {outputDevices.map((dev) => (
                    <option key={dev.deviceId || 'default'} value={dev.deviceId}>
                      {dev.isBluetooth ? '🎧 [Bluetooth] ' : '🔊 [Speaker] '}
                      {dev.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <p className="text-[9.5px] leading-tight text-[#8C7456] italic">
              Audio is calibrated for both normal device speakers and paired Bluetooth devices (AirPods, headphones, car audio, or Bluetooth speakers).
            </p>
          </div>

          {/* Time Scrubber */}
          {duration > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] text-[#A68F72]">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
              <input
                type="range"
                min="0"
                max={duration}
                step="0.5"
                value={currentTime}
                onChange={handleSeek}
                className="w-full accent-[#C5A059] cursor-pointer h-1.5 bg-[#2A1810] rounded-sm"
              />
            </div>
          )}

          {/* Volume Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-[#A68F72]">
              <button
                type="button"
                onClick={handleToggleMute}
                className="inline-flex items-center gap-1 hover:text-[#EAD4A6] cursor-pointer"
                title={volume === 0 ? 'Unmute' : 'Mute'}
              >
                {volume === 0 ? (
                  <VolumeX className="w-3.5 h-3.5 text-red-400" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#C5A059]" />
                )}
                <span>Volume</span>
              </button>
              <span>{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => codexAudio.setVolume(parseFloat(e.target.value))}
              className="w-full accent-[#C5A059] cursor-pointer h-1.5 bg-[#2A1810] rounded-sm"
            />
          </div>

          {/* Quick Actions */}
          <div className="pt-1 border-t border-[#C5A059]/20 flex items-center justify-between">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] text-[#B89F7D] hover:text-[#EAD4A6] border border-[#7A5B37]/50 hover:border-[#C5A059] transition-colors rounded-sm cursor-pointer"
              title="Play track from start"
            >
              <RotateCcw className="w-3 h-3 text-[#D9B671]" />
              <span>Replay from Start</span>
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] text-[#EAD4A6] bg-[#4A151B] hover:bg-[#611C24] border border-[#C5A059]/60 transition-colors rounded-sm cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Mini ornamental audio wave icon
function RadioWaveIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
      <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
      <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
    </svg>
  );
}
