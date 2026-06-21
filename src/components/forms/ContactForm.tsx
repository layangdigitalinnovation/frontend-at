'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-green-800">Pesan Terkirim!</h3>
        <p className="text-green-700 max-w-md">
          Terima kasih telah menghubungi kami. Tim kami akan merespon pesan Anda secepatnya.
        </p>
        <Button 
          variant="outline" 
          onClick={() => setIsSuccess(false)}
          className="mt-4 border-green-300 text-green-700 hover:bg-green-100"
        >
          Kirim Pesan Lain
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Nama Lengkap <span className="text-danger">*</span></Label>
          <Input id="name" required placeholder="Nama Anda" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email <span className="text-danger">*</span></Label>
          <Input id="email" type="email" required placeholder="email@perusahaan.com" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="phone">No. Telepon / WhatsApp <span className="text-danger">*</span></Label>
          <Input id="phone" type="tel" required placeholder="0812xxxx" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">Subjek <span className="text-danger">*</span></Label>
          <Input id="subject" required placeholder="Pertanyaan umum" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Pesan <span className="text-danger">*</span></Label>
        <Textarea 
          id="message" 
          required 
          placeholder="Tuliskan pesan Anda di sini..." 
          rows={5}
        />
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto min-w-[200px] h-12 bg-primary hover:bg-primary-medium text-white" disabled={isSubmitting}>
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            Mengirim...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Send className="w-5 h-5" />
            Kirim Pesan
          </span>
        )}
      </Button>
    </form>
  );
}
