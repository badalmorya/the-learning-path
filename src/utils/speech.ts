// Web Speech API wrapper with graceful cross-browser fallbacks

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  readonly length: number;
  readonly isFinal: boolean;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  readonly results: {
    readonly length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return Boolean(getRecognitionCtor());
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakText(
  text: string,
  options: { rate?: number; pitch?: number; lang?: string; onEnd?: () => void } = {}
): void {
  if (!isSpeechSynthesisSupported()) {
    options.onEnd?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = options.lang ?? 'en-GB';
    utterance.rate = options.rate ?? 0.96;
    utterance.pitch = options.pitch ?? 1.0;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.startsWith('en-GB') && /natural|google|serena|daniel|kate/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('en-US') && /natural|google|samantha|aria/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('en'));
    if (preferred) utterance.voice = preferred;

    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onEnd?.();
    window.speechSynthesis.speak(utterance);
  } catch {
    options.onEnd?.();
  }
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export interface ListenCallbacks {
  onInterim?: (text: string) => void;
  onResult: (transcript: string, confidence: number) => void;
  onError?: (reason: string) => void;
  onEnd?: () => void;
}

export function startListening(callbacks: ListenCallbacks, lang = 'en-US'): () => void {
  const Ctor = getRecognitionCtor();
  if (!Ctor) {
    callbacks.onError?.('Speech recognition is not supported in this browser. Type your response instead.');
    callbacks.onEnd?.();
    return () => {};
  }

  let recognition: SpeechRecognitionLike | null = null;
  try {
    recognition = new Ctor();
    recognition.lang = lang;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    let finalTranscript = '';
    let bestConfidence = 0.86;

    recognition.onresult = (event) => {
      let interim = '';
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        const piece = res[0]?.transcript ?? '';
        const conf = res[0]?.confidence;
        if (typeof conf === 'number' && conf > 0) bestConfidence = conf;
        if (res.isFinal) {
          finalTranscript += piece + ' ';
        } else {
          interim += piece;
        }
      }
      if (interim.trim()) callbacks.onInterim?.(interim.trim());
      if (finalTranscript.trim()) {
        callbacks.onResult(finalTranscript.trim(), bestConfidence);
        finalTranscript = '';
      }
    };

    recognition.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        callbacks.onError?.('Microphone permission denied. Please allow access or type your answer.');
      } else if (e.error === 'no-speech') {
        callbacks.onError?.('No speech detected — try speaking a little closer to your microphone.');
      } else {
        callbacks.onError?.(`Voice input paused (${e.error}). You can type freely.`);
      }
    };

    recognition.onend = () => {
      callbacks.onEnd?.();
    };

    recognition.start();
  } catch {
    callbacks.onError?.('Unable to start microphone right now. Please type your response.');
    callbacks.onEnd?.();
  }

  return () => {
    try {
      recognition?.stop();
    } catch {
      // ignore
    }
  };
}
