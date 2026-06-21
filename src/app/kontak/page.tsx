import { Metadata } from 'next';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata: Metadata = {
  title: 'Hubungi Kami | PT. Anugrah Teknik',
  description: 'Hubungi PT. Anugrah Teknik untuk kebutuhan produk karet industri Anda.',
};

export default function KontakPage() {
  return (
    <div className="bg-background-alt min-h-screen py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-bold font-heading text-primary mb-6">Hubungi Kami</h1>
          <p className="text-lg text-text-secondary">
            Tim kami siap membantu menjawab pertanyaan Anda, memberikan konsultasi, atau memproses pesanan Anda dengan cepat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Informasi Kontak */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
              <h3 className="text-xl font-bold font-heading text-primary mb-6">Informasi Kontak</h3>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">Alamat Kantor & Pabrik</h4>
                    <p className="text-sm text-text-secondary">Jln. Cipanas Kp. Sindang sari RT. 03 RW. 08 Kec. Tarogong kaler Ds. Langen sari</p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">Telepon & WhatsApp</h4>
                    <p className="text-sm text-text-secondary">+62 21 5555 6666 (Kantor)</p>
                    <p className="text-sm text-text-secondary">+62 812 3456 7890 (WA Sales)</p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">Email</h4>
                    <p className="text-sm text-accent">info@anugrah-teknik.co.id</p>
                    <p className="text-sm text-accent">sales@anugrah-teknik.co.id</p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">Jam Operasional</h4>
                    <table className="text-sm text-text-secondary w-full">
                      <tbody>
                        <tr>
                          <td className="py-1">Senin - Jumat</td>
                          <td className="py-1 text-right">08:00 - 17:00</td>
                        </tr>
                        <tr>
                          <td className="py-1">Sabtu</td>
                          <td className="py-1 text-right">08:00 - 14:00</td>
                        </tr>
                        <tr>
                          <td className="py-1">Minggu & Libur</td>
                          <td className="py-1 text-right text-gray-400">Tutup</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Form Kontak */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
              <h2 className="text-2xl font-bold font-heading text-primary mb-2">Kirim Pesan</h2>
              <p className="text-text-secondary mb-8">
                Isi form di bawah ini dan representatif kami akan segera menghubungi Anda.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-16 w-full h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-inner border border-gray-300">
          <iframe 
            src="https://maps.google.com/maps?q=Jln.%20Cipanas%20Kp.%20Sindang%20sari%20RT.%2003%20RW.%2008%20Kec.%20Tarogong%20kaler%20Ds.%20Langen%20sari&t=&z=15&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi Anugrah Teknik"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
