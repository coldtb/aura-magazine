import { MagazineBooklet } from "@/components/MagazineBooklet";

export default function MagazinePdfPrintPage() {
  return (
    <div className="pdf-render-surface bg-white">
      <MagazineBooklet profile="print" />
    </div>
  );
}
