"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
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
  CustomImageItem,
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
  const [pageElements, setPageElements] = useState<Record<string, HTMLElement>>({});

  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [selectedPageId, setSelectedPageId] = useState<string | null>("1");
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [selectedCustomImgId, setSelectedCustomImgId] = useState<string | null>(null);
  const [imagePickerMode, setImagePickerMode] = useState<"replace" | "add" | null>(null);

  const dragRef = useRef<{
    kind: "block" | "customImg" | "resizeSe" | "resizeE" | "resizeS";
    id: string;
    pageId?: string;
    el: HTMLElement;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW?: number;
    origH?: number;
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
          customImages: parsed.customImages || {},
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
      // Quota exceeded
    }
  }, [studio, hydrated]);

  // Assign deterministic IDs and apply persisted overrides to MagazineBooklet DOM
  const syncDomWithStudio = useCallback(() => {
    const root = containerRef.current;
    if (!root) return;

    const pages = Array.from(root.querySelectorAll<HTMLElement>(".mag-page"));
    const elMap: Record<string, HTMLElement> = {};

    pages.forEach((pageEl, pIdx) => {
      const pageId = String(pIdx + 1);
      pageEl.dataset.studioPage = pageId;
      if (getComputedStyle(pageEl).position === "static") {
        pageEl.style.position = "relative";
      }
      elMap[pageId] = pageEl;

      if (studio.pageBg[pageId]) {
        pageEl.style.setProperty("background-color", studio.pageBg[pageId], "important");
      }

      // Ensure all direct page content (including RunningHeader, RunningFooter & Cover wrappers) sits above z-5 background photos
      Array.from(pageEl.children).forEach((child) => {
        const cEl = child as HTMLElement;
        if (
          cEl.dataset.customImgId ||
          cEl.dataset.customOverlayId ||
          cEl.dataset.customImgLayer ||
          cEl.tagName === "IMG"
        ) {
          return;
        }
        if (getComputedStyle(cEl).position === "static") {
          cEl.style.position = "relative";
        }
        if (!cEl.style.zIndex || Number(cEl.style.zIndex) < 15) {
          cEl.style.zIndex = "15";
        }
      });

      const blocks = Array.from(
        pageEl.querySelectorAll<HTMLElement>("h1, h2, h3, p, blockquote, li, span")
      ).filter((el) => {
        if (el.closest("[data-custom-img-layer]") || el.closest("[data-custom-overlay-id]")) {
          return false;
        }
        // Skip blockquote wrapper if it already contains a <p> so there is no double selection
        if (el.tagName === "BLOCKQUOTE" && el.querySelector("p")) return false;
        // Only include <span> if it's a direct text leaf inside RunningHeader/RunningFooter or standalone label (not inside p/h/li)
        if (el.tagName === "SPAN" && el.closest("h1, h2, h3, p, li")) return false;
        return (el.textContent || "").trim().length > 0;
      });
      blocks.forEach((el, bIdx) => {
        const blockId = `p${pageId}-b${bIdx}`;
        el.dataset.studioBlock = blockId;
        if (getComputedStyle(el).position === "static") {
          el.style.position = "relative";
        }
        el.style.zIndex = "20";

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

        if (editMode && interactionTool === "text") {
          el.contentEditable = "true";
          el.spellcheck = false;
        } else {
          el.removeAttribute("contenteditable");
        }
      });

      const imgs = Array.from(pageEl.querySelectorAll<HTMLImageElement>("img"));
      imgs.forEach((imgEl, iIdx) => {
        if (imgEl.closest("[data-custom-img-layer]")) return;
        const imgId = `p${pageId}-img${iIdx}`;
        imgEl.dataset.studioImg = imgId;
        if (studio.images[imgId]) {
          imgEl.src = studio.images[imgId];
        }
      });
    });

    setPageElements(elMap);
  }, [studio, editMode, interactionTool]);

  useEffect(() => {
    if (!hydrated) return;
    syncDomWithStudio();
  }, [hydrated, syncDomWithStudio]);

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

    const customImgWrap = target.closest<HTMLElement>("[data-custom-img-id]");
    if (customImgWrap?.dataset.customImgId) {
      e.stopPropagation();
      setSelectedCustomImgId(customImgWrap.dataset.customImgId);
      setSelectedBlockId(null);
      return;
    }

    const imgEl = target.closest<HTMLImageElement>("[data-studio-img]");
    if (imgEl?.dataset.studioImg) {
      e.preventDefault();
      e.stopPropagation();
      setSelectedImageId(imgEl.dataset.studioImg);
      setImagePickerMode("replace");
      setSelectedCustomImgId(null);
      return;
    }

    const blockEl = target.closest<HTMLElement>("[data-studio-block]");
    if (blockEl?.dataset.studioBlock) {
      setSelectedBlockId(blockEl.dataset.studioBlock);
      setSelectedCustomImgId(null);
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

  const startWindowDrag = (
    kind: "block" | "customImg" | "resizeSe" | "resizeE" | "resizeS",
    id: string,
    el: HTMLElement,
    startX: number,
    startY: number,
    origX: number,
    origY: number,
    origW?: number,
    origH?: number,
    pageId?: string
  ) => {
    dragRef.current = { kind, id, pageId, el, startX, startY, origX, origY, origW, origH };

    const onMove = (ev: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const dx = ev.clientX - drag.startX;
      const dy = ev.clientY - drag.startY;
      const overlayEl = drag.el.parentElement?.querySelector<HTMLElement>(
        `[data-custom-overlay-id="${drag.id}"]`
      );

      if (drag.kind === "resizeSe") {
        const nextW = Math.max(40, Math.min(900, Math.round((drag.origW || 260) + dx)));
        drag.el.style.width = `${nextW}px`;
        if (overlayEl) overlayEl.style.width = `${nextW}px`;
        const imgEl = drag.el.querySelector("img");
        if (imgEl && drag.origH && drag.origW) {
          const nextH = Math.max(40, Math.min(1150, Math.round(nextW * (drag.origH / drag.origW))));
          imgEl.style.height = `${nextH}px`;
          if (overlayEl) overlayEl.style.height = `${nextH}px`;
        }
        return;
      }
      if (drag.kind === "resizeE") {
        const nextW = Math.max(40, Math.min(900, Math.round((drag.origW || 260) + dx)));
        drag.el.style.width = `${nextW}px`;
        if (overlayEl) overlayEl.style.width = `${nextW}px`;
        return;
      }
      if (drag.kind === "resizeS") {
        const nextH = Math.max(40, Math.min(1150, Math.round((drag.origH || 200) + dy)));
        const imgEl = drag.el.querySelector("img");
        if (imgEl) imgEl.style.height = `${nextH}px`;
        if (overlayEl) overlayEl.style.height = `${nextH}px`;
        return;
      }

      const nx = drag.origX + dx;
      const ny = drag.origY + dy;
      if (drag.kind === "customImg") {
        drag.el.style.left = `${nx}px`;
        drag.el.style.top = `${ny}px`;
        if (overlayEl) {
          overlayEl.style.left = `${nx}px`;
          overlayEl.style.top = `${ny}px`;
        }
      } else {
        drag.el.style.transform = `translate(${nx}px, ${ny}px)`;
      }
    };

    const onUp = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      const drag = dragRef.current;
      if (!drag) return;
      const dx = ev.clientX - drag.startX;
      const dy = ev.clientY - drag.startY;

      if (
        (drag.kind === "resizeSe" || drag.kind === "resizeE" || drag.kind === "resizeS") &&
        drag.pageId
      ) {
        const pId = drag.pageId;
        const cId = drag.id;
        const nextW =
          drag.kind === "resizeS"
            ? drag.origW || 260
            : Math.max(40, Math.min(900, Math.round((drag.origW || 260) + dx)));
        let nextH: number | undefined;
        if (drag.kind === "resizeS") {
          nextH = Math.max(40, Math.min(1150, Math.round((drag.origH || 200) + dy)));
        } else if (drag.kind === "resizeSe" && drag.origH && drag.origW) {
          nextH = Math.max(40, Math.min(1150, Math.round(nextW * (drag.origH / drag.origW))));
        }

        setStudio((prev) => ({
          ...prev,
          customImages: {
            ...prev.customImages,
            [pId]: (prev.customImages[pId] || []).map((c) =>
              c.id === cId
                ? { ...c, width: nextW, ...(nextH !== undefined ? { height: nextH } : {}) }
                : c
            ),
          },
        }));
        dragRef.current = null;
        return;
      }

      const nx = Math.round(drag.origX + dx);
      const ny = Math.round(drag.origY + dy);
      if (drag.kind === "customImg" && drag.pageId) {
        const pId = drag.pageId;
        const cId = drag.id;
        setStudio((prev) => ({
          ...prev,
          customImages: {
            ...prev.customImages,
            [pId]: (prev.customImages[pId] || []).map((c) =>
              c.id === cId ? { ...c, x: nx, y: ny } : c
            ),
          },
        }));
      } else {
        const bId = drag.id;
        setStudio((prev) => ({
          ...prev,
          blockStyles: {
            ...prev.blockStyles,
            [bId]: { ...(prev.blockStyles[bId] || {}), dx: nx, dy: ny },
          },
        }));
      }
      dragRef.current = null;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!editMode) return;
    const target = e.target as HTMLElement;

    const resizeHandle = target.closest<HTMLElement>("[data-resize-kind]");
    if (
      resizeHandle?.dataset.resizeKind &&
      resizeHandle.dataset.customImgId &&
      resizeHandle.dataset.customPageId
    ) {
      e.preventDefault();
      e.stopPropagation();
      const kind = resizeHandle.dataset.resizeKind as "resizeSe" | "resizeE" | "resizeS";
      const id = resizeHandle.dataset.customImgId;
      const pageId = resizeHandle.dataset.customPageId;
      const wrap = resizeHandle.closest<HTMLElement>("[data-custom-img-id]");
      const item = (studio.customImages[pageId] || []).find((c) => c.id === id);
      if (!wrap || !item) return;

      setSelectedCustomImgId(id);
      setSelectedPageId(pageId);
      startWindowDrag(
        kind,
        id,
        wrap,
        e.clientX,
        e.clientY,
        item.x,
        item.y,
        item.width,
        item.height || wrap.getBoundingClientRect().height,
        pageId
      );
      return;
    }

    const customWrap = target.closest<HTMLElement>("[data-custom-img-id]");
    if (customWrap?.dataset.customImgId && customWrap.dataset.customPageId) {
      e.preventDefault();
      e.stopPropagation();
      const id = customWrap.dataset.customImgId;
      const pageId = customWrap.dataset.customPageId;
      setSelectedCustomImgId(id);
      setSelectedPageId(pageId);
      const item = (studio.customImages[pageId] || []).find((c) => c.id === id);
      if (!item) return;

      startWindowDrag("customImg", id, customWrap, e.clientX, e.clientY, item.x, item.y, undefined, undefined, pageId);
      return;
    }

    if (interactionTool !== "move") return;
    const blockEl = target.closest<HTMLElement>("[data-studio-block]");
    if (!blockEl?.dataset.studioBlock) return;

    e.preventDefault();
    const id = blockEl.dataset.studioBlock;
    setSelectedBlockId(id);

    const pageEl = blockEl.closest<HTMLElement>("[data-studio-page]");
    if (pageEl?.dataset.studioPage) setSelectedPageId(pageEl.dataset.studioPage);

    const existing = studio.blockStyles[id] || {};
    startWindowDrag("block", id, blockEl, e.clientX, e.clientY, existing.dx || 0, existing.dy || 0);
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

  const applyPageBgToAll = (color: string) => {
    const nextBg: Record<string, string> = {};
    Object.keys(pageElements).forEach((pId) => {
      nextBg[pId] = color;
    });
    setStudio((prev) => ({
      ...prev,
      pageBg: { ...prev.pageBg, ...nextBg },
    }));
  };

  const applyFontToAll = (fontFamily: string) => {
    const root = containerRef.current;
    if (!root) return;
    const nextStyles: Record<string, BlockStyle> = { ...studio.blockStyles };
    root.querySelectorAll<HTMLElement>("[data-studio-block]").forEach((el) => {
      const id = el.dataset.studioBlock;
      if (id) {
        nextStyles[id] = { ...(nextStyles[id] || {}), fontFamily };
      }
    });
    setStudio((prev) => ({
      ...prev,
      blockStyles: nextStyles,
    }));
  };

  const handleOpenReplacePageImage = () => {
    const targetPage = selectedPageId || "1";
    const pageEl = pageElements[targetPage];
    const firstImg = pageEl?.querySelector<HTMLImageElement>("img[data-studio-img]");
    if (firstImg?.dataset.studioImg) {
      setSelectedImageId(firstImg.dataset.studioImg);
      setImagePickerMode("replace");
    }
  };

  const handlePickImage = (src: string) => {
    if (imagePickerMode === "replace" && selectedImageId) {
      setStudio((prev) => ({
        ...prev,
        images: { ...prev.images, [selectedImageId]: src },
      }));
    } else if (imagePickerMode === "add") {
      const targetPage = selectedPageId || "1";
      const newItem: CustomImageItem = {
        id: `cimg-${Date.now()}`,
        src,
        x: 70,
        y: 120,
        width: 260,
        layer: "back",
      };
      setStudio((prev) => ({
        ...prev,
        customImages: {
          ...prev.customImages,
          [targetPage]: [...(prev.customImages[targetPage] || []), newItem],
        },
      }));
      setSelectedCustomImgId(newItem.id);
    }
    setImagePickerMode(null);
    setSelectedImageId(null);
  };

  const selectedCustomImg =
    selectedPageId && selectedCustomImgId
      ? (studio.customImages[selectedPageId] || []).find(
          (c) => c.id === selectedCustomImgId
        ) || null
      : null;

  const resizeSelectedCustomImg = (width: number) => {
    if (!selectedPageId || !selectedCustomImgId) return;
    setStudio((prev) => ({
      ...prev,
      customImages: {
        ...prev.customImages,
        [selectedPageId]: (prev.customImages[selectedPageId] || []).map((c) =>
          c.id === selectedCustomImgId ? { ...c, width } : c
        ),
      },
    }));
  };

  const toggleSelectedCustomImgLayer = () => {
    if (!selectedPageId || !selectedCustomImgId) return;
    setStudio((prev) => ({
      ...prev,
      customImages: {
        ...prev.customImages,
        [selectedPageId]: (prev.customImages[selectedPageId] || []).map((c) =>
          c.id === selectedCustomImgId
            ? { ...c, layer: c.layer === "front" ? "back" : "front" }
            : c
        ),
      },
    }));
  };

  const deleteSelectedCustomImg = () => {
    if (!selectedPageId || !selectedCustomImgId) return;
    setStudio((prev) => ({
      ...prev,
      customImages: {
        ...prev.customImages,
        [selectedPageId]: (prev.customImages[selectedPageId] || []).filter(
          (c) => c.id !== selectedCustomImgId
        ),
      },
    }));
    setSelectedCustomImgId(null);
  };

  const pageHasExistingImage = Boolean(
    selectedPageId &&
      pageElements[selectedPageId]?.querySelector("img[data-studio-img]")
  );

  const resetAllEdits = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  };

  return (
    <div
      className={`min-h-screen bg-[#D8CBB8] py-8 md:py-12 px-3 md:px-8 print:bg-white print:p-0 ${
        editMode ? "pb-36" : ""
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
          <button
            type="button"
            onClick={() => {
              setEditMode((v) => !v);
              setSelectedBlockId(null);
              setSelectedImageId(null);
              setImagePickerMode(null);
              setSelectedCustomImgId(null);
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

      {/* Render Custom Added Images via Portals onto any page */}
      {Object.entries(studio.customImages).map(([pageId, items]) => {
        const pageEl = pageElements[pageId];
        if (!pageEl || !items.length) return null;
        return createPortal(
          <div data-custom-img-layer="true" className="contents">
            {items.map((item) => {
              const isSelected = editMode && selectedCustomImgId === item.id;
              return (
                <React.Fragment key={item.id}>
                  {/* 1. Actual Image Layer (Behind text by default: z-5, or z-30 if front) */}
                  <div
                    data-custom-img-id={item.id}
                    data-custom-page-id={pageId}
                    onPointerDown={(e) => {
                      if (!editMode) return;
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedCustomImgId(item.id);
                      setSelectedPageId(pageId);
                      const wrap = e.currentTarget;
                      startWindowDrag(
                        "customImg",
                        item.id,
                        wrap,
                        e.clientX,
                        e.clientY,
                        item.x,
                        item.y,
                        undefined,
                        undefined,
                        pageId
                      );
                    }}
                    style={{
                      position: "absolute",
                      left: `${item.x}px`,
                      top: `${item.y}px`,
                      width: `${item.width}px`,
                      zIndex: item.layer === "front" ? 30 : 5,
                      touchAction: "none",
                      userSelect: "none",
                      cursor: editMode ? "grab" : "default",
                    }}
                  >
                    <img
                      src={item.src}
                      alt="Нэмсэн зураг"
                      draggable={false}
                      onLoad={(e) => {
                        const h = Math.round(e.currentTarget.getBoundingClientRect().height);
                        if (h > 10 && !item.height) {
                          const ov = pageEl.querySelector<HTMLElement>(
                            `[data-custom-overlay-id="${item.id}"]`
                          );
                          if (ov) ov.style.height = `${h}px`;
                        }
                      }}
                      style={{
                        height: item.height ? `${item.height}px` : "auto",
                      }}
                      className="w-full object-cover shadow-md pointer-events-none block"
                    />
                  </div>

                  {/* 2. Separate High-Z Handle Overlay (z-65) so handles are NEVER trapped behind text! */}
                  {editMode && (
                    <div
                      data-custom-overlay-id={item.id}
                      className="no-print"
                      style={{
                        position: "absolute",
                        left: `${item.x}px`,
                        top: `${item.y}px`,
                        width: `${item.width}px`,
                        height: item.height
                          ? `${item.height}px`
                          : `${Math.round(item.width * 0.67)}px`,
                        zIndex: 65,
                        pointerEvents: "none",
                        outline: isSelected
                          ? "2px solid #B69B68"
                          : "1px dashed rgba(182,155,104,0.65)",
                      }}
                    >
                      {/* Top-left Drag Pill inside frame so it never clips at page top */}
                      <div
                        onPointerDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedCustomImgId(item.id);
                          setSelectedPageId(pageId);
                          const imgWrap = pageEl.querySelector<HTMLElement>(
                            `[data-custom-img-id="${item.id}"]`
                          );
                          if (!imgWrap) return;
                          startWindowDrag(
                            "customImg",
                            item.id,
                            imgWrap,
                            e.clientX,
                            e.clientY,
                            item.x,
                            item.y,
                            undefined,
                            undefined,
                            pageId
                          );
                        }}
                        style={{ pointerEvents: "auto", touchAction: "none" }}
                        className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-[#292B28]/90 text-[#F5F1E9] text-[10px] tracking-wider uppercase cursor-grab shadow border border-[#B69B68]/70"
                      >
                        ⋮⋮ Зөөх
                      </div>

                      {/* Right Edge Width Handle */}
                      <div
                        onPointerDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedCustomImgId(item.id);
                          setSelectedPageId(pageId);
                          const imgWrap = pageEl.querySelector<HTMLElement>(
                            `[data-custom-img-id="${item.id}"]`
                          );
                          if (!imgWrap) return;
                          startWindowDrag(
                            "resizeE",
                            item.id,
                            imgWrap,
                            e.clientX,
                            e.clientY,
                            item.x,
                            item.y,
                            item.width,
                            item.height || imgWrap.getBoundingClientRect().height,
                            pageId
                          );
                        }}
                        title="Өргөнийг чирж өөрчлөх"
                        style={{ pointerEvents: "auto", touchAction: "none" }}
                        className="absolute top-1/2 -right-2 -translate-y-1/2 w-3.5 h-8 bg-[#B69B68] border border-[#292B28] cursor-ew-resize shadow"
                      />

                      {/* Bottom Edge Height Handle */}
                      <div
                        onPointerDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedCustomImgId(item.id);
                          setSelectedPageId(pageId);
                          const imgWrap = pageEl.querySelector<HTMLElement>(
                            `[data-custom-img-id="${item.id}"]`
                          );
                          if (!imgWrap) return;
                          startWindowDrag(
                            "resizeS",
                            item.id,
                            imgWrap,
                            e.clientX,
                            e.clientY,
                            item.x,
                            item.y,
                            item.width,
                            item.height || imgWrap.getBoundingClientRect().height,
                            pageId
                          );
                        }}
                        title="Өндрийг чирж өөрчлөх"
                        style={{ pointerEvents: "auto", touchAction: "none" }}
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-3.5 bg-[#B69B68] border border-[#292B28] cursor-ns-resize shadow"
                      />

                      {/* Bottom-Right Corner Handle */}
                      <div
                        onPointerDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedCustomImgId(item.id);
                          setSelectedPageId(pageId);
                          const imgWrap = pageEl.querySelector<HTMLElement>(
                            `[data-custom-img-id="${item.id}"]`
                          );
                          if (!imgWrap) return;
                          startWindowDrag(
                            "resizeSe",
                            item.id,
                            imgWrap,
                            e.clientX,
                            e.clientY,
                            item.x,
                            item.y,
                            item.width,
                            item.height || imgWrap.getBoundingClientRect().height,
                            pageId
                          );
                        }}
                        title="Булангаас чирж хэмжээ өөрчлөх"
                        style={{ pointerEvents: "auto", touchAction: "none" }}
                        className="absolute -bottom-2.5 -right-2.5 w-5 h-5 bg-[#34483C] border-2 border-[#F5F1E9] cursor-nwse-resize shadow"
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>,
          pageEl
        );
      })}

      {/* Floating Editorial Studio Inspector */}
      {editMode && (
        <EditorialStudioToolbar
          selectedBlockId={selectedBlockId}
          selectedPageId={selectedPageId}
          imagePickerMode={imagePickerMode}
          selectedCustomImg={selectedCustomImg}
          pageHasExistingImage={pageHasExistingImage}
          currentBlockStyle={
            (selectedBlockId && studio.blockStyles[selectedBlockId]) || {}
          }
          currentPageBg={(selectedPageId && studio.pageBg[selectedPageId]) || ""}
          onUpdateBlockStyle={updateSelectedBlockStyle}
          onUpdatePageBg={updateSelectedPageBg}
          onApplyPageBgToAll={applyPageBgToAll}
          onApplyFontToAll={applyFontToAll}
          onOpenAddImage={() => setImagePickerMode("add")}
          onOpenReplacePageImage={handleOpenReplacePageImage}
          onPickImage={handlePickImage}
          onResizeCustomImg={resizeSelectedCustomImg}
          onToggleCustomImgLayer={toggleSelectedCustomImgLayer}
          onDeleteCustomImg={deleteSelectedCustomImg}
          onResetBlockPosition={() => updateSelectedBlockStyle({ dx: 0, dy: 0 })}
          onResetAll={resetAllEdits}
          onCloseImagePicker={() => {
            setImagePickerMode(null);
            setSelectedImageId(null);
          }}
        />
      )}
    </div>
  );
}
