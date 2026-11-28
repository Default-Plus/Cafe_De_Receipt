'use client';

import React, { useState } from 'react';
import ReceiptPaper, { ReceiptData } from './ReceiptPaper';

interface ReceiptPrinterProps {
  onReceiptPrinted: (receipt: ReceiptData) => void;
}

function formatKoreanTimestamp(date: Date): string {
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ReceiptPrinter({ onReceiptPrinted }: ReceiptPrinterProps) {
  const [mode, setMode] = useState<'goal' | 'letter'>('goal');
  const [goal, setGoal] = useState('');
  const [inspiration, setInspiration] = useState('');
  const [letterBody, setLetterBody] = useState('');
  const [recipient, setRecipient] = useState('');
  const [sender, setSender] = useState('');

  const [currentReceipt, setCurrentReceipt] = useState<ReceiptData | null>(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const [printedNotice, setPrintedNotice] = useState(false);

  const activeMainText = mode === 'letter' ? letterBody : goal;
  const hasAnyDraft =
    mode === 'letter'
      ? Boolean(letterBody.trim() || recipient.trim() || sender.trim())
      : Boolean(goal.trim() || inspiration.trim());

  const handleModeChange = (nextMode: 'goal' | 'letter') => {
    setMode(nextMode);
    setPrintedNotice(false);
  };

  const handleFieldChange = (setter: (value: string) => void) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setter(e.target.value);
    if (printedNotice) {
      setPrintedNotice(false);
    }
  };

  const handleResetDraft = () => {
    if (mode === 'letter') {
      setLetterBody('');
      setRecipient('');
      setSender('');
    } else {
      setGoal('');
      setInspiration('');
    }
    setPrintedNotice(false);
  };

  const handlePrint = () => {
    if (!activeMainText.trim() || isPrinting) return;

    try {
      const audio = new Audio('/audio/print.mp3');
      audio.play().catch(() => {
        // Autoplay restriction fallback
      });
    } catch {
      // Ignore audio errors
    }

    const formattedDate = formatKoreanTimestamp(new Date());

    const newReceipt: ReceiptData = {
      id: Date.now().toString(),
      type: mode,
      goal: activeMainText.trim(),
      inspiration: mode === 'goal' ? inspiration.trim() : '',
      recipient: mode === 'letter' ? recipient.trim() : undefined,
      sender: mode === 'letter' ? sender.trim() : undefined,
      timestamp: formattedDate,
    };

    setCurrentReceipt(newReceipt);
    setIsPrinting(true);
    setPrintedNotice(false);
    onReceiptPrinted(newReceipt);

    setTimeout(() => {
      setIsPrinting(false);
      setPrintedNotice(true);
    }, 2400);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handlePrint();
    }
  };

  return (
    <div
      onKeyDown={handleKeyDown}
      className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
    >
      {/* Left 6 cols: Editorial Order Card */}
      <div className="lg:col-span-6 space-y-7">
        <div>
          {/* Hairline Mode Tabs */}
          <div className="flex items-center justify-between border-b border-[#231F1B]/12 pb-3">
            <div className="flex items-center gap-6 text-xs font-receipt">
              <button
                type="button"
                onClick={() => handleModeChange('goal')}
                className={`pb-3 -mb-[13px] transition-colors cursor-pointer tracking-wider ${
                  mode === 'goal'
                    ? 'text-[#1C1917] font-bold border-b-2 border-[#1C1917]'
                    : 'text-[#8C8275] hover:text-[#1C1917]'
                }`}
              >
                01. FOCUS GOAL
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('letter')}
                className={`pb-3 -mb-[13px] transition-colors cursor-pointer tracking-wider ${
                  mode === 'letter'
                    ? 'text-[#1C1917] font-bold border-b-2 border-[#1C1917]'
                    : 'text-[#8C8275] hover:text-[#1C1917]'
                }`}
              >
                02. CAFÉ LETTER
              </button>
            </div>

            {hasAnyDraft && !isPrinting && (
              <button
                type="button"
                onClick={handleResetDraft}
                className="text-[11px] font-receipt text-[#8C8275] hover:text-[#1C1917] transition-colors cursor-pointer"
              >
                새로 쓰기
              </button>
            )}
          </div>

          <h2 className="font-serifKr text-2xl sm:text-[28px] leading-[1.42] text-[#1C1917] mt-6">
            {mode === 'goal' ? (
              <>
                지금 이 시간의 문장을
                <br />
                종이 위에 남깁니다.
              </>
            ) : (
              <>
                마음에 고인 짧은 안부를
                <br />
                영수증에 담아 건넵니다.
              </>
            )}
          </h2>
          <p className="text-xs sm:text-[13px] text-[#786E62] mt-2.5 leading-relaxed">
            {mode === 'goal'
              ? '오늘 끝내고 싶은 단 하나의 목표와 스쳐 지나간 영감을 가볍게 기록해보세요.'
              : '건네고 싶었던 짧은 문장을 감열지 편지로 출력해 이미지로 간직할 수 있습니다.'}
          </p>
        </div>

        {/* Inputs */}
        <div className="space-y-5">
          {mode === 'goal' ? (
            <>
              <div>
                <label
                  htmlFor="input-goal"
                  className="block text-[10px] font-receipt uppercase tracking-[0.18em] text-[#8C8275] mb-1.5"
                >
                  Today&apos;s Focus *
                </label>
                <input
                  id="input-goal"
                  type="text"
                  placeholder="예: Café de Receipt 리디자인 마무리하기"
                  value={goal}
                  onChange={handleFieldChange(setGoal)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      handlePrint();
                    }
                  }}
                  className="w-full bg-transparent border-b border-[#231F1B]/22 focus:border-[#1C1917] py-2.5 text-[15px] text-[#1C1917] placeholder-[#A89E91] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="input-inspiration"
                  className="block text-[10px] font-receipt uppercase tracking-[0.18em] text-[#8C8275] mb-2"
                >
                  Inspiration Note
                </label>
                <textarea
                  id="input-inspiration"
                  rows={3}
                  placeholder="예: 창가에 스며드는 오후 햇살, 드립 커피 향, 그리고 고요한 집중."
                  value={inspiration}
                  onChange={handleFieldChange(setInspiration)}
                  className="w-full bg-[#FAF7F1]/85 border border-[#231F1B]/12 focus:border-[#231F1B]/40 rounded-2xl px-4 py-3.5 text-sm leading-relaxed text-[#2C2621] placeholder-[#A89E91] focus:outline-none resize-none transition-colors"
                />
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="input-recipient"
                    className="block text-[10px] font-receipt uppercase tracking-[0.18em] text-[#8C8275] mb-1"
                  >
                    To.
                  </label>
                  <input
                    id="input-recipient"
                    type="text"
                    placeholder="받는 사람"
                    value={recipient}
                    onChange={handleFieldChange(setRecipient)}
                    className="w-full bg-transparent border-b border-[#231F1B]/22 focus:border-[#1C1917] py-2 text-sm text-[#1C1917] placeholder-[#A89E91] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="input-sender"
                    className="block text-[10px] font-receipt uppercase tracking-[0.18em] text-[#8C8275] mb-1"
                  >
                    From.
                  </label>
                  <input
                    id="input-sender"
                    type="text"
                    placeholder="보내는 사람"
                    value={sender}
                    onChange={handleFieldChange(setSender)}
                    className="w-full bg-transparent border-b border-[#231F1B]/22 focus:border-[#1C1917] py-2 text-sm text-[#1C1917] placeholder-[#A89E91] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="input-letter"
                  className="block text-[10px] font-receipt uppercase tracking-[0.18em] text-[#8C8275] mb-2"
                >
                  Letter / Message *
                </label>
                <textarea
                  id="input-letter"
                  rows={4}
                  placeholder="예: 조금 느려도 괜찮아. 오늘도 정말 고생 많았어."
                  value={letterBody}
                  onChange={handleFieldChange(setLetterBody)}
                  className="w-full bg-[#FAF7F1]/85 border border-[#231F1B]/12 focus:border-[#231F1B]/40 rounded-2xl px-4 py-3.5 text-sm leading-relaxed text-[#2C2621] placeholder-[#A89E91] focus:outline-none resize-none transition-colors"
                />
              </div>
            </>
          )}
        </div>

        {/* Action Row */}
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            type="button"
            onClick={handlePrint}
            disabled={!activeMainText.trim() || isPrinting}
            className="px-7 py-3.5 rounded-full bg-[#1C1917] hover:bg-[#332E2A] active:scale-[0.98] disabled:bg-[#D7CEC0] disabled:text-[#8C8275] text-[#FAF7F1] font-receipt text-xs font-bold tracking-[0.16em] transition-all duration-200 shadow-lg shadow-[#1C1917]/15 disabled:shadow-none cursor-pointer disabled:cursor-not-allowed"
          >
            {isPrinting
              ? 'PRINTING...'
              : mode === 'letter'
              ? 'PRINT LETTER ↵'
              : 'PRINT ON PAPER ↵'}
          </button>

          {printedNotice ? (
            <span className="text-[11px] font-receipt text-[#8C6239] tracking-wide">
              ✓ Archive에 저장되었습니다
            </span>
          ) : (
            <span className="text-[11px] font-receipt text-[#8C8275]">
              Ctrl + Enter
            </span>
          )}
        </div>
      </div>

      {/* Right 6 cols: Recessed Linen Paper Tray */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div className="w-full max-w-[430px] rounded-[28px] bg-[#E6DFD2]/80 border border-[#231F1B]/8 px-5 py-6 sm:px-7 sm:py-7 flex flex-col items-center shadow-[inset_0_2px_12px_rgba(60,45,30,0.06)]">
          {/* Printer Header Indicator */}
          <div className="w-[88%] max-w-[360px] flex items-center justify-between text-[10px] font-receipt text-[#8C8275] tracking-[0.16em] mb-2 px-1">
            <span>THERMAL 80MM</span>
            <span className="flex items-center gap-1.5">
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  isPrinting
                    ? 'bg-[#8C6239] animate-pulse'
                    : currentReceipt
                    ? 'bg-emerald-700/75'
                    : 'bg-[#A89E91]'
                }`}
              />
              {isPrinting ? 'PRINTING' : currentReceipt ? 'PRINTED' : 'READY'}
            </span>
          </div>

          {/* Thermal Printer Feed Slot */}
          <div className="w-[88%] max-w-[360px] h-3 rounded-full bg-[#312B26] border border-[#1C1917]/25 shadow-[inset_0_2px_5px_rgba(0,0,0,0.65)] z-10 relative" />

          {/* Paper Output Stage */}
          <div className="w-full flex justify-center -mt-1.5 pt-1.5 pb-1 overflow-hidden relative min-h-[340px]">
            {currentReceipt ? (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 left-1/2 -translate-x-1/2 w-[84%] max-w-[350px] h-4 bg-gradient-to-b from-[#1C1917]/15 to-transparent z-10"
                />
                <ReceiptPaper
                  key={currentReceipt.id}
                  receipt={currentReceipt}
                  isPrinting={isPrinting}
                  showSaveButton={true}
                />
              </>
            ) : (
              <div className="w-full max-w-[340px] mt-5 mb-2 rounded-2xl border border-dashed border-[#231F1B]/12 bg-[#F1ECE2]/45 flex flex-col items-center justify-center text-center px-6 py-12 space-y-3">
                <div className="w-9 h-9 rounded-full bg-[#FAF7F1] border border-[#231F1B]/10 flex items-center justify-center text-[#8C8275]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                    <path d="M8 8h8" />
                    <path d="M8 12h6" />
                  </svg>
                </div>
                <p className="font-serifKr text-[13px] text-[#5C5349] leading-relaxed">
                  문장을 적고 출력 버튼을 누르면
                  <br />
                  이곳으로 영수증이 내려옵니다.
                </p>
                <span className="text-[10px] font-receipt tracking-[0.18em] uppercase text-[#9A8F81]">
                  Waiting for print
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
