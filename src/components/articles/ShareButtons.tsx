'use client';

import { useState } from 'react';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';

interface ShareButtonsProps {
  url: string;
  title: string;
}

export default function ShareButtons({ url, title }: ShareButtonsProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const text = encodeURIComponent(title);
  const link = encodeURIComponent(url);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
    window.setTimeout(() => setStatus('idle'), 2800);
  };

  return (
    <div className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-forest-900/10 pt-6">
      <span className="text-xs font-bold text-ink-mute">اشتراک‌گذاری:</span>

      <a
        className="share-btn"
        href={`https://t.me/share/url?url=${link}&text=${text}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="اشتراک‌گذاری در تلگرام"
      >
        <Send size={15} aria-hidden="true" />
        تلگرام
      </a>

      <a
        className="share-btn"
        href={`https://api.whatsapp.com/send?text=${text}%20${link}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="اشتراک‌گذاری در واتساپ"
      >
        <MessageCircle size={15} aria-hidden="true" />
        واتساپ
      </a>

      <a
        className="share-btn"
        href={`https://twitter.com/intent/tweet?url=${link}&text=${text}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="اشتراک‌گذاری در ایکس"
      >
        <span aria-hidden="true" className="text-[0.8rem] leading-none font-black">
          𝕏
        </span>
        ایکس
      </a>

      <button type="button" className="share-btn" onClick={copyLink} aria-label="کپی نشانی صفحه">
        {status === 'copied' ? (
          <Check size={15} aria-hidden="true" />
        ) : (
          <Copy size={15} aria-hidden="true" />
        )}
        {status === 'copied' ? 'کپی شد' : 'کپی نشانی'}
      </button>

      <span role="status" aria-live="polite" className="text-xs text-ink-mute">
        {status === 'error' ? 'کپی نشد؛ لطفاً دستی کپی کنید.' : ''}
      </span>
    </div>
  );
}
