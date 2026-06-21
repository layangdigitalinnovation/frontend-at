export interface Product {
  id: string;
  slug: string;
  sku: string;
  nama: string;
  kategoriSlug: string;
  material: string[];
  deskripsiSingkat: string;
  deskripsiLengkap: string;
  spesifikasi: {
    material: string;
    ukuranTersedia: string;
    suhuOperasi: string;
    tekananKerja: string;
    standarMutu: string;
  };
  aplikasi: string[];
  foto: string[];
  status: "tersedia" | "hubungi-kami";
  unggulan: boolean;
  produkTerkait: string[];
  createdAt: string;
}
