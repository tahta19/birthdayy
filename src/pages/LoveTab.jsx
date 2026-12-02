import { useState } from 'react';
import {
  Paperclip,
  Ticket,
  Circle,
  CheckCircle2,
  CheckSquare,
  Square,
  Send,
  Sparkles,
} from 'lucide-react';
import { scrapbookData } from '../data/scrapbookData';

export default function LoveTab() {
  const { profile, mealOptions, timeOptions } = scrapbookData;

  // Single-select untuk menu makanan (string)
  const [selectedMeal, setSelectedMeal] = useState('');
  // Multi-select untuk waktu jalan (array)
  const [selectedTimes, setSelectedTimes] = useState([]);
  const [customNote, setCustomNote] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'claimed' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  // Pilih salah satu menu makanan
  const selectMeal = (label) => {
    if (status === 'claimed') return;
    setSelectedMeal(label);
  };

  // Toggle centang pilihan waktu (bisa pilih satu atau lebih)
  const toggleTime = (label) => {
    if (status === 'claimed') return;
    setSelectedTimes((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  // Kirim hasil pilihan voucher langsung ke tahtakarismaa@gmail.com
  const handleClaimVoucher = async (e) => {
    e.preventDefault();
    if (!selectedMeal) {
      alert('Pilih salah satu menu makanan dulu ya sayang! 😊');
      return;
    }
    if (selectedTimes.length === 0) {
      alert('Pilih minimal satu opsi waktu dulu ya! 🗓️');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/tahtakarismaa@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `🎂 Birthday Meal Voucher Claimed by ${profile.fullName}!`,
          _captcha: 'false',
          _template: 'table',
          Nama: profile.fullName,
          Menu_Yang_Dipilih: selectedMeal,
          Waktu_Yang_Dipilih: selectedTimes.join(', '),
          Catatan_Tambahan: customNote || '-',
        }),
      });

      const data = await response.json();

      if (response.ok && data.success !== 'false') {
        setStatus('claimed');
      } else {
        setErrorMessage(
          data.message || 'Cek email tahtakarismaa@gmail.com untuk klik tombol Activate Form!'
        );
        setStatus('error');
      }
    } catch (error) {
      console.error('Network Error:', error);
      setErrorMessage('Gagal terhubung ke server. Periksa koneksi internet lalu coba lagi.');
      setStatus('error');
    }
  };

  return (
    <div className="flex flex-col w-full space-y-6 pb-8">
      {/* 1. KARTU PROFIL SCRAPBOOK (Nuansa Kraft Brown) */}
      <section className="relative rounded-xl bg-kraft/45 border border-kraft p-4 pt-5 shadow-sm">
        {/* Ornamen Paperclip di Atas */}
        <div className="absolute -top-3 right-5 text-espresso/70 rotate-12">
          <Paperclip className="w-6 h-6" />
        </div>

        <div className="flex items-center gap-4">
          {/* Bingkai Foto Profil */}
          <div className="relative shrink-0 w-24 h-28 rounded-md bg-[#FBF9F5] p-1.5 pb-3 border border-kraft shadow-xs -rotate-2">
            <img
              src={profile.photoUrl}
              alt={profile.fullName}
              className="w-full h-full object-cover rounded-xs bg-kraft/30"
            />
          </div>

          {/* Info Biodata Singkat */}
          <div className="flex flex-col min-w-0">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-dusty-blue">
              <Sparkles className="w-3 h-3" />
              {profile.nickname}
            </span>
            <h1 className="font-handwriting text-2xl font-bold text-espresso leading-tight mt-0.5">
              {profile.fullName}
            </h1>
            <span className="text-[11px] font-medium text-espresso/70 mt-0.5">
              🎂 {profile.birthDate}
            </span>
            <p className="text-xs text-espresso/80 leading-relaxed mt-2">
              {profile.bio}
            </p>
          </div>
        </div>

        {/* Daftar Hal Favorit */}
        <div className="mt-4 pt-3 border-t border-dashed border-espresso/20 grid grid-cols-1 gap-1.5">
          {profile.favorites.map((fav, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-xs bg-parchment/75 px-3 py-1.5 rounded-md border border-kraft/60"
            >
              <span className="text-espresso/70 font-medium">{fav.label}</span>
              <span className="font-bold text-espresso">{fav.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. TIKET VOUCHER MAKAN INTERAKTIF (Nuansa Powder Blue & Cream) */}
      <section className="relative rounded-xl bg-[#FBF9F5] border-2 border-dashed border-dusty-blue/60 p-4 shadow-sm overflow-hidden">
        {/* Washi Tape Sudut */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-powder-blue/85 rounded-xs pointer-events-none" />

        {/* Header Tiket */}
        <div className="flex items-center justify-between border-b border-dashed border-kraft pb-3 mt-1">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-powder-blue/40 border border-dusty-blue/30 flex items-center justify-center text-dusty-blue">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-handwriting text-2xl font-bold text-espresso leading-none">
                Birthday Meal Voucher
              </h2>
              <p className="text-[11px] text-espresso/70 mt-0.5">
                Pilih traktiran spesial ulang tahunmu! 🍽️
              </p>
            </div>
          </div>

          <span className="px-2 py-0.5 rounded-xs bg-dusty-blue text-parchment text-[9px] font-bold uppercase tracking-wider">
            100% FREE
          </span>
        </div>

        {/* Form Pilihan Voucher */}
        <form onSubmit={handleClaimVoucher} className="mt-4 space-y-4">
          {/* 1. Pilihan Menu (Single Select / Radio) */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-espresso uppercase tracking-wider">
              Pilih Menu (Pilih salah satu):
            </label>
            <div className="space-y-2">
              {mealOptions.map((option) => {
                const isSelected = selectedMeal === option.label;
                return (
                  <button
                    type="button"
                    key={option.id}
                    onClick={() => selectMeal(option.label)}
                    disabled={status === 'claimed'}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs font-medium flex items-center gap-2.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-powder-blue/35 border-dusty-blue text-espresso font-semibold shadow-2xs'
                        : 'bg-parchment/60 border-kraft/80 text-espresso/80 hover:bg-parchment'
                    }`}
                  >
                    {isSelected ? (
                      <CheckCircle2 className="w-4 h-4 text-dusty-blue shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-espresso/40 shrink-0" />
                    )}
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Pilihan Waktu (Multi Select / Checkbox) */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-espresso uppercase tracking-wider">
              Waktu (Bisa pilih salah satu atau lebih):
            </label>
            <div className="space-y-2">
              {timeOptions.map((option) => {
                const isChecked = selectedTimes.includes(option.label);
                return (
                  <button
                    type="button"
                    key={option.id}
                    onClick={() => toggleTime(option.label)}
                    disabled={status === 'claimed'}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs font-medium flex items-center gap-2.5 transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-kraft/45 border-espresso/50 text-espresso font-semibold shadow-2xs'
                        : 'bg-parchment/60 border-kraft/80 text-espresso/80 hover:bg-parchment'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-espresso shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-espresso/40 shrink-0" />
                    )}
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Input Catatan / Request Tempat */}
          <div>
            <label className="block text-xs font-bold text-espresso uppercase tracking-wider mb-1">
              Request Tempat / Catatan Khusus:
            </label>
            <textarea
              rows={2}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              disabled={status === 'claimed'}
              placeholder="Tulis nama resto atau request khusus di sini..."
              className="w-full px-3 py-2 rounded-lg bg-parchment border border-kraft text-xs text-espresso placeholder:text-espresso/40 focus:outline-none focus:border-dusty-blue resize-none"
            />
          </div>

          {/* Tombol Submit / Status Terklaim */}
          {status === 'claimed' ? (
            <div className="p-3.5 rounded-lg bg-dusty-blue text-parchment text-center space-y-1 shadow-xs">
              <div className="flex items-center justify-center gap-1.5 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>VOUCHER BERHASIL DIKLAIM!</span>
              </div>
              <p className="text-[11px] text-parchment/90">
                Pilihanmu sudah terkirim otomatis. Siap-siap berangkat ya! ♡
              </p>
            </div>
          ) : (
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-3 rounded-lg bg-dusty-blue hover:bg-dusty-blue/90 text-parchment font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              <span>
                {status === 'sending' ? 'Mengirim Voucher...' : 'Claim & Kirim Voucher'}
              </span>
            </button>
          )}

          {status === 'error' && (
            <p className="text-[11px] text-red-700 text-center bg-red-50 border border-red-200 rounded-md p-2">
              {errorMessage}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}