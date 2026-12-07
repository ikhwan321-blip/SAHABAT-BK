import React, { useMemo, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { counselors } from '../data/teachers';
import { consultationProcedures, schoolIdentity } from '../data/school';
import { PortraitAvatar } from '../components/Visuals';

export function KonsultasiPage() {
  const [selectedCounselorId, setSelectedCounselorId] = useState(counselors[0].id);
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [topic, setTopic] = useState('Konsultasi Perguruan Tinggi / Karier');
  const [preferredTime, setPreferredTime] = useState('Jam Istirahat (12.00 WIB)');

  const selectedCounselor = useMemo(
    () =>
      counselors.find((c) => c.id === selectedCounselorId) ?? counselors[0],
    [selectedCounselorId]
  );

  const whatsappHref = useMemo(() => {
    const nama = studentName.trim() || '[Nama Siswa]';
    const kelas = studentClass.trim() || '[Kelas]';
    const text = `Assalamu'alaikum / Selamat pagi ${selectedCounselor.fullNameWithDegree}. Saya ${nama} dari kelas ${kelas} SMAN 1 Kota Tangerang Selatan ingin mengajukan janji konsultasi terkait topik "${topic}" pada waktu ${preferredTime}. Terima kasih.`;
    return `https://wa.me/${selectedCounselor.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  }, [selectedCounselor, studentName, studentClass, topic, preferredTime]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="emerald-glass-panel p-6 sm:p-9 text-white">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#D1FAE5] uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-[#D9AD50]" />
          <span>Aman · Terpercaya · Menjaga Kerahasiaan Siswa</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mt-2">
          Informasi &amp; Jadwal Konsultasi BK
        </h1>
        <p className="text-sm sm:text-base text-emerald-50/90 mt-3 max-w-2xl leading-relaxed">
          Tidak perlu membuat akun atau login. Siswa dapat langsung menjadwalkan konsultasi tatap muka di Ruang BK maupun menghubungi guru BK melalui WhatsApp resmi sekolah.
        </p>
      </section>

      {/* Privacy Notice */}
      <div className="ivory-panel p-4 sm:p-5 flex items-start gap-3">
        <Lock className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-[#064E3B] leading-relaxed">
          <strong>Komitmen Kerahasiaan:</strong> Portal SAHABAT BK tidak menyimpan atau menampilkan masalah konseling maupun data pribadi siswa secara publik. Pengajuan janji temu diteruskan langsung melalui WhatsApp resmi guru BK yang Anda pilih.
        </div>
      </div>

      {/* Profil & Kontak Langsung Guru BK */}
      <section className="glass-panel p-5 sm:p-7 space-y-5">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#142D4E]">
            Pilih Guru BK &amp; Hubungi via WhatsApp
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Sesuaikan dengan tingkat kelas atau fokus konsultasi yang dibutuhkan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {counselors.map((teacher) => {
            const directWa = `https://wa.me/${
              teacher.whatsappNumber
            }?text=${encodeURIComponent(
              `Halo ${teacher.fullNameWithDegree}, saya siswa SMAN 1 Kota Tangerang Selatan ingin berkonsultasi dengan Ibu/Bapak.`
            )}`;
            return (
              <div
                key={teacher.id}
                className="portal-card p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <PortraitAvatar
                      palette={teacher.avatarPalette}
                      size={80}
                      label={`Foto ${teacher.fullNameWithDegree}`}
                    />
                    <div>
                      <h3 className="text-base font-bold text-[#142D4E] leading-snug">
                        {teacher.fullNameWithDegree}
                      </h3>
                      <p className="text-xs font-semibold text-[#064E3B] mt-0.5">
                        {teacher.role}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {teacher.assignedClasses}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3.5 space-y-2 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                      <span>{teacher.schedule}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#064E3B] shrink-0" />
                      <span>{teacher.room}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#142D4E] shrink-0" />
                      <span>{teacher.whatsappDisplay}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#142D4E] shrink-0" />
                      <span className="truncate">{teacher.email}</span>
                    </div>
                  </div>
                </div>

                <a
                  href={directWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#064E3B] hover:bg-[#075E4B] text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Hubungi via WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tata Cara Konsultasi + Penyusun Pesan Janji Temu Eksternal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Tata Cara Konsultasi */}
        <section className="lg:col-span-6 portal-card p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="text-xl font-bold text-[#142D4E]">
              Tata Cara Konsultasi Siswa
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Alur sederhana pendampingan tatap muka maupun komunikasi daring
            </p>
          </div>

          <div className="space-y-4">
            {consultationProcedures.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-4 p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80"
              >
                <div className="w-9 h-9 rounded-xl bg-[#064E3B] text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#142D4E]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* External WhatsApp Message Builder (No DB / No Backend) */}
        <section className="lg:col-span-6 portal-card p-6 sm:p-8 space-y-5 bg-gradient-to-b from-white to-[#F1FCF6]">
          <div>
            <h2 className="text-xl font-bold text-[#142D4E]">
              Kirim Permohonan Janji Konsultasi
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Formulir ini hanya menyusun pesan otomatis untuk dikirim langsung melalui aplikasi WhatsApp Anda. Tidak ada data yang disimpan di server.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="counselor-select"
                className="block text-xs font-bold text-[#142D4E] mb-1.5"
              >
                Pilih Guru BK Tujuan
              </label>
              <select
                id="counselor-select"
                value={selectedCounselorId}
                onChange={(e) => setSelectedCounselorId(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-[#142D4E] focus:border-[#10B981] focus:outline-none"
              >
                {counselors.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.fullNameWithDegree} ({c.role})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="student-name"
                  className="block text-xs font-bold text-[#142D4E] mb-1.5"
                >
                  Nama Lengkap Siswa
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Contoh: Nadira Putri"
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-[#142D4E] focus:border-[#10B981] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="student-class"
                  className="block text-xs font-bold text-[#142D4E] mb-1.5"
                >
                  Kelas
                </label>
                <input
                  id="student-class"
                  type="text"
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  placeholder="Contoh: XII IPA 2"
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-[#142D4E] focus:border-[#10B981] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="topic-select"
                  className="block text-xs font-bold text-[#142D4E] mb-1.5"
                >
                  Topik Utama
                </label>
                <select
                  id="topic-select"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-[#142D4E] focus:border-[#10B981] focus:outline-none"
                >
                  <option value="Konsultasi Perguruan Tinggi / Karier">
                    Konsultasi Perguruan Tinggi / Karier
                  </option>
                  <option value="Strategi Belajar & Manajemen Waktu">
                    Strategi Belajar &amp; Manajemen Waktu
                  </option>
                  <option value="Konseling Pribadi (Tatap Muka)">
                    Konseling Pribadi (Tatap Muka)
                  </option>
                  <option value="Dinamika Sosial & Pertemanan">
                    Dinamika Sosial &amp; Pertemanan
                  </option>
                  <option value="Konseling Kelompok">Konseling Kelompok</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="time-select"
                  className="block text-xs font-bold text-[#142D4E] mb-1.5"
                >
                  Rencana Waktu
                </label>
                <select
                  id="time-select"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-[#142D4E] focus:border-[#10B981] focus:outline-none"
                >
                  <option value="Jam Istirahat 1 (09.45 WIB)">
                    Jam Istirahat 1 (09.45 WIB)
                  </option>
                  <option value="Jam Istirahat 2 (12.00 WIB)">
                    Jam Istirahat 2 (12.00 WIB)
                  </option>
                  <option value="Sepulang Sekolah (14.45 WIB)">
                    Sepulang Sekolah (14.45 WIB)
                  </option>
                  <option value="Sesuai Ketersediaan Guru BK">
                    Sesuai Ketersediaan Guru BK
                  </option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-500">
                Lokasi: {schoolIdentity.roomLocation}
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-sm font-bold transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Lanjutkan ke WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
