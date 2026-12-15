import { glosarium } from '@/data/modul';

export interface MatchingPair {
  id: string;
  term: string;
  definition: string;
}

export type MediaOptionKey = 'A' | 'B' | 'C' | 'D';

export interface MediaQuestion {
  id: string;
  prompt: string;
  options: Array<{ key: MediaOptionKey; text: string }>;
  answer: MediaOptionKey;
  explanation: string;
}

export interface WheelSegment {
  id: string;
  label: string;
  shortLabel: string;
  question: MediaQuestion;
}

export interface DetectiveCase {
  id: string;
  kasus: string;
  answer: 'asosiatif' | 'disosiatif';
  explanation: string;
}

/**
 * Konten game bersumber dari modul: pasangan istilah dan definisi diambil
 * langsung dari Glosarium Lampiran E.
 */
export const matchingPairs: MatchingPair[] = glosarium.map((item) => ({
  id: item.id,
  term: item.istilah,
  definition: item.definisi,
}));

export const MATCHING_PAIR_COUNT = 6;

/** 8 aspek materi interaksi sosial untuk roda putar. */
export const wheelSegments: WheelSegment[] = [
  {
    id: 'lingkungan',
    label: 'Lingkungan Sekitar',
    shortLabel: 'Lingkungan',
    question: {
      id: 'wheel-lingkungan',
      prompt:
        'Lingkungan yang tercipta secara alami oleh Tuhan tanpa campur tangan manusia disebut...',
      options: [
        { key: 'A', text: 'Lingkungan alam' },
        { key: 'B', text: 'Lingkungan buatan' },
        { key: 'C', text: 'Interaksi sosial' },
        { key: 'D', text: 'Norma masyarakat' },
      ],
      answer: 'A',
      explanation:
        'Lingkungan alam tercipta alami oleh Tuhan, sedangkan lingkungan buatan dibuat manusia untuk memenuhi kebutuhan hidupnya.',
    },
  },
  {
    id: 'kontak-sosial',
    label: 'Kontak Sosial',
    shortLabel: 'Kontak',
    question: {
      id: 'wheel-kontak-sosial',
      prompt:
        'Hubungan antara satu pihak dengan pihak lain, secara langsung maupun tidak langsung, disebut...',
      options: [
        { key: 'A', text: 'Komunikasi' },
        { key: 'B', text: 'Kontak sosial' },
        { key: 'C', text: 'Musyawarah' },
        { key: 'D', text: 'Gotong royong' },
      ],
      answer: 'B',
      explanation:
        'Kontak sosial adalah hubungan antarpihak, bisa tatap muka atau melalui telepon, surat, dan media sosial.',
    },
  },
  {
    id: 'komunikasi',
    label: 'Komunikasi',
    shortLabel: 'Komunikasi',
    question: {
      id: 'wheel-komunikasi',
      prompt:
        'Proses penyampaian pesan, gagasan, atau perasaan sehingga terjadi pemahaman bersama disebut...',
      options: [
        { key: 'A', text: 'Kontak sosial' },
        { key: 'B', text: 'Komunikasi' },
        { key: 'C', text: 'Norma' },
        { key: 'D', text: 'Disosiatif' },
      ],
      answer: 'B',
      explanation: 'Komunikasi membuat pesan dari satu pihak dipahami oleh pihak lain.',
    },
  },
  {
    id: 'asosiatif',
    label: 'Interaksi Asosiatif',
    shortLabel: 'Asosiatif',
    question: {
      id: 'wheel-asosiatif',
      prompt: 'Kerja bakti membersihkan lingkungan merupakan contoh interaksi...',
      options: [
        { key: 'A', text: 'Asosiatif' },
        { key: 'B', text: 'Disosiatif' },
        { key: 'C', text: 'Individual' },
        { key: 'D', text: 'Tanpa kontak' },
      ],
      answer: 'A',
      explanation:
        'Asosiatif mengarah pada persatuan, seperti kerja sama, gotong royong, dan musyawarah.',
    },
  },
  {
    id: 'disosiatif',
    label: 'Interaksi Disosiatif',
    shortLabel: 'Disosiatif',
    question: {
      id: 'wheel-disosiatif',
      prompt: 'Pertengkaran antarwarga karena sampah termasuk interaksi...',
      options: [
        { key: 'A', text: 'Asosiatif' },
        { key: 'B', text: 'Disosiatif' },
        { key: 'C', text: 'Musyawarah' },
        { key: 'D', text: 'Gotong royong' },
      ],
      answer: 'B',
      explanation:
        'Disosiatif mengarah pada perpecahan, seperti pertentangan, persaingan tidak sehat, dan permusuhan.',
    },
  },
  {
    id: 'gotong-royong',
    label: 'Gotong Royong',
    shortLabel: 'Gotong royong',
    question: {
      id: 'wheel-gotong-royong',
      prompt:
        'Bekerja bersama-sama untuk kepentingan bersama tanpa mengharapkan imbalan disebut...',
      options: [
        { key: 'A', text: 'Gotong royong' },
        { key: 'B', text: 'Persaingan' },
        { key: 'C', text: 'Kontak sosial' },
        { key: 'D', text: 'Norma hukum' },
      ],
      answer: 'A',
      explanation:
        'Gotong royong adalah tradisi kerja sama untuk kepentingan bersama, seperti membangun fasilitas umum.',
    },
  },
  {
    id: 'musyawarah',
    label: 'Musyawarah',
    shortLabel: 'Musyawarah',
    question: {
      id: 'wheel-musyawarah',
      prompt: 'Kegiatan musyawarah warga RT bertujuan untuk...',
      options: [
        { key: 'A', text: 'Mencapai keputusan bersama' },
        { key: 'B', text: 'Mencari pemenang perselisihan' },
        { key: 'C', text: 'Memilih warga yang paling kaya' },
        { key: 'D', text: 'Menghabiskan waktu luang' },
      ],
      answer: 'A',
      explanation:
        'Musyawarah adalah pembahasan bersama untuk mencapai kesepakatan dan mufakat.',
    },
  },
  {
    id: 'norma',
    label: 'Norma Masyarakat',
    shortLabel: 'Norma',
    question: {
      id: 'wheel-norma',
      prompt: 'Aturan yang bersumber dari pergaulan masyarakat disebut norma...',
      options: [
        { key: 'A', text: 'Agama' },
        { key: 'B', text: 'Kesopanan' },
        { key: 'C', text: 'Hukum' },
        { key: 'D', text: 'Kesusilaan' },
      ],
      answer: 'B',
      explanation:
        'Norma kesopanan berasal dari pergaulan dan kebiasaan masyarakat, seperti menyapa tetangga dengan santun.',
    },
  },
];

/** Kasus untuk Detektif Interaksi, diambil dari contoh interaksi pada modul. */
export const detectiveCases: DetectiveCase[] = [
  {
    id: 'detective-1',
    kasus: 'Warga RT 03 bersama-sama membersihkan parit menjelang musim hujan.',
    answer: 'asosiatif',
    explanation:
      'Bekerja bersama membersihkan lingkungan adalah kerja sama yang mempersatukan warga.',
  },
  {
    id: 'detective-2',
    kasus: 'Dua kelompok pemuda saling melempar sampah karena salah paham.',
    answer: 'disosiatif',
    explanation: 'Tindakan ini menimbulkan pertentangan dan permusuhan antarkelompok.',
  },
  {
    id: 'detective-3',
    kasus: 'Ibu-ibu mengadakan musyawarah untuk menentukan acara 17 Agustus.',
    answer: 'asosiatif',
    explanation: 'Musyawarah mufakat mengarah pada persatuan dan kesepakatan bersama.',
  },
  {
    id: 'detective-4',
    kasus: 'Siswa kelas IV berebut bangku sampai bertengkar dan berteriak.',
    answer: 'disosiatif',
    explanation: 'Pertengkaran adalah bentuk pertentangan yang memecah hubungan.',
  },
  {
    id: 'detective-5',
    kasus: 'Menjenguk tetangga yang sedang sakit.',
    answer: 'asosiatif',
    explanation: 'Tolong-menolong dan kepedulian mempererat hubungan antarwarga.',
  },
  {
    id: 'detective-6',
    kasus: 'Saling mengejek antarkelompok bermain.',
    answer: 'disosiatif',
    explanation: 'Saling mengejek membentuk permusuhan dan perpecahan.',
  },
  {
    id: 'detective-7',
    kasus: 'Rapat RT menentukan jadwal ronda malam.',
    answer: 'asosiatif',
    explanation: 'Rapat dan kesepakatan bersama menguatkan kerja sama warga.',
  },
  {
    id: 'detective-8',
    kasus: 'Mengabaikan aturan di lingkungan RT.',
    answer: 'disosiatif',
    explanation: 'Mengabaikan aturan mengganggu ketertiban dan dapat memicu konflik.',
  },
];

export const QUIZ_QUESTION_COUNT = 8;
export const quizPool: MediaQuestion[] = wheelSegments.map((segment) => segment.question);
