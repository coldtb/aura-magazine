import { CategoryInfo, DailyQuote, IssueSectionSlug } from "@/types/magazine";

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "yoga",
    number: "01",
    titleMn: "Йог",
    titleEn: "Yoga",
    descriptionMn:
      "Бие махбодын уян хатан байдлаас давж, амьсгал ба ухамсрын нэгдэл рүү хөтлөх эртний дадал.",
    descriptionEn:
      "Beyond physical posture: uniting breath, movement, and embodied awareness.",
    image: "/images/studio-backbend-sunlight.jpg",
  },
  {
    slug: "meditation",
    number: "02",
    titleMn: "Бясалгал",
    titleEn: "Meditation",
    descriptionMn:
      "Нам гүмийн дунд анхаарлаа төвлөрүүлж, дотоод ажиглагчаа сэрээх сэтгэлийн дасгал.",
    descriptionEn:
      "Cultivating stillness, present-moment attention, and the quiet observer within.",
    image: "/images/meditation-sanctuary.jpg",
  },
  {
    slug: "subconscious-mind",
    number: "03",
    titleMn: "Далд ухамсар",
    titleEn: "Subconscious Mind",
    descriptionMn:
      "Бидний дадал зуршил, сэтгэл хөдлөл, шийдвэрийг чиглүүлдэг ухамсарлагдаагүй давхаргуудын судалгаа.",
    descriptionEn:
      "Exploring the automatic patterns, beliefs, and quiet architecture of thought.",
    image: "/images/misty-shore-stillness.jpg",
  },
  {
    slug: "energy-consciousness",
    number: "04",
    titleMn: "Энерги ба ухамсар",
    titleEn: "Energy & Consciousness",
    descriptionMn:
      "Дорно дахины амин эрчмийн уламжлал ба орчин үеийн ухамсрын судалгааны огтлолцол.",
    descriptionEn:
      "Bridging traditional vitality concepts with contemporary consciousness inquiry.",
    image: "/images/mountain-summit-meditation.jpg",
  },
  {
    slug: "breathwork",
    number: "05",
    titleMn: "Амьсгалын дасгал",
    titleEn: "Breathwork",
    descriptionMn:
      "Мэдрэлийн системийг тайвшруулж, бие оюуныг шууд холбодог амьсгалын ухамсарт техникүүд.",
    descriptionEn:
      "Conscious breathing as the immediate bridge between autonomic physiology and calm.",
    image: "/images/mindful-vase-portrait.jpg",
  },
  {
    slug: "spiritual-philosophy",
    number: "06",
    titleMn: "Оюун санааны гүн ухаан",
    titleEn: "Spiritual Philosophy",
    descriptionMn:
      "Оршихуйн утга учир, дотоод эрх чөлөө, Дорно ба Өрнийн гүн ухааны өв.",
    descriptionEn:
      "Timeless philosophical reflections on meaning, presence, and inner freedom.",
    image: "/images/zen-garden-stones.jpg",
  },
  {
    slug: "holistic-living",
    number: "07",
    titleMn: "Цогц амьдралын хэв маяг",
    titleEn: "Holistic Living",
    descriptionMn:
      "Нойр, байгаль, хооллолт, харилцааг зорилго ба тэнцвэртэйгээр уялдуулах урлаг.",
    descriptionEn:
      "Living with intention through rest, nature connection, and unhurried daily rituals.",
    image: "/images/terrace-morning-light.jpg",
  },
  {
    slug: "mind-neuroscience",
    number: "08",
    titleMn: "Оюун ухаан ба мэдрэлийн шинжлэх ухаан",
    titleEn: "Mind & Neuroscience",
    descriptionMn:
      "Нейропластик чанар, кортизолын зохицуулалт ба бясалгалын тархинд үзүүлэх бодит нөлөө.",
    descriptionEn:
      "Evidence-based neuroscience on neuroplasticity, stress regulation, and attention.",
    image: "/images/misty-forest-lake.jpg",
  },
];

export const ISSUE_001_SECTIONS: {
  slug: IssueSectionSlug;
  number: string;
  titleMn: string;
  titleEn: string;
  descriptionMn: string;
}[] = [
  {
    slug: "section-01-yoga",
    number: "БҮЛЭГ 01",
    titleMn: "ЙОГ",
    titleEn: "YOGA",
    descriptionMn: "Хөдөлгөөнөөс ухамсарт оршихуй руу чиглэх гүн ухаан ба дадал.",
  },
  {
    slug: "section-02-meditation",
    number: "БҮЛЭГ 02",
    titleMn: "БЯСАЛГАЛ",
    titleEn: "MEDITATION",
    descriptionMn: "Нам гүм байдал, мэдрэлийн шинжлэх ухаан ба амьсгалын гүүр.",
  },
  {
    slug: "section-03-subconscious",
    number: "БҮЛЭГ 03",
    titleMn: "ДАЛД УХАМСАР",
    titleEn: "THE SUBCONSCIOUS MIND",
    descriptionMn: "Бодлын бүтэц, далд дадал зуршил ба өөрийгөө танин мэдэхүй.",
  },
  {
    slug: "section-04-energy-consciousness",
    number: "БҮЛЭГ 04",
    titleMn: "ЭНЕРГИ БА УХАМСАР",
    titleEn: "ENERGY & CONSCIOUSNESS",
    descriptionMn: "Эртний бэлгэдэл, дотоод тэнцвэр ба ухамсрын судалгаа.",
  },
  {
    slug: "section-05-holistic-living",
    number: "БҮЛЭГ 05",
    titleMn: "ЦОГЦ АМЬДРАЛЫН ХЭВ МАЯГ",
    titleEn: "HOLISTIC LIVING",
    descriptionMn: "Ухамсарт зорилго ба өдөр тутмын энгийн гоо зүй.",
  },
];

export const DAILY_QUOTES: DailyQuote[] = [
  {
    id: "q1",
    textMn:
      "Нам гүм байдал гэдэг нь дуу чимээгүй хоосон орон зай биш; харин өөрийнхөө жинхэнэ дуу хоолойг сонсож чадах тунгалаг мандал юм.",
    textEn:
      "Stillness is not an empty void without sound; it is the clear surface upon which you can finally hear your own truth.",
    author: "AURA Редакц",
    context: "Дугаар 001 — Дотоод Ертөнц",
  },
  {
    id: "q2",
    textMn:
      "Амьсгал бол бие махбод болон оюун санааны хооронд тасралтгүй зорчдог хамгийн эртний, хамгийн үнэнч элч юм.",
    textEn:
      "Breath is the oldest and most faithful messenger traveling continuously between body and mind.",
    author: "О. Мөнх-Оргил",
    context: "Ухамсарт амьсгалын тэмдэглэлээс",
  },
  {
    id: "q3",
    textMn:
      "Өөрийгөө өөрчлөхийн эхлэл нь тэмцэл биш, харин яг одоо байгаагаа шүүмжлэлгүйгээр анзаарах зөөлөн ажиглалт юм.",
    textEn:
      "The beginning of transformation is not struggle, but the gentle, non-judgmental noticing of what is already here.",
    author: "Д. Энхжин",
    context: "Өглөөний эргэцүүлэл",
  },
];

export const EPISTEMIC_META: Record<
  "science" | "philosophy" | "spiritual" | "practice",
  { labelMn: string; labelEn: string; descriptionMn: string }
> = {
  science: {
    labelMn: "Шинжлэх ухааны нотолгоо",
    labelEn: "Scientific Evidence",
    descriptionMn:
      "Энэхүү нийтлэл нь хянан магадлагдсан судалгаа, физиологи болон мэдрэлийн шинжлэх ухааны баримтад тулгуурласан болно.",
  },
  philosophy: {
    labelMn: "Уламжлалт гүн ухаан",
    labelEn: "Traditional Philosophy",
    descriptionMn:
      "Дорно ба Өрнийн сонгодог гүн ухааны эх сурвалж, түүхэн уламжлалын хүрээнд тайлбарлав.",
  },
  spiritual: {
    labelMn: "Оюун санааны тайлбар",
    labelEn: "Spiritual Perspective",
    descriptionMn:
      "Бэлгэдэл, уламжлалт үзэл баримтлал болон оюун санааны субъектив ойлголтыг шинжлэх ухааны баримтаас ялган танилцуулж байна.",
  },
  practice: {
    labelMn: "Хувийн дадал ба туршлага",
    labelEn: "Mindful Practice",
    descriptionMn:
      "Өдөр тутмын анхаарал төвлөрөл, амрах дадалд зориулсан заавар бөгөөд эмчилгээний зориулалтгүй.",
  },
};
