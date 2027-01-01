"use client";

import React from "react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Image as ImageIcon,
  ImagePlus,
  Italic,
  Move,
  Palette,
  RotateCcw,
  Trash2,
  Type,
  Upload,
  X,
} from "lucide-react";
import { assetUrl } from "@/lib/paths";

export interface BlockStyle {
  dx?: number;
  dy?: number;
  color?: string;
  fontFamily?: string;
  fontSize?: string;
  fontWeight?: string;
  fontStyle?: string;
  textAlign?: string;
}

export interface CustomImageItem {
  id: string;
  src: string;
  x: number;
  y: number;
  width: number;
  height?: number;
  layer?: "back" | "front";
}

export interface StudioState {
  texts: Record<string, string>;
  images: Record<string, string>;
  pageBg: Record<string, string>;
  blockStyles: Record<string, BlockStyle>;
  customImages: Record<string, CustomImageItem[]>;
}

export const EMPTY_STUDIO_STATE: StudioState = {
  texts: {},
  images: {},
  pageBg: {},
  blockStyles: {},
  customImages: {},
};

const AURA_PALETTE = [
  { name: "Warm Ivory", hex: "#F5F1E9" },
  { name: "Pure White", hex: "#FFFFFF" },
  { name: "Soft Sand", hex: "#DCCFBC" },
  { name: "Sage Green", hex: "#A3AA96" },
  { name: "Forest Green", hex: "#34483C" },
  { name: "Muted Gold", hex: "#B69B68" },
  { name: "Deep Charcoal", hex: "#292B28" },
];

const GALLERY_IMAGES = [
  "/images/mountain-dawn-hero.jpg",
  "/images/studio-backbend-sunlight.jpg",
  "/images/zen-garden-stones.jpg",
  "/images/alpine-yoga-deck.jpg",
  "/images/terrace-morning-light.jpg",
  "/images/meditation-sanctuary.jpg",
  "/images/misty-forest-lake.jpg",
  "/images/tea-ceremony-stillness.jpg",
  "/images/mindful-vase-portrait.jpg",
  "/images/misty-pine-morning.jpg",
  "/images/kyoto-zen-moss.jpg",
  "/images/bamboo-sunlight.jpg",
  "/images/mountain-summit-meditation.jpg",
  "/images/lotus-botanical.jpg",
  "/images/misty-shore-stillness.jpg",
  "/images/singing-bowl-resonance.jpg",
];

interface EditorialStudioToolbarProps {
  selectedBlockId: string | null;
  selectedPageId: string | null;
  imagePickerMode: "replace" | "add" | null;
  selectedCustomImg: CustomImageItem | null;
  pageHasExistingImage: boolean;
  currentBlockStyle: BlockStyle;
  currentPageBg: string;
  onUpdateBlockStyle: (patch: Partial<BlockStyle>) => void;
  onUpdatePageBg: (color: string) => void;
  onApplyPageBgToAll: (color: string) => void;
  onApplyFontToAll: (fontFamily: string) => void;
  onOpenAddImage: () => void;
  onOpenReplacePageImage: () => void;
  onPickImage: (src: string) => void;
  onResizeCustomImg: (width: number) => void;
  onToggleCustomImgLayer: () => void;
  onDeleteCustomImg: () => void;
  onResetBlockPosition: () => void;
  onResetAll: () => void;
  onCloseImagePicker: () => void;
}

export function EditorialStudioToolbar({
  selectedBlockId,
  selectedPageId,
  imagePickerMode,
  selectedCustomImg,
  pageHasExistingImage,
  currentBlockStyle,
  currentPageBg,
  onUpdateBlockStyle,
  onUpdatePageBg,
  onApplyPageBgToAll,
  onApplyFontToAll,
  onOpenAddImage,
  onOpenReplacePageImage,
  onPickImage,
  onResizeCustomImg,
  onToggleCustomImgLayer,
  onDeleteCustomImg,
  onResetBlockPosition,
  onResetAll,
  onCloseImagePicker,
}: EditorialStudioToolbarProps) {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onPickImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      {/* Floating Studio Inspector */}
      <aside className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[96vw] max-w-[1180px] bg-[#292B28] text-[#F5F1E9] shadow-2xl border border-[#B69B68]/40 px-4 py-3 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Status hint + Image Actions */}
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-[#DCCFBC]">
            <Move className="w-3.5 h-3.5 text-[#B69B68]" />
            <span>
              {selectedPageId ? `Хуудас #${selectedPageId}` : "Хуудас сонгоогүй"}
            </span>

            {/* Add Photo to Selected Page */}
            <button
              type="button"
              onClick={onOpenAddImage}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#34483C] text-[#F5F1E9] border border-[#B69B68]/60 hover:bg-[#B69B68] hover:text-[#292B28] transition-colors cursor-pointer"
              title="Сонгосон хуудас дээр шинэ зураг нэмэх"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>Зураг нэмэх</span>
            </button>

            {/* Replace Cover / Page Main Image */}
            {pageHasExistingImage && (
              <button
                type="button"
                onClick={onOpenReplacePageImage}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#F5F1E9]/30 text-[#F5F1E9] hover:border-[#B69B68] cursor-pointer"
                title="Энэ хуудасны үндсэн зургийг солих"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#B69B68]" />
                <span>Хуудасны зураг солих</span>
              </button>
            )}

            {/* Custom Image Size & Delete when selected */}
            {selectedCustomImg && (
              <div className="flex items-center gap-2 pl-2 border-l border-[#F5F1E9]/20">
                <span className="text-[10px] uppercase text-[#B69B68]">Өргөн:</span>
                <input
                  type="range"
                  min={40}
                  max={850}
                  value={selectedCustomImg.width}
                  onChange={(e) => onResizeCustomImg(Number(e.target.value))}
                  className="w-24 accent-[#B69B68] cursor-pointer"
                />
                <button
                  type="button"
                  onClick={onToggleCustomImgLayer}
                  className="px-2 py-0.5 text-[10px] border border-[#F5F1E9]/30 text-[#F5F1E9] hover:border-[#B69B68] cursor-pointer"
                  title="Зургийг бичвэрийн ард эсвэл урд байрлуулах"
                >
                  {selectedCustomImg.layer === "front" ? "Урд байна" : "Ард байна"}
                </button>
                <button
                  type="button"
                  onClick={onDeleteCustomImg}
                  className="p-1 text-red-300 hover:text-red-100 cursor-pointer"
                  title="Нэмсэн зургийг устгах"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Typography & Color Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1">
              <Type className="w-3.5 h-3.5 text-[#B69B68]" />
              <select
                aria-label="Үсгийн фонт"
                disabled={!selectedBlockId}
                value={currentBlockStyle.fontFamily || ""}
                onChange={(e) => onUpdateBlockStyle({ fontFamily: e.target.value })}
                className="bg-[#34483C] text-[#F5F1E9] text-xs px-2 py-1 border border-[#F5F1E9]/20 disabled:opacity-40"
              >
                <option value="">Үндсэн фонт</option>
                <option value="var(--font-cormorant), Georgia, serif">Noto Serif (Гоёмсог)</option>
                <option value="var(--font-jakarta), sans-serif">Noto Sans (Цэвэрхэн)</option>
                <option value="Georgia, serif">Georgia (Сонгодог)</option>
                <option value="monospace">Monospace</option>
              </select>
              {selectedBlockId && currentBlockStyle.fontFamily && (
                <button
                  type="button"
                  onClick={() => onApplyFontToAll(currentBlockStyle.fontFamily!)}
                  className="px-1.5 py-0.5 text-[10px] border border-[#B69B68]/60 text-[#DCCFBC] hover:bg-[#B69B68] hover:text-[#292B28] cursor-pointer"
                  title="Энэ фонтыг бүх 46 хуудсанд хэрэглэх"
                >
                  Бүх хуудсанд
                </button>
              )}
            </div>

            <select
              aria-label="Үсгийн хэмжээ"
              disabled={!selectedBlockId}
              value={currentBlockStyle.fontSize || ""}
              onChange={(e) => onUpdateBlockStyle({ fontSize: e.target.value })}
              className="bg-[#34483C] text-[#F5F1E9] text-xs px-2 py-1 border border-[#F5F1E9]/20 disabled:opacity-40"
            >
              <option value="">Хэмжээ</option>
              <option value="11px">Жижиг (11px)</option>
              <option value="13px">Энгийн (13px)</option>
              <option value="16px">Дунд (16px)</option>
              <option value="22px">Том (22px)</option>
              <option value="32px">Гарчиг (32px)</option>
              <option value="44px">Маш том (44px)</option>
            </select>

            <div className="flex items-center border border-[#F5F1E9]/20">
              <button
                type="button"
                disabled={!selectedBlockId}
                onClick={() =>
                  onUpdateBlockStyle({
                    fontWeight: currentBlockStyle.fontWeight === "700" ? "400" : "700",
                  })
                }
                className={`p-1.5 cursor-pointer disabled:opacity-40 ${
                  currentBlockStyle.fontWeight === "700" ? "bg-[#B69B68] text-[#292B28]" : ""
                }`}
                title="Тод (Bold)"
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={!selectedBlockId}
                onClick={() =>
                  onUpdateBlockStyle({
                    fontStyle: currentBlockStyle.fontStyle === "italic" ? "normal" : "italic",
                  })
                }
                className={`p-1.5 cursor-pointer disabled:opacity-40 ${
                  currentBlockStyle.fontStyle === "italic" ? "bg-[#B69B68] text-[#292B28]" : ""
                }`}
                title="Налуу (Italic)"
              >
                <Italic className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center border border-[#F5F1E9]/20">
              {[
                { val: "left", icon: AlignLeft },
                { val: "center", icon: AlignCenter },
                { val: "right", icon: AlignRight },
                { val: "justify", icon: AlignJustify },
              ].map(({ val, icon: Icon }) => (
                <button
                  key={val}
                  type="button"
                  disabled={!selectedBlockId}
                  onClick={() => onUpdateBlockStyle({ textAlign: val })}
                  className={`p-1.5 cursor-pointer disabled:opacity-40 ${
                    currentBlockStyle.textAlign === val ? "bg-[#B69B68] text-[#292B28]" : ""
                  }`}
                  title={`Зэрэгцүүлэх: ${val}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>

            <label
              className={`inline-flex items-center gap-1 text-xs px-2 py-1 border border-[#F5F1E9]/20 cursor-pointer ${
                !selectedBlockId ? "opacity-40 pointer-events-none" : ""
              }`}
              title="Бичвэрийн өнгө"
            >
              <span>Текст</span>
              <input
                type="color"
                value={currentBlockStyle.color || "#292B28"}
                onChange={(e) => onUpdateBlockStyle({ color: e.target.value })}
                className="w-5 h-5 bg-transparent border-0 cursor-pointer"
              />
            </label>

            <div className="flex items-center gap-1 border-l border-[#F5F1E9]/20 pl-2">
              <Palette className="w-3.5 h-3.5 text-[#B69B68]" />
              {AURA_PALETTE.slice(0, 5).map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  disabled={!selectedPageId}
                  onClick={() => onUpdatePageBg(sw.hex)}
                  title={sw.name}
                  className="w-4 h-4 rounded-full border border-[#F5F1E9]/40 cursor-pointer disabled:opacity-40"
                  style={{ backgroundColor: sw.hex }}
                />
              ))}
              <input
                type="color"
                aria-label="Хуудасны дурын өнгө"
                disabled={!selectedPageId}
                value={currentPageBg || "#F5F1E9"}
                onChange={(e) => onUpdatePageBg(e.target.value)}
                className="w-5 h-5 bg-transparent border-0 cursor-pointer disabled:opacity-40"
              />
              {currentPageBg && (
                <button
                  type="button"
                  onClick={() => onApplyPageBgToAll(currentPageBg)}
                  className="px-1.5 py-0.5 text-[10px] border border-[#B69B68]/60 text-[#DCCFBC] hover:bg-[#B69B68] hover:text-[#292B28] cursor-pointer"
                  title="Энэ өнгийг бүх 46 хуудсанд хэрэглэх"
                >
                  Бүгдэд
                </button>
              )}
            </div>

            {selectedBlockId && (
              <button
                type="button"
                onClick={onResetBlockPosition}
                className="px-2 py-1 text-[11px] border border-[#F5F1E9]/25 hover:bg-[#F5F1E9]/10 cursor-pointer"
              >
                Байрлал сэргээх
              </button>
            )}
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] border border-red-400/50 text-red-200 hover:bg-red-500/20 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Сэргээх</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Image Picker Modal (Add or Replace) */}
      {imagePickerMode && (
        <div className="fixed inset-0 z-[60] bg-[#292B28]/70 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-[#F5F1E9] text-[#292B28] max-w-2xl w-full p-6 md:p-8 hairline-all shadow-2xl space-y-5 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#292B28]/15 pb-3">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#34483C]" />
                <h3 className="font-editorial text-2xl">
                  {imagePickerMode === "add"
                    ? `Хуудас #${selectedPageId || "1"} дээр зураг нэмэх`
                    : "Зураг солих"}
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseImagePicker}
                className="p-1.5 hover:bg-[#DCCFBC]/50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="flex items-center justify-center gap-3 p-4 border border-dashed border-[#34483C]/50 bg-[#FFFFFF]/70 hover:bg-[#FFFFFF] cursor-pointer text-sm text-[#34483C]">
              <Upload className="w-4 h-4" />
              <span>Компьютероос шинэ зураг оруулах (JPG / PNG / WebP)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <div className="space-y-2">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#292B28]/60">
                Эсвэл AURA зургийн сангаас сонгох
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {GALLERY_IMAGES.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => onPickImage(assetUrl(img))}
                    className="aspect-[4/3] overflow-hidden border border-[#292B28]/15 hover:border-[#34483C] hover:scale-[1.02] transition-all cursor-pointer"
                  >
                    <img
                      src={assetUrl(img)}
                      alt={img}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
