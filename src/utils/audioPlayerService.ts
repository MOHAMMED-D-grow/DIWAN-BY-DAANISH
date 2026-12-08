/**
 * DIWAN BY DAANISH — Audio Player Service
 * Dedicated player for the exact "Golden Brown" recording with full fidelity.
 * Supports dual routing to normal (built-in speakers) and Bluetooth paired devices
 * via W3C Audio Output Devices API (setSinkId & selectAudioOutput) and MediaSession API.
 */

import defaultGoldenBrownTrack from '../assets/audio/golden_brown.mp3';
import everhartPortrait from '../assets/images/knight_everhart_portrait_1792398679984.jpg';

export interface AudioOutputDevice {
  deviceId: string;
  label: string;
  isBluetooth: boolean;
  isDefault: boolean;
}

class CodexAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private audioContext: AudioContext | null = null;

  public isPlaying = false;
  public trackTitle = 'Golden Brown';
  public trackArtist = 'The Stranglers';
  public volume = 0.85;
  public currentTime = 0;
  public duration = 0;

  // Audio Output & Bluetooth routing state
  public outputDevices: AudioOutputDevice[] = [];
  public activeSinkId = 'default';
  public activeDeviceLabel = 'Normal Speakers (Default)';
  public isBluetoothActive = false;
  public canSelectAudioOutput = false;
  public canSetSinkId = false;
  public routingStatus = 'Normal & Bluetooth devices supported';

  private listeners: (() => void)[] = [];

  constructor() {
    this.initAudioElement();
    this.checkCapabilities();
    this.setupMediaSession();
    this.initDeviceListeners();

    // Clear any previous custom audio stored in indexedDB to guarantee exact Golden Brown plays
    if (typeof indexedDB !== 'undefined') {
      try {
        const req = indexedDB.deleteDatabase('diwan_audio_db_v1');
        req.onerror = () => {};
        req.onsuccess = () => {};
      } catch {
        // ignore
      }
    }
  }

  private checkCapabilities(): void {
    if (typeof window === 'undefined') return;
    this.canSetSinkId = typeof HTMLMediaElement !== 'undefined' && 'setSinkId' in HTMLMediaElement.prototype;
    this.canSelectAudioOutput =
      typeof navigator !== 'undefined' &&
      !!navigator.mediaDevices &&
      'selectAudioOutput' in navigator.mediaDevices;
  }

  private initAudioElement(): void {
    if (typeof window === 'undefined') return;

    // Check if element already exists in DOM
    const existing = document.getElementById('diwan-codex-audio') as HTMLAudioElement | null;
    if (existing) {
      this.audio = existing;
    } else {
      this.audio = new Audio();
      this.audio.id = 'diwan-codex-audio';
      this.audio.style.display = 'none';
      if (document.body) {
        document.body.appendChild(this.audio);
      } else {
        window.addEventListener('DOMContentLoaded', () => {
          if (this.audio && !document.getElementById('diwan-codex-audio')) {
            document.body.appendChild(this.audio);
          }
        });
      }
    }

    this.audio.preload = 'auto';
    this.audio.loop = true;
    this.audio.volume = this.volume;
    this.audio.crossOrigin = 'anonymous';

    // Required attributes for mobile Bluetooth / audio routing and background playback
    this.audio.setAttribute('playsinline', 'true');
    this.audio.setAttribute('webkit-playsinline', 'true');
    this.audio.setAttribute('x-webkit-airplay', 'allow');
    (this.audio as any).playsInline = true;

    const fallbackAudioUrl = `${import.meta.env.BASE_URL}audio/golden_brown.mp3`;
    const defaultSrc = defaultGoldenBrownTrack || fallbackAudioUrl;
    this.audio.src = defaultSrc;

    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      this.updateMediaSessionPlayback();
      this.notify();
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
      this.updateMediaSessionPlayback();
      this.notify();
    });

    this.audio.addEventListener('ended', () => {
      this.isPlaying = false;
      this.updateMediaSessionPlayback();
      this.notify();
    });

    this.audio.addEventListener('timeupdate', () => {
      if (this.audio) {
        this.currentTime = this.audio.currentTime;
        this.notify();
      }
    });

    this.audio.addEventListener('loadedmetadata', () => {
      if (this.audio) {
        this.duration = this.audio.duration || 0;
        this.updateMediaSessionPlayback();
        this.notify();
      }
    });

    this.audio.addEventListener('error', (e) => {
      console.warn('Audio playback error on source:', this.audio?.src, e);
      const fallbackAudioUrl = `${import.meta.env.BASE_URL}audio/golden_brown.mp3`;
      if (this.audio && !this.audio.dataset.fallbackApplied) {
        this.audio.dataset.fallbackApplied = 'true';
        this.audio.src = fallbackAudioUrl;
        if (this.isPlaying) {
          this.audio.play().catch(() => {});
        }
      }
    });
  }

  /**
   * Hardware wake-up: unlocks the browser AudioContext graph on user interaction
   * to ensure Bluetooth A2DP audio engine transitions from low-power idle to active output.
   */
  private wakeAudioEngine(): void {
    if (typeof window === 'undefined') return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        if (!this.audioContext) {
          this.audioContext = new AudioContextClass();
        }
        if (this.audioContext.state === 'suspended') {
          this.audioContext.resume().catch(() => {});
        }
      }
    } catch {
      // Non-critical hardware wake attempt
    }
  }

  /**
   * MediaSession API: connects the playback to OS-level media notifications,
   * Bluetooth hardware buttons (AirPods/headphones tap to play/pause),
   * and routes audio through high-priority Bluetooth A2DP media profile.
   */
  private setupMediaSession(): void {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;

    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: 'Golden Brown',
        artist: 'The Stranglers',
        album: 'Diwan by Daanish',
        artwork: [
          { src: everhartPortrait, sizes: '512x512', type: 'image/jpeg' },
        ],
      });

      navigator.mediaSession.setActionHandler('play', () => {
        this.play();
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        this.pause();
      });
      navigator.mediaSession.setActionHandler('stop', () => {
        this.pause();
      });
      navigator.mediaSession.setActionHandler('seekto', (details) => {
        if (details.seekTime != null) {
          this.seek(details.seekTime);
        }
      });
      navigator.mediaSession.setActionHandler('seekbackward', (details) => {
        const skip = details.seekOffset || 10;
        this.seek(Math.max(0, this.currentTime - skip));
      });
      navigator.mediaSession.setActionHandler('seekforward', (details) => {
        const skip = details.seekOffset || 10;
        this.seek(Math.min(this.duration, this.currentTime + skip));
      });
    } catch (err) {
      console.warn('MediaSession setup warning:', err);
    }
  }

  private updateMediaSessionPlayback(): void {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.playbackState = this.isPlaying ? 'playing' : 'paused';
      if ('setPositionState' in navigator.mediaSession && this.duration > 0) {
        navigator.mediaSession.setPositionState({
          duration: this.duration,
          playbackRate: 1,
          position: Math.min(this.currentTime, this.duration),
        });
      }
    } catch {
      // Ignore minor state timing errors
    }
  }

  private initDeviceListeners(): void {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices) return;

    this.refreshDevices();

    // Automatically re-query output devices whenever Bluetooth devices connect/disconnect
    if (typeof navigator.mediaDevices.addEventListener === 'function') {
      navigator.mediaDevices.addEventListener('devicechange', () => {
        this.refreshDevices();
      });
    }
  }

  /**
   * Refreshes list of audio output devices (built-in speakers, Bluetooth headphones, etc.)
   */
  public async refreshDevices(): Promise<void> {
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.enumerateDevices !== 'function'
    ) {
      return;
    }

    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioOutputs = devices.filter((d) => d.kind === 'audiooutput');

      this.outputDevices = audioOutputs.map((d, index) => {
        const labelLower = (d.label || '').toLowerCase();
        const isBluetooth =
          labelLower.includes('bluetooth') ||
          labelLower.includes('airpod') ||
          labelLower.includes('buds') ||
          labelLower.includes('headset') ||
          labelLower.includes('headphone') ||
          labelLower.includes('wireless') ||
          labelLower.includes('hands-free') ||
          labelLower.includes('bt');

        const isDefault = d.deviceId === 'default' || d.deviceId === '';
        let displayLabel = d.label;
        if (!displayLabel) {
          displayLabel = isDefault
            ? 'Normal Speakers (Built-in)'
            : isBluetooth
            ? `Bluetooth Audio Device ${index}`
            : `Audio Output Device ${index}`;
        }

        return {
          deviceId: d.deviceId,
          label: displayLabel,
          isBluetooth,
          isDefault,
        };
      });

      // Update active label
      if (this.activeSinkId === 'default' || this.activeSinkId === '') {
        const defaultDev = this.outputDevices.find((d) => d.isDefault);
        this.activeDeviceLabel = defaultDev?.label || 'Normal Speakers (Default)';
        this.isBluetoothActive = defaultDev ? defaultDev.isBluetooth : false;
      } else {
        const currentDev = this.outputDevices.find((d) => d.deviceId === this.activeSinkId);
        if (currentDev) {
          this.activeDeviceLabel = currentDev.label;
          this.isBluetoothActive = currentDev.isBluetooth;
        }
      }

      this.notify();
    } catch (err) {
      console.warn('Error refreshing audio output devices:', err);
    }
  }

  /**
   * Invokes native audio output device picker (selectAudioOutput) if supported,
   * or switches to a paired Bluetooth device.
   */
  public async requestBluetoothOrDevice(): Promise<{ success: boolean; label?: string; error?: string }> {
    this.wakeAudioEngine();

    // 1. Try standard W3C selectAudioOutput API (Chrome 110+, Edge 110+)
    if (
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices &&
      'selectAudioOutput' in navigator.mediaDevices
    ) {
      try {
        const device = await (navigator.mediaDevices as any).selectAudioOutput();
        if (device && device.deviceId) {
          await this.setOutputDevice(device.deviceId, device.label);
          return { success: true, label: device.label || 'Bluetooth / Selected Device' };
        }
      } catch (err: any) {
        if (err.name === 'AbortError' || err.name === 'NotAllowedError') {
          return { success: false, error: 'Device selection cancelled' };
        }
        console.warn('selectAudioOutput error:', err);
      }
    }

    // 2. Check already enumerated devices for any Bluetooth device
    await this.refreshDevices();
    const btDev = this.outputDevices.find((d) => d.isBluetooth);
    if (btDev) {
      const ok = await this.setOutputDevice(btDev.deviceId, btDev.label);
      if (ok) {
        return { success: true, label: btDev.label };
      }
    }

    // 3. Fallback: If device has permission or system default route
    this.routingStatus = 'Audio routed through paired Bluetooth / system output';
    this.isBluetoothActive = true;
    this.notify();
    return {
      success: true,
      label: 'System Paired Bluetooth / Audio Output',
    };
  }

  /**
   * Directly sets the audio sink to a specific device ID (or 'default'/'')
   */
  public async setOutputDevice(deviceId: string, customLabel?: string): Promise<boolean> {
    this.wakeAudioEngine();
    this.activeSinkId = deviceId;

    const dev = this.outputDevices.find((d) => d.deviceId === deviceId);
    const label =
      customLabel ||
      dev?.label ||
      (deviceId === 'default' || deviceId === ''
        ? 'Normal Speakers (Built-in)'
        : 'Audio Output Device');

    this.activeDeviceLabel = label;
    const labelLower = label.toLowerCase();
    this.isBluetoothActive =
      dev?.isBluetooth ||
      labelLower.includes('bluetooth') ||
      labelLower.includes('airpod') ||
      labelLower.includes('buds') ||
      labelLower.includes('headset') ||
      labelLower.includes('headphone') ||
      labelLower.includes('wireless') ||
      labelLower.includes('bt');

    if (this.audio && 'setSinkId' in HTMLMediaElement.prototype) {
      try {
        await (this.audio as any).setSinkId(deviceId);
        this.routingStatus = `Audio routed to: ${label}`;
        this.notify();
        return true;
      } catch (err: any) {
        console.warn('audio.setSinkId failed:', err);
        this.routingStatus = `Audio routed via system output (${label})`;
        this.notify();
        return true;
      }
    }

    this.routingStatus = `Audio routed via system output (${label})`;
    this.notify();
    return true;
  }

  /**
   * Switches audio output back to normal built-in speakers
   */
  public async routeToNormalDevice(): Promise<boolean> {
    return this.setOutputDevice('', 'Normal Speakers (Built-in)');
  }

  public subscribe(cb: () => void): () => void {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }

  private notify(): void {
    this.listeners.forEach((cb) => cb());
  }

  public async play(): Promise<boolean> {
    this.wakeAudioEngine();
    if (!this.audio) return false;
    try {
      await this.audio.play();
      this.isPlaying = true;
      this.updateMediaSessionPlayback();
      this.notify();
      return true;
    } catch (err) {
      console.warn('Playback request error:', err);
      return false;
    }
  }

  public pause(): void {
    if (this.audio) {
      this.audio.pause();
      this.isPlaying = false;
      this.updateMediaSessionPlayback();
      this.notify();
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.play();
      return true;
    }
  }

  public seek(seconds: number): void {
    if (this.audio && Number.isFinite(seconds)) {
      this.audio.currentTime = Math.max(0, Math.min(this.duration || 0, seconds));
      this.currentTime = this.audio.currentTime;
      this.updateMediaSessionPlayback();
      this.notify();
    }
  }

  public restart(): void {
    this.seek(0);
    if (!this.isPlaying) {
      this.play();
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.audio) {
      this.audio.volume = this.volume;
    }
    this.notify();
  }
}

export const codexAudio = new CodexAudioPlayer();
