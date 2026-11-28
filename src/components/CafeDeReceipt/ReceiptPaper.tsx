'use client';

import React, { useState } from 'react';
import html2canvas from 'html2canvas';

export interface ReceiptData {
  id: string;
  type?: 'goal' | 'letter';
  goal: string;
  inspiration: string;
  recipient?: string;
  sender?: string;
  timestamp: string;
}

interface ReceiptPaperProps {
  receipt: ReceiptData;
  isPrinting?: boolean;
  isDraft?: boolean;
  showSaveButton?: boolean;
  onDelete?: (id: string) => void;
}

const BARCODE_WIDTHS = [2, 1, 3, 1, 4, 1, 2, 3, 1, 2, 4, 1, 3, 2, 1, 2, 3, 1];

export default function ReceiptPaper({
  receipt,
  isPrinting = false,
  isDraft = false,
  showSaveButton = true,
  onDelete,
}: ReceiptPaperProps) {
  const { goal, inspiration, timestamp, id, type = 'goal', recipient, sender } = receipt;
  const [savedNotice, setSavedNotice] = useState(false);

  const handleDownloadImage = async () => {
    const element = document.getElementById(`receipt-paper-${id}`);
    if (!element) return;

    const canvas = await html2canvas(element, {
      backgroundColor: null,
      scale: 2,
    });

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `cafe-de-receipt-${id.slice(0, 8)}.png`;
    link.click();

    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1600);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-[380px] relative group">
      <div
        id={`receipt-paper-${id}`}
        className={`w-full bg-[#fbf9f5] text-zinc-800 p-7 sm:p-8 font-receipt text-sm border-t-8 border-dashed border-zinc-400/40 transition-all duration-700 ease-out origin-top relative ${
          isPrinting ? 'animate-receipt-print' : 'translate-y-0'
        } ${isDraft ? 'opacity-90' : 'opacity-100'}`}
        style={{
          boxShadow:
            '0 20px 36px -12px rgba(70, 52, 32, 0.24), 0 4px 12px -4px rgba(70, 52, 32, 0.08)',
        }}
      >
        {onDelete && !isPrinting && (
          <button
            type="button"
            data-html2canvas-ignore="true"
            onClick={() => onDelete(id)}
            title="영수증 삭제"
            aria-label="영수증 삭제"
            className="absolute top-3 right-3 text-zinc-400 hover:text-red-600 w-7 h-7 flex items-center justify-center rounded-full hover:bg-zinc-200/70 transition-colors cursor-pointer"
          >
            <svg
              width="13"
              height="13"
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
        )}

        {/* 헤더 */}
        <div className="text-center border-b border-dashed border-zinc-400 pb-5 mb-5">
          <h1 className="text-base sm:text-lg font-bold tracking-[0.16em] uppercase text-zinc-900">
            {type === 'letter' ? 'CAFÉ LETTER' : 'CAFÉ DE RECEIPT'}
          </h1>
          <p className="text-[11px] text-zinc-400 mt-1 overflow-hidden whitespace-nowrap tracking-tighter">
            ----------------------------------------
          </p>
          <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">{timestamp}</p>
        </div>

        {/* 본문 (타입에 따른 분기) */}
        {type === 'letter' ? (
          <div className="space-y-4 mb-7">
            {recipient && (
              <p className="text-xs font-bold text-zinc-500 tracking-wider">
                TO. {recipient}
              </p>
            )}
            <p className="text-[15px] text-zinc-900 whitespace-pre-wrap leading-relaxed italic my-4">
              &ldquo;{goal || '전하고 싶은 문장을 적어보세요.'}&rdquo;
            </p>
            {sender && (
              <p className="text-xs font-bold text-zinc-500 tracking-wider text-right">
                FROM. {sender}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-5 mb-7">
            <div>
              <span className="text-zinc-400 block text-[11px] uppercase font-semibold tracking-wider">
                [ TODAY&apos;S FOCUS ]
              </span>
              <p className="text-[15px] font-bold text-zinc-900 mt-1.5 whitespace-pre-wrap leading-relaxed">
                {goal || '오늘의 목표를 입력해주세요.'}
              </p>
            </div>

            {inspiration && (
              <div className="border-t border-dotted border-zinc-300 pt-4">
                <span className="text-zinc-400 block text-[11px] uppercase font-semibold tracking-wider">
                  [ INSPIRATION NOTE ]
                </span>
                <p className="text-zinc-700 mt-1.5 italic whitespace-pre-wrap leading-relaxed text-[13px]">
                  &ldquo;{inspiration}&rdquo;
                </p>
              </div>
            )}
          </div>
        )}

        {/* 푸터 & 바코드 */}
        <div className="border-t border-dashed border-zinc-400 pt-5 text-center space-y-4">
          <div className="flex justify-between text-[11px] text-zinc-500 font-medium tracking-wide">
            <span>{type === 'letter' ? 'RECORDED MOMENT' : 'TAX INCLUDED'}</span>
            <span>{type === 'letter' ? 'IN RECEIPT' : '100% FOCUS'}</span>
          </div>

          <div className="flex justify-center items-center gap-[5px] h-9 py-1 opacity-85">
            {BARCODE_WIDTHS.map((w, i) => (
              <span
                key={i}
                className="bg-zinc-800 h-full inline-block"
                style={{ width: `${w * 1.75}px` }}
              />
            ))}
          </div>

          <p className="text-[11px] text-zinc-400 tracking-[0.14em] pt-0.5">
            {type === 'letter' ? 'SEND WITH HEART' : 'THANK YOU FOR YOUR FOCUS'}
          </p>
        </div>
      </div>

      {isDraft && !isPrinting && (
        <span className="mt-3.5 text-[11px] font-receipt tracking-[0.16em] uppercase text-[#786E62]">
          Live Preview · 인쇄하면 보관함에 저장됩니다
        </span>
      )}

      {showSaveButton && !isPrinting && !isDraft && (
        <button
          type="button"
          onClick={handleDownloadImage}
          className="mt-4 px-4 py-2 bg-[#1C1917] hover:bg-[#332E2A] active:scale-[0.98] text-[#FAF7F1] text-[11px] font-receipt tracking-[0.15em] rounded-full transition-all flex items-center gap-2 shadow-md shadow-[#1C1917]/15 cursor-pointer"
        >
          {savedNotice ? (
            <>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              SAVED PNG
            </>
          ) : (
            <>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              SAVE AS PNG
            </>
          )}
        </button>
      )}
    </div>
  );
}
