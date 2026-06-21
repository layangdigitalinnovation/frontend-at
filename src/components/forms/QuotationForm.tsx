'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { buildWhatsAppLink } from '@/lib/whatsapp';

interface QuotationFormProps {
  productName: string;
  productSku: string;
}

export function QuotationForm({ productName, productSku }: QuotationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    quantity: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call since we are not using a backend or Netlify Forms yet
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Optionally redirect to WhatsApp as a fallback action
      const message = `Halo, saya ingin menanyakan harga untuk produk:\n\n*${productName}* (${productSku})\n\nJumlah: ${formData.quantity}\nNama: ${formData.name}\nPerusahaan: ${formData.company || '-'}\nEmail: ${formData.email}\nCatatan: ${formData.message}`;
      const waUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER || "6281234567890"}?text=${encodeURIComponent(message)}`;
      
      // Open WA in new tab
      window.open(waUrl, '_blank');
      
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-green-800">Permintaan Terkirim!</h3>
        <p className="text-green-700 max-w-md">
          Terima kasih, tim sales kami akan segera menghubungi Anda dengan penawaran harga terbaik. Kami juga mengarahkan Anda ke WhatsApp untuk respon lebih cepat.
        </p>
        <Button 
          variant="outline" 
          onClick={() => setIsSuccess(false)}
          className="mt-4 border-green-300 text-green-700 hover:bg-green-100"
        >
          Kirim Permintaan Lain
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Nama Lengkap <span className="text-danger">*</span></Label>
          <Input 
            id="name" 
            name="name" 
            required 
            placeholder="John Doe" 
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">No. WhatsApp <span className="text-danger">*</span></Label>
          <Input 
            id="phone" 
            name="phone" 
            type="tel" 
            required 
            placeholder="0812xxxx" 
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email <span className="text-danger">*</span></Label>
          <Input 
            id="email" 
            name="email" 
            type="email" 
            required 
            placeholder="john@perusahaan.com" 
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Nama Perusahaan</Label>
          <Input 
            id="company" 
            name="company" 
            placeholder="PT Maju Bersama (Opsional)" 
            value={formData.company}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="quantity">Estimasi Kuantitas <span className="text-danger">*</span></Label>
        <Input 
          id="quantity" 
          name="quantity" 
          required 
          placeholder="Contoh: 100 pcs / 50 meter" 
          value={formData.quantity}
          onChange={handleChange}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Catatan / Spesifikasi Tambahan</Label>
        <Textarea 
          id="message" 
          name="message" 
          placeholder="Tuliskan jika ada kebutuhan spesifik seperti ukuran custom, material khusus, dll." 
          rows={4}
          value={formData.message}
          onChange={handleChange}
        />
      </div>

      <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary-medium text-white h-12" disabled={isSubmitting}>
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            Memproses...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Send className="w-5 h-5" />
            Kirim Permintaan Harga
          </span>
        )}
      </Button>
      <p className="text-xs text-center text-gray-500 mt-4">
        Data Anda aman dan tidak akan dibagikan kepada pihak ketiga.
      </p>
    </form>
  );
}
