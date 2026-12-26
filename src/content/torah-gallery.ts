/**
 * Client photos — ספרי תורה ותיקים מעבודות הרב יגאל עמרני (25.12.2026).
 * Shown as 3:4 cards; `focus` = object-position for taller-than-3:4 shots.
 */
export type TorahPhoto = {
  id: string;
  src: string;
  altHe: string;
  altEn: string;
  captionHe: string;
  captionEn: string;
  focus?: string;
  /** contain = show the whole photo (collage); default cover */
  fit?: "cover" | "contain";
};

export const TORAH_GALLERY: TorahPhoto[] = [
  {
    id: "rachel-imenu",
    src: "/images/torah/tik-rachel-imenu.jpg",
    altHe: "ספר תורה בתיק כסף וזהב עם תבליט קבר רחל והכיתוב רחל אמנו",
    altEn: "Sefer Torah in a silver-and-gold tik with a relief of Rachel’s Tomb, inscribed “Rachel Imenu”",
    captionHe: "תיק כסף וזהב · רחל אמנו",
    captionEn: "Silver and gold tik · Rachel Imenu",
  },
  {
    id: "jerusalem",
    src: "/images/torah/tik-jerusalem-silver-gold.jpg",
    altHe: "ספר תורה בתיק כסף וזהב עם תבליט הכותל וירושלים",
    altEn: "Sefer Torah in a silver-and-gold tik with a relief of the Western Wall and Jerusalem",
    captionHe: "תיק כסף וזהב · ירושלים",
    captionEn: "Silver and gold tik · Jerusalem",
  },
  {
    id: "rose-gold",
    src: "/images/torah/tik-rose-gold.jpg",
    altHe: "ספר תורה בתיק בגוון זהב אדום מעוטר",
    altEn: "Sefer Torah in an ornate rose-gold tik",
    captionHe: "תיק בגוון זהב אדום",
    captionEn: "Rose-gold tik",
    focus: "50% 45%",
  },
  {
    id: "sofer-open-tik",
    src: "/images/torah/sofer-open-tik.jpg",
    altHe: "הרב יגאל עמרני ליד ספר תורה פתוח בתיקו",
    altEn: "Rabbi Yigal Amarani beside a Sefer Torah open in its tik",
    captionHe: "ספר תורה פתוח בתיקו",
    captionEn: "A Sefer Torah open in its tik",
    focus: "35% 42%",
  },
  {
    id: "sofer-holding-tik",
    src: "/images/torah/sofer-holding-tik.jpg",
    altHe: "הרב יגאל עמרני אוחז ספר תורה בתיק מעוטר",
    altEn: "Rabbi Yigal Amarani holding a Sefer Torah in an ornate tik",
    captionHe: "לקראת מסירת הספר",
    captionEn: "Ready for delivery",
    focus: "50% 38%",
  },
  {
    id: "hachnasat-netanya",
    src: "/images/torah/hachnasat-netanya.jpg",
    altHe: "הכנסת ספר תורה של הרב רפאל רובין בנתניה, מעבודות הרב יגאל עמרני",
    altEn: "Hachnasat Sefer Torah of Rabbi Rafael Rubin in Netanya, by Rabbi Yigal Amarani",
    captionHe: "הכנסת ספר תורה · נתניה",
    captionEn: "Hachnasat Sefer Torah · Netanya",
    fit: "contain",
  },
];
