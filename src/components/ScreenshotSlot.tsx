"use client";

import React, { useState } from "react";

interface ScreenshotSlotProps {
  filename: string;
  slotNumber: number;
  title: string;
  caption: string;
  windowLabel?: string;
}

/**
 * 模組化截圖挖空視窗元件：
 * - 當 web/public/screenshots/<filename> 圖片存在時，自動顯示真實截圖。
 * - 尚未放入圖片時，顯示擬真電腦視窗外框與清晰提示，絕不破圖！
 */
export function ScreenshotSlot({
  filename,
  slotNumber,
  title,
  caption,
  windowLabel = "AnyDesk 連線助手",
}: ScreenshotSlotProps) {
  const [imgMissing, setImgMissing] = useState(false);
  const srcPath = `/screenshots/${filename}`;

  return (
    <div className="rounded-2xl border border-slate-700/80 bg-slate-900/90 shadow-2xl overflow-hidden backdrop-blur">
      {/* 擬真電腦視窗頂部列 */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800/90 border-b border-slate-700/70">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/90 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-400/90 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/90 inline-block" />
          <span className="ml-2 text-xs text-slate-300 font-medium truncate">
            {windowLabel}
          </span>
        </div>
        <span className="text-[11px] px-2 py-0.5 rounded bg-slate-700/80 text-sky-300 font-mono">
          圖 {slotNumber}
        </span>
      </div>

      {/* 畫面內容區：自動載入圖片或優雅降級為預留框 */}
      <div className="relative bg-slate-950/70">
        {!imgMissing ? (
          <img
            src={srcPath}
            alt={title}
            onError={() => setImgMissing(true)}
            className="w-full h-auto block object-contain"
          />
        ) : (
          <div className="min-h-[250px] sm:min-h-[300px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
            <div className="w-14 h-14 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-2xl mb-4">
              🖼️
            </div>
            <p className="text-base sm:text-lg font-semibold text-white mb-1.5">
              {title}
            </p>
            <p className="text-sm text-slate-400 max-w-md mb-4 leading-relaxed">
              {caption}
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-amber-300 font-mono">
              <span>待放入截圖：</span>
              <span>public/screenshots/{filename}</span>
            </div>
          </div>
        )}
      </div>

      {/* 底部白話圖說列 */}
      <div className="px-4 py-2.5 bg-slate-900/95 border-t border-slate-800 text-xs sm:text-sm text-slate-300 flex items-center justify-between gap-2">
        <span>💡 {caption}</span>
      </div>
    </div>
  );
}
