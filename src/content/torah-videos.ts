/**
 * Short clips — הרב יגאל עמרני בעבודה על ספר תורה (Cloudinary, portrait 9:16).
 */
export type TorahVideo = {
  id: string;
  src: string;
  duration: string;
  titleHe: string;
  titleEn: string;
};

const CL = "https://res.cloudinary.com/ab7zmaca/video/upload";

export const TORAH_VIDEOS: TorahVideo[] = [
  {
    id: "hachnasa",
    src: `${CL}/v1798312752/WhatsApp_Video_2026-12-26_at_20.14.16.mp4`,
    duration: "1:12",
    titleHe: "מהכנסת ספר התורה",
    titleEn: "From the hachnasat Sefer Torah",
  },
  {
    id: "tik-table",
    src: `${CL}/v1798188448/WhatsApp_Video_2026-12-25_at_10.14.18_1.mp4`,
    duration: "0:30",
    titleHe: "ספר התורה בתיק כסף וזהב",
    titleEn: "The Sefer Torah in a silver-and-gold tik",
  },
  {
    id: "in-tik",
    src: `${CL}/v1798188453/WhatsApp_Video_2026-12-25_at_10.14.19.mp4`,
    duration: "1:19",
    titleHe: "הספר בתוך התיק",
    titleEn: "The scroll inside its tik",
  },
  {
    id: "columns",
    src: `${CL}/v1798188448/WhatsApp_Video_2026-12-25_at_10.14.19_1.mp4`,
    duration: "0:13",
    titleHe: "הכתב מקרוב",
    titleEn: "The script up close",
  },
  {
    id: "stitching",
    src: `${CL}/v1798188452/WhatsApp_Video_2026-12-25_at_10.14.19_2.mp4`,
    duration: "0:29",
    titleHe: "תפירת היריעות",
    titleEn: "Stitching the sheets",
  },
  {
    id: "placing",
    src: `${CL}/v1798188455/WhatsApp_Video_2026-12-25_at_10.14.20_1.mp4`,
    duration: "0:31",
    titleHe: "הכנסת הספר לתיק",
    titleEn: "Placing the scroll in the tik",
  },
  {
    id: "sewing",
    src: `${CL}/v1798188452/WhatsApp_Video_2026-12-25_at_10.14.20.mp4`,
    duration: "0:34",
    titleHe: "תפירה בגידים",
    titleEn: "Sewing with sinew thread",
  },
  {
    id: "rolling",
    src: `${CL}/v1798188449/WhatsApp_Video_2026-12-25_at_10.14.18.mp4`,
    duration: "0:33",
    titleHe: "עבודה על היריעות",
    titleEn: "Working on the sheets",
  },
  {
    id: "preparing",
    src: `${CL}/v1798188451/WhatsApp_Video_2026-12-25_at_10.14.19_3.mp4`,
    duration: "0:30",
    titleHe: "הכנת הספר",
    titleEn: "Preparing the scroll",
  },
];
