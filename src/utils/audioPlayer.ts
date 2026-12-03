/**
 * Realistic Da'ee Voice Audio Player Utility
 * Converts Gemini TTS PCM / WAV audio buffers and handles high-fidelity playback
 */

export interface DaeeVoiceOption {
  id: string;
  name: string;
  voiceName: 'Charon' | 'Kore' | 'Fenrir' | 'Puck' | 'Zephyr';
  gender: 'male' | 'female';
  style: string;
  description: string;
  arabicName: string;
  recommendedFor: string;
}

export const DAEE_VOICE_PROFILES: DaeeVoiceOption[] = [
  {
    id: 'charon-wise',
    name: 'Shaykh Charon (শেখ চারন)',
    voiceName: 'Charon',
    gender: 'male',
    style: 'Warm, compassionate & wise elder Da\'ee',
    description: 'শান্ত, আন্তরিক ও প্রজ্ঞাময় দাঈ কণ্ঠ — যেকোনো মানুষের হৃদয়ে আলোড়ন তুলতে উপযুক্ত।',
    arabicName: 'الشيخ الحكيم (نبرة وقورة ورحيمة)',
    recommendedFor: 'Inter-faith dialogue & heartfelt doubt clearing',
  },
  {
    id: 'fenrir-scholar',
    name: 'Ustadh Fenrir (উস্তাদ ফেনরির)',
    voiceName: 'Fenrir',
    gender: 'male',
    style: 'Deep, resonant & authoritative scholarly cadence',
    description: 'গম্ভীর, যুক্তিগ্রাহ্য ও স্পষ্ট উচ্চারণ — তুলনামূলক ধর্মতত্ত্ব ও বিজ্ঞানভিত্তিক আলোচনার জন্য আদর্শ।',
    arabicName: 'الأستاذ الباحث (نبرة قوية ومنطقية)',
    recommendedFor: 'Comparative theology & philosophical debates',
  },
  {
    id: 'kore-mentor',
    name: 'Ustadha Kore (উস্তাযাহ কোরে)',
    voiceName: 'Kore',
    gender: 'female',
    style: 'Compassionate, clear & nurturing educator',
    description: 'স্নেহময়ী, স্পষ্ট ও বিনম্র শিক্ষক — নতুন মুসলিম ও আত্মিক প্রশান্তির জন্য বিশেষ উপযোগী।',
    arabicName: 'الأستاذة المربية (نبرة حانية وميسرة)',
    recommendedFor: 'New Muslims, sisters & emotional distress guidance',
  },
  {
    id: 'zephyr-counselor',
    name: 'Brother Zephyr (ব্রাদার জেফির)',
    voiceName: 'Zephyr',
    gender: 'male',
    style: 'Gentle, soothing & thoughtful conversationalist',
    description: 'কোমল ও মিষ্টি কণ্ঠ — জীবনের উদ্দেশ্য ও মানসিক প্রশান্তি অন্বেষণকারীদের জন্য।',
    arabicName: 'المرشد اللطيف (نبرة هادئة ومؤثرة)',
    recommendedFor: 'Peace of mind, grief & anxiety counseling',
  },
  {
    id: 'puck-youth',
    name: 'Da\'ee Puck (দাঈ পাক)',
    voiceName: 'Puck',
    gender: 'male',
    style: 'Energetic, modern & engaging youth speaker',
    description: 'গতিশীল ও প্রাণবন্ত উচ্চারণ — তরুণ প্রজন্মের সংশয় দূরীকরণে উপযুক্ত।',
    arabicName: 'الداعية المعاصر (نبرة حيوية وجذابة)',
    recommendedFor: 'Youth queries, scientific proofs & lively dialogue',
  },
];

/**
 * Converts 16-bit linear PCM base64 string to a standard playable WAV Blob
 */
export function pcmToWavBlob(
  base64Pcm: string,
  sampleRate = 24000,
  numChannels = 1,
  bitsPerSample = 16
): Blob {
  const binaryString = atob(base64Pcm);
  const len = binaryString.length;
  const pcmBytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    pcmBytes[i] = binaryString.charCodeAt(i);
  }

  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const wavHeader = new ArrayBuffer(44);
  const view = new DataView(wavHeader);

  // "RIFF" chunk descriptor
  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + pcmBytes.length, true);
  writeString(view, 8, 'WAVE');

  // "fmt " sub-chunk
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // Subchunk1Size for PCM
  view.setUint16(20, 1, true); // AudioFormat 1 = PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);

  // "data" sub-chunk
  writeString(view, 36, 'data');
  view.setUint32(40, pcmBytes.length, true);

  return new Blob([wavHeader, pcmBytes], { type: 'audio/wav' });
}

function writeString(view: DataView, offset: number, string: string) {
  for (let i = 0; i < string.length; i++) {
    view.setUint8(offset + i, string.charCodeAt(i));
  }
}

let activeAudioElement: HTMLAudioElement | null = null;

export function stopCurrentAudio() {
  if (activeAudioElement) {
    try {
      activeAudioElement.pause();
      activeAudioElement.currentTime = 0;
      activeAudioElement.src = '';
    } catch {
      // ignore
    }
    activeAudioElement = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Plays Gemini realistic TTS audio base64 payload
 */
export async function playRealisticDaeeAudio(
  base64Audio: string,
  mimeType = 'audio/wav',
  sampleRate = 24000,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (err: any) => void
): Promise<() => void> {
  stopCurrentAudio();

  try {
    let audioBlob: Blob;
    const lowerMime = (mimeType || 'audio/wav').toLowerCase();
    if (lowerMime.includes('pcm') || lowerMime.includes('l16')) {
      const rateMatch = lowerMime.match(/rate=(\d+)/);
      const effectiveRate = rateMatch ? Number(rateMatch[1]) : sampleRate;
      audioBlob = pcmToWavBlob(base64Audio, effectiveRate);
    } else {
      const binary = atob(base64Audio);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      audioBlob = new Blob([bytes], { type: mimeType || 'audio/wav' });
    }

    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    activeAudioElement = audio;

    audio.onplay = () => {
      onStart?.();
    };

    audio.onended = () => {
      URL.revokeObjectURL(audioUrl);
      activeAudioElement = null;
      onEnd?.();
    };

    audio.onerror = (e) => {
      URL.revokeObjectURL(audioUrl);
      activeAudioElement = null;
      onError?.(e);
      onEnd?.();
    };

    await audio.play();

    return () => {
      try {
        audio.pause();
        audio.currentTime = 0;
        URL.revokeObjectURL(audioUrl);
      } catch {
        // ignore
      }
      if (activeAudioElement === audio) {
        activeAudioElement = null;
      }
    };
  } catch (err) {
    console.error('Failed to play realistic audio:', err);
    onError?.(err);
    onEnd?.();
    return () => {};
  }
}
