'use client';

import React, { useEffect, useState } from 'react';
import SoundMixer from './SoundMixer';
import ReceiptPrinter from './ReceiptPrinter';
import ArchiveDrawer from './ArchiveDrawer';
import { ReceiptData } from './ReceiptPaper';

const STORAGE_KEY = 'cafe_receipt_history';

export default function CafeWorkspace() {
  const [history, setHistory] = useState<ReceiptData[]>([]);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [seoulTime, setSeoulTime] = useState('SEOUL');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setHistory(parsed);
        }
      } catch (e) {
        console.error('Failed to parse receipt history', e);
      }
    }
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const time = now.toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
      });
      setSeoulTime(`SEOUL ${time}`);
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleReceiptPrinted = (newReceipt: ReceiptData) => {
    setHistory((prev) => {
      const updated = [newReceipt, ...prev];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleDeleteSingle = (id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearHistory = () => {
    if (confirm('모든 영수증 보관함 내역을 삭제하시겠습니까?')) {
      setHistory([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const issueNumber = String(history.length + 1).padStart(3, '0');

  return (
    <main className="min-h-screen bg-sunlit-paper text-[#231F1B] flex flex-col justify-between">
      {/* 1. Magazine Editorial Header */}
      <header className="w-full border-b border-[#231F1B]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between gap-4">
          {/* Left: Issue No & Seoul Clock */}
          <div className="flex items-center gap-2.5 text-[11px] font-receipt text-[#786E62] tracking-wider">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#8C6239]" />
            <span>NO. {issueNumber}</span>
            <span className="opacity-35 hidden sm:inline">/</span>
            <span className="hidden sm:inline tabular-nums">{seoulTime}</span>
          </div>

          {/* Center: Editorial Masthead */}
          <h1 className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-[0.1em] text-[#1C1917] select-none">
            Café de Receipt
          </h1>

          {/* Right: Archive Drawer Trigger & Portfolio Link */}
          <div className="flex items-center gap-4 text-[11px] font-receipt">
            <button
              type="button"
              onClick={() => setIsArchiveOpen(true)}
              className="text-[#4A423A] hover:text-[#1C1917] underline underline-offset-4 decoration-[#231F1B]/25 hover:decoration-[#1C1917] transition-colors cursor-pointer"
            >
              Archive ({history.length})
            </button>
            <a
              href="https://default-plus.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline text-[#8C8275] hover:text-[#1C1917] transition-colors"
            >
              Default_Plus ↗
            </a>
          </div>
        </div>
      </header>

      {/* 2. Centered Sunlit Desk Workspace */}
      <div className="flex-1 flex items-center px-5 sm:px-8 py-10 sm:py-12">
        <ReceiptPrinter onReceiptPrinted={handleReceiptPrinted} />
      </div>

      {/* 3. Floating Bottom Ambience Dock & Subtle Footer */}
      <div className="w-full px-5 sm:px-8 pb-6 space-y-5">
        <SoundMixer />

        <footer className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] font-receipt text-[#8C8275] tracking-wider">
          <span>Seoul / KR · Paper &amp; Sunlight</span>
          <a
            href="https://default-plus.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1C1917] transition-colors"
          >
            © 2026 Default_Plus
          </a>
        </footer>
      </div>

      {/* 4. Slide-over Receipt Archive Drawer */}
      <ArchiveDrawer
        isOpen={isArchiveOpen}
        history={history}
        onClose={() => setIsArchiveOpen(false)}
        onDelete={handleDeleteSingle}
        onClearAll={handleClearHistory}
      />
    </main>
  );
}
