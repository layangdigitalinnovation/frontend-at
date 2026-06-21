import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white text-primary flex items-center justify-center font-bold text-xl rounded-md">
                AT
              </div>
              <span className="font-heading font-bold text-xl tracking-tight">
                Anugrah Teknik
              </span>
            </Link>
            <p className="text-gray-300 leading-relaxed">
              Penyedia solusi produk karet industri berkualitas tinggi dengan layanan custom manufaktur untuk berbagai kebutuhan industri di Indonesia.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-medium flex items-center justify-center hover:bg-accent transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-medium flex items-center justify-center hover:bg-accent transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-medium flex items-center justify-center hover:bg-accent transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 border-b border-primary-medium pb-2 inline-block">Peta Situs</h3>
            <ul className="space-y-3">
              <li><Link href="/tentang-kami" className="text-gray-300 hover:text-white hover:underline transition-colors">Tentang Kami</Link></li>
              <li><Link href="/produk" className="text-gray-300 hover:text-white hover:underline transition-colors">Katalog Produk</Link></li>
              <li><Link href="/artikel" className="text-gray-300 hover:text-white hover:underline transition-colors">Artikel & Berita</Link></li>
              <li><Link href="/faq" className="text-gray-300 hover:text-white hover:underline transition-colors">FAQ</Link></li>
              <li><Link href="/kontak" className="text-gray-300 hover:text-white hover:underline transition-colors">Hubungi Kami</Link></li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 border-b border-primary-medium pb-2 inline-block">Kategori Produk</h3>
            <ul className="space-y-3">
              <li><Link href="/produk/seal-gasket" className="text-gray-300 hover:text-white hover:underline transition-colors">Seal & Gasket</Link></li>
              <li><Link href="/produk/o-ring-washer" className="text-gray-300 hover:text-white hover:underline transition-colors">O-Ring & Washer</Link></li>
              <li><Link href="/produk/selang-karet" className="text-gray-300 hover:text-white hover:underline transition-colors">Selang Karet</Link></li>
              <li><Link href="/produk/bantalan-karet" className="text-gray-300 hover:text-white hover:underline transition-colors">Bantalan Karet</Link></li>
              <li><Link href="/produk/karet-lembaran" className="text-gray-300 hover:text-white hover:underline transition-colors">Karet Lembaran</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 border-b border-primary-medium pb-2 inline-block">Kontak Kami</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>Jln. Cipanas Kp. Sindang sari RT. 03 RW. 08 Kec. Tarogong kaler Ds. Langen sari</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+62 21 5555 6666</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>info@anugrah-teknik.co.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-medium pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {currentYear} PT. Anugrah Teknik. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/kebijakan-privasi" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
            <Link href="/syarat-ketentuan" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
