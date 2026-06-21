const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || "6281234567890"; // default fallback

export function buildWhatsAppLink(productNama: string, productSku: string): string {
  const message = `Halo Anugrah Teknik, saya ingin menanyakan produk *${productNama}* (Kode: ${productSku}). Mohon info lebih lanjut.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppLink(): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo Anugrah Teknik, saya ingin bertanya tentang produk Anda.')}`;
}
