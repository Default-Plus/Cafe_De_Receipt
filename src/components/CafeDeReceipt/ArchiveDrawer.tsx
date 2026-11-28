'use client';

import React, { useEffect, useState } from 'react';
import ReceiptPaper, { ReceiptData } from './ReceiptPaper';

interface ArchiveDrawerProps {
  isOpen: boolean;
  history: ReceiptData[];
  onClose: () => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

type FilterType = 'all' | 'goal' | 'letter';

export default function ArchiveDrawer({
  isOpen,
  history,
  onClose,
  onDelete,
  onClearAll,
}: ArchiveDrawerProps) {
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredHistory = history.filter((item) => {
    if (filter === 'all') return true;
    return (item.type ?? 'goal') === filter;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="영수증 보관함"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="보관함 닫기"
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1917]/30 backdrop-blur-[2px] animate-backdrop-in cursor-pointer"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 w-full max-w-md h-full bg-[#FAF7F1] border-l border-[#231F1B]/12 shadow-2xl flex flex-col animate-drawer-in">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#231F1B]/10 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-receipt uppercase tracking-[0.2em] text-[#8C8275]">
                Receipt Archive
              </p>
              <h2 className="font-serifKr text-lg font-bold text-[#1C1917] mt-0.5">
                저장된 영수증 ({history.length})
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-[11px] font-receipt tracking-wider text-[#8C6239] hover:text-red-700 transition-colors cursor-pointer"
                >
                  CLEAR ALL
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="닫기"
                className="w-8 h-8 rounded-full border border-[#231F1B]/12 hover:bg-[#E6DFD2]/70 flex items-center justify-center text-[#4A423A] transition-colors cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {history.length > 0 && (
            <div className="flex items-center gap-1.5 text-[11px] font-receipt">
              {(
                [
                  { id: 'all', label: 'ALL' },
                  { id: 'goal', label: 'FOCUS' },
                  { id: 'letter', label: 'LETTER' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#1C1917] text-[#FAF7F1] border-[#1C1917]'
                      : 'bg-transparent text-[#786E62] border-[#231F1B]/12 hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Receipt List */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sunlit-scrollbar">
          {filteredHistory.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#E6DFD2]/80 flex items-center justify-center text-[#8C8275]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                  <path d="M8 7h8" />
                  <path d="M8 11h8" />
                  <path d="M8 15h5" />
                </svg>
              </div>
              <p className="font-serifKr text-sm text-[#4A423A]">
                {history.length === 0
                  ? '아직 출력된 영수증이 없습니다.'
                  : '해당 카테고리의 영수증이 없습니다.'}
              </p>
              <p className="text-xs text-[#8C8275] leading-relaxed max-w-[240px]">
                {history.length === 0
                  ? '오늘의 집중 목표나 짧은 편지를 출력하면 이곳에 차곡차곡 보관됩니다.'
                  : '다른 탭을 선택하거나 새 영수증을 출력해보세요.'}
              </p>
            </div>
          ) : (
            <div className="space-y-8 flex flex-col items-center pb-6">
              {filteredHistory.map((item) => (
                <div key={item.id} className="w-full flex justify-center">
                  <ReceiptPaper
                    receipt={item}
                    showSaveButton={true}
                    onDelete={onDelete}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-3.5 border-t border-[#231F1B]/10 text-[11px] font-receipt text-[#8C8275] flex justify-between">
          <span>LOCAL BROWSER STORAGE</span>
          <span>ESC TO CLOSE</span>
        </div>
      </aside>
    </div>
  );
}
