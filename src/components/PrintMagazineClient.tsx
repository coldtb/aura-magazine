"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Edit3,
  Eye,
  Move,
  Printer,
  Type,
} from "lucide-react";
import { MagazineBooklet } from "./MagazineBooklet";
import {
  BlockStyle,
  EditorialStudioToolbar,
  EMPTY_STUDIO_STATE,
  StudioState,
} from "./EditorialStudioToolbar";
import { pdfDownloadUrl } from "@/lib/paths";

const STORAGE_KEY = "aura_studio_state_v1";

export function PrintMagazineClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [editMode, setEditMode] = useState(false);
  const [interactionTool, setInteractionTool] = useState<"text" | "move">("text");
  const [studio, setStudio] = useState<StudioState>(EMPTY_STUDIO_STATE);
  const [hydrated, setHydrated] = useState(false);

  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);

  const dragRef = useRef<{
    id: string;
    el: HTMLElement;
    startX: number;
    startY: number;
    origDx: number;
    origDy: number;
  } | null>(null);

  // Load saved edits from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setStudio({
          texts: parsed.texts || {},
          images: parsed.images || {},
          pageBg: parsed.pageBg || {},
          blockStyles: parsed.blockStyles || {},
        });
      }
    } catch {
      // Ignore malformed storage
    }
    setHydrated(true);
  }, []);

  // Save edits to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(studio));
    } catch {
      // Quota exceeded (e.g. huge uploaded image)
    }
  }, [studio, hydrated]);

  // Assign deterministic IDs and apply persisted overrides to the MagazineBooklet DOM
  const syncDomWithStudio = useCallback(() => {
    const root = containerRef.current;
    if (!root) return;

    const pages = Array.from(root.querySelectorAll<HTMLElement>(".mag-page"));
    pages.forEach((pageEl, pIdx) => {
      const pageId = String(pIdx + 1);
      pageEl.dataset.studioPage = pageId;

      if (studio.pageBg[pageId]) {
        pageEl.style.backgroundColor = studio.pageBg[pageId];
      }

      const blocks = Array.from(
        pageEl.querySelectorAll<HTMLElement>("h1, h2, h3, p, blockquote, li")
      );
      blocks.forEach((el, bIdx) => {
        const blockId = `p${pageId}-b${bIdx}`;
        el.dataset.studioBlock = blockId;

        if (studio.texts[blockId] !== undefined && el.innerText !== studio.texts[blockId]) {
          el.innerText = studio.texts[blockId];
        }

        const st = studio.blockStyles[blockId];
        if (st) {
          const dx = st.dx || 0;
          const dy = st.dy || 0;
          el.style.transform = dx || dy ? `translate(${dx}px, ${dy}px)` : "";
          if (st.color) el.style.color = st.color;
          if (st.fontFamily) el.style.fontFamily = st.fontFamily;
          if (st.fontSize) el.style.fontSize = st.fontSize;
          if (st.fontWeight) el.style.fontWeight = st.fontWeight;
          if (st.fontStyle) el.style.fontStyle = st.fontStyle;
          if (st.textAlign) el.style.textAlign = st.textAlign;
        }

        // Toggle contentEditable only in editMode + text tool
        if (editMode && interactionTool === "text") {
          el.contentEditable = "true";
          el.spellcheck = false;
        } else {
          el.removeAttribute("contenteditable");
        }
      });

      const imgs = Array.from(pageEl.querySelectorAll<HTMLImageElement>("img"));
      imgs.forEach((imgEl, iIdx) => {
        const imgId = `p${pageId}-img${iIdx}`;
        imgEl.dataset.studioImg = imgId;
        if (studio.images[imgId]) {
          imgEl.src = studio.images[imgId];
        }
      });
    });
  }, [studio, editMode, interactionTool]);

  useEffect(() => {
    if (!hydrated) return;
    syncDomWithStudio();
  }, [hydrated, syncDomWithStudio]);

  // Highlight selected elements cleanly
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    root.querySelectorAll(".studio-selected-block").forEach((el) => {
      el.classList.remove("studio-selected-block");
    });
    if (editMode && selectedBlockId) {
      const target = root.querySelector(`[data-studio-block="${selectedBlockId}"]`);
      if (target) target.classList.add("studio-selected-block");
    }
  }, [editMode, selectedBlockId]);

  const handleContainerClick = (e: React.MouseEvent) => {
    if (!editMode) return;
    const target = e.target as HTMLElement;

    const pageEl = target.closest<HTMLElement>("[data-studio-page]");
    if (pageEl?.dataset.studioPage) {
      setSelectedPageId(pageEl.dataset.studioPage);
    }

    const imgEl = target.closest<HTMLImageElement>("[data-studio-img]");
    if (imgEl?.dataset.studioImg) {
      e.preventDefault();
      e.stopPropagation();
      setSelectedImageId(imgEl.dataset.studioImg);
      return;
    }

    const blockEl = target.closest<HTMLElement>("[data-studio-block]");
    if (blockEl?.dataset.studioBlock) {
      setSelectedBlockId(blockEl.dataset.studioBlock);
    }
  };

  const handleContainerBlur = (e: React.FocusEvent) => {
    if (!editMode) return;
    const target = e.target as HTMLElement;
    const blockId = target.dataset?.studioBlock;
    if (blockId) {
      const text = target.innerText;
      setStudio((prev) => ({
        ...prev,
        texts: { ...prev.texts, [blockId]: text },
      }));
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!editMode || interactionTool !== "move") return;
    const target = e.target as HTMLElement;
    const blockEl = target.closest<HTMLElement>("[data-studio-block]");
    if (!blockEl?.dataset.studioBlock) return;

    e.preventDefault();
    const id = blockEl.dataset.studioBlock;
    setSelectedBlockId(id);

    const pageEl = blockEl.closest<HTMLElement>("[data-studio-page]");
    if (pageEl?.dataset.studioPage) setSelectedPageId(pageEl.dataset.studioPage);

    const existing = studio.blockStyles[id] || {};
    dragRef.current = {
      id,
      el: blockEl,
      startX: e.clientX,
      startY: e.clientY,
      origDx: existing.dx || 0,
      origDy: existing.dy || 0,
    };
    blockEl.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = drag.origDx + (e.clientX - drag.startX);
    const dy = drag.origDy + (e.clientY - drag.startY);
    drag.el.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = Math.round(drag.origDx + (e.clientX - drag.startX));
    const dy = Math.round(drag.origDy + (e.clientY - drag.startY));
    try {
      drag.el.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    const id = drag.id;
    dragRef.current = null;

    setStudio((prev) => ({
      ...prev,
      blockStyles: {
        ...prev.blockStyles,
        [id]: { ...(prev.blockStyles[id] || {}), dx, dy },
      },
    }));
  };

  const updateSelectedBlockStyle = (patch: Partial<BlockStyle>) => {
    if (!selectedBlockId) return;
    setStudio((prev) => ({
      ...prev,
      blockStyles: {
        ...prev.blockStyles,
        [selectedBlockId]: {
          ...(prev.blockStyles[selectedBlockId] || {}),
          ...patch,
        },
      },
    }));
  };

  const updateSelectedPageBg = (color: string) => {
    if (!selectedPageId) return;
    setStudio((prev) => ({
      ...prev,
      pageBg: { ...prev.pageBg, [selectedPageId]: color },
    }));
  };

  const replaceSelectedImage = (src: string) => {
    if (!selectedImageId) return;
    setStudio((prev) => ({
      ...prev,
      images: { ...prev.images, [selectedImageId]: src },
    }));
    setSelectedImageId(null);
  };

  const resetSelectedBlockPosition = () => {
    if (!selectedBlockId) return;
    updateSelectedBlockStyle({ dx: 0, dy: 0 });
  };

  const resetAllEdits = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  };

  return (
    <div
      className={`min-h-screen bg-[#D8CBB8] py-8 md:py-12 px-3 md:px-8 print:bg-white print:p-0 ${
        editMode ? "pb-32" : ""
      }`}
    >
      {/* Sticky Top Control Bar */}
      <div className="max-w-[1140px] mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 bg-[#F5F1E9] px-6 py-4 hairline-all no-print">
        <div className="flex items-center gap-4">
          <Link
            href="/issue/001"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#34483C] hover:text-[#292B28]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Дижитал уншигч</span>
          </Link>
          <span className="text-[#292B28]/25">|</span>
          <span className="text-xs text-[#292B28]/70">
            AURA Дугаар 001 · 46 хуудастай цаасан сэтгүүл
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Edit Mode Toggle */}
          <button
            type="button"
            onClick={() => {
              setEditMode((v) => !v);
              setSelectedBlockId(null);
              setSelectedImageId(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 text-[11px] tracking-[0.15em] uppercase border transition-colors cursor-pointer ${
              editMode
                ? "bg-[#B69B68] text-[#292B28] border-[#B69B68] font-semibold"
                : "bg-[#FFFFFF] text-[#34483C] border-[#34483C] hover:bg-[#34483C] hover:text-[#F5F1E9]"
            }`}
          >
            {editMode ? <Eye className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            <span>{editMode ? "Унших горим" : "Засварлах горим"}</span>
          </button>

          {/* Write vs Drag-Move Switch inside Edit Mode */}
          {editMode && (
            <div className="flex items-center border border-[#292B28]/25 bg-[#FFFFFF]">
              <button
                type="button"
                onClick={() => setInteractionTool("text")}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] tracking-[0.12em] uppercase cursor-pointer ${
                  interactionTool === "text"
                    ? "bg-[#34483C] text-[#F5F1E9]"
                    : "text-[#292B28]/75"
                }`}
              >
                <Type className="w-3.5 h-3.5" />
                <span>Бичих</span>
              </button>
              <button
                type="button"
                onClick={() => setInteractionTool("move")}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] tracking-[0.12em] uppercase cursor-pointer ${
                  interactionTool === "move"
                    ? "bg-[#34483C] text-[#F5F1E9]"
                    : "text-[#292B28]/75"
                }`}
              >
                <Move className="w-3.5 h-3.5" />
                <span>Чирж зөөх</span>
              </button>
            </div>
          )}

          <a
            href={pdfDownloadUrl("digital")}
            download="AURA-Issue-001-Digital.pdf"
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#292B28]/25 text-[11px] tracking-[0.15em] uppercase text-[#292B28] hover:border-[#34483C]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Digital PDF</span>
          </a>
          <a
            href={pdfDownloadUrl("print")}
            download="AURA-Issue-001-Print.pdf"
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#34483C] text-[11px] tracking-[0.15em] uppercase text-[#34483C] hover:bg-[#34483C] hover:text-[#F5F1E9] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Print PDF</span>
          </a>
          <button
            type="button"
            onClick={() => {
              if (editMode) setEditMode(false);
              setTimeout(() => window.print(), 80);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#34483C] text-[#F5F1E9] text-[11px] tracking-[0.15em] uppercase hover:bg-[#292B28] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Хэвлэх</span>
          </button>
        </div>
      </div>

      {/* 46-Page Art-Directed Magazine Canvas */}
      <div
        ref={containerRef}
        onClick={handleContainerClick}
        onBlur={handleContainerBlur}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className={`flex flex-col items-center gap-10 print:gap-0 print:block ${
          editMode
            ? interactionTool === "move"
              ? "studio-edit-mode studio-move-mode"
              : "studio-edit-mode"
            : ""
        }`}
      >
        <MagazineBooklet profile="digital" />
      </div>

      {/* Floating Editorial Studio Inspector */}
      {editMode && (
        <EditorialStudioToolbar
          selectedBlockId={selectedBlockId}
          selectedPageId={selectedPageId}
          selectedImageId={selectedImageId}
          currentBlockStyle={
            (selectedBlockId && studio.blockStyles[selectedBlockId]) || {}
          }
          currentPageBg={(selectedPageId && studio.pageBg[selectedPageId]) || ""}
          onUpdateBlockStyle={updateSelectedBlockStyle}
          onUpdatePageBg={updateSelectedPageBg}
          onReplaceImage={replaceSelectedImage}
          onResetBlockPosition={resetSelectedBlockPosition}
          onResetAll={resetAllEdits}
          onCloseImagePicker={() => setSelectedImageId(null)}
        />
      )}
    </div>
  );
}
