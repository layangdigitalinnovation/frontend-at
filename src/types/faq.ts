export interface FAQItem {
  pertanyaan: string;
  jawaban: string;
}

export interface FAQCategory {
  kategori: string;
  items: FAQItem[];
}
