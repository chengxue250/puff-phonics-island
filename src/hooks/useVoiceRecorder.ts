import { useCallback, useEffect, useRef, useState } from 'react';

export interface VoiceRecorderState {
  isRecording: boolean;
  audioUrl: string | null;
  volumeLevels: number[];
  error: string | null;
  isPlayingBack: boolean;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  playRecording: () => Promise<void>;
  clearRecording: () => void;
}

export function useVoiceRecorder(onRecorded?: () => void): VoiceRecorderState {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [volumeLevels, setVolumeLevels] = useState<number[]>([0.15, 0.2, 0.25, 0.2, 0.15, 0.2, 0.25, 0.15]);
  const [error, setError] = useState<string | null>(null);
  const [isPlayingBack, setIsPlayingBack] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const analyserCtxRef = useRef<AudioContext | null>(null);

  const cleanupStreams = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (analyserCtxRef.current) {
      analyserCtxRef.current.close().catch(() => undefined);
      analyserCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupStreams();
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [cleanupStreams, audioUrl]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
    cleanupStreams();
    setVolumeLevels([0.15, 0.2, 0.25, 0.2, 0.15, 0.2, 0.25, 0.15]);
  }, [cleanupStreams]);

  const startRecording = useCallback(async () => {
    setError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError('当前浏览器暂不支持麦克风录音，可以直接跟着口型大声朗读哦！');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        onRecorded?.();
      };

      // Live visualizer
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        const ctx = new Ctx();
        analyserCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 32;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);

        const tick = () => {
          analyser.getByteFrequencyData(data);
          const bars = Array.from({ length: 8 }, (_, idx) => {
            const v = data[idx + 1] ?? 0;
            return Math.max(0.14, Math.min(1, v / 170));
          });
          setVolumeLevels(bars);
          rafRef.current = requestAnimationFrame(tick);
        };
        tick();
      }

      recorder.start();
      setIsRecording(true);
      timerRef.current = window.setTimeout(() => {
        stopRecording();
      }, 3600);
    } catch {
      setError('没有拿到麦克风权限，请点击浏览器地址栏允许麦克风，或直接跟着口型大声念吧！');
      cleanupStreams();
      setIsRecording(false);
    }
  }, [audioUrl, cleanupStreams, onRecorded, stopRecording]);

  const playRecording = useCallback(async () => {
    if (!audioUrl) return;
    return new Promise<void>((resolve) => {
      const audio = new Audio(audioUrl);
      setIsPlayingBack(true);
      audio.onended = () => {
        setIsPlayingBack(false);
        resolve();
      };
      audio.onerror = () => {
        setIsPlayingBack(false);
        resolve();
      };
      audio.play().catch(() => {
        setIsPlayingBack(false);
        resolve();
      });
    });
  }, [audioUrl]);

  const clearRecording = useCallback(() => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setError(null);
  }, [audioUrl]);

  return {
    isRecording,
    audioUrl,
    volumeLevels,
    error,
    isPlayingBack,
    startRecording,
    stopRecording,
    playRecording,
    clearRecording,
  };
}
