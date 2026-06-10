import { ArrowRight } from "lucide-react";

import { IconCardGrid } from "@/components/landing/icon-card-grid";
import { SectionHeading } from "@/components/landing/section-heading";
import { SectionShell } from "@/components/landing/section-shell";
import { SiteHeader } from "@/components/landing/site-header";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  audienceItems,
  faqItems,
  kbliItems,
  portfolioItems,
  programItems,
} from "@/lib/landing-content";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_38%),linear-gradient(180deg,_#f8fcff_0%,_#ffffff_26%,_#edf7ff_100%)] text-slate-950">
      <SiteHeader />

      <main id="home">
        <SectionShell className="overflow-hidden border-b border-sky-100 pb-18 pt-10 sm:pt-14 lg:pb-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="space-y-8">
              <Badge className="rounded-full bg-sky-100 px-4 py-1.5 text-sky-800 hover:bg-sky-100">
             Generasi Teknologi Indonesia
              </Badge>

              <div className="space-y-5">
                <h1 className="font-heading mx-auto max-w-4xl text-4xl leading-tight font-semibold tracking-tight text-balance text-slate-950 sm:text-5xl lg:text-7xl">
                  Mencetak talenta digital melalui edukasi, kompetisi, dan teknologi.
                </h1>
                <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                  Talenta Teknologi Indonesia hadir untuk sekolah, institusi, orang tua, sponsor,
                  dan mitra strategis yang membutuhkan program teknologi yang terstruktur,
                  profesional, dan terpercaya.
                </p>
              </div>

              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-slate-950 px-6 text-white hover:bg-slate-800"
                >
                  <a href="#kontak">
                    Hubungi Kami
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-sky-200 bg-white/90 px-6 text-slate-900 hover:bg-sky-50"
                >
                  <a href="#program">Lihat Program</a>
                </Button>
              </div>
            </div>
          </div>
        </SectionShell>

        <SectionShell id="tentang">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <SectionHeading
              badge="Tentang Kami"
              title="Edukasi dan teknologi dalam satu arah."
              description="Talenta Teknologi Indonesia dirancang sebagai rumah bagi program pembelajaran, kompetisi, seminar, dan infrastruktur digital yang mendukung pengembangan kemampuan teknologi secara lebih terarah."
            />
            <Card className="rounded-[2rem] border-slate-200 bg-white/90 shadow-[0_24px_60px_-38px_rgba(15,23,42,0.35)]">
              <CardContent className="space-y-6 p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-50 p-5">
                    <p className="text-sm font-medium text-slate-500">Arah utama</p>
                    <p className="mt-3 text-base leading-7 text-slate-700">
                      Membangun pengalaman belajar dan kompetisi yang relevan untuk ekosistem pendidikan teknologi.
                    </p>
                  </div>
                  <div className="rounded-3xl bg-sky-50 p-5">
                    <p className="text-sm font-medium text-sky-700">Nilai yang dijaga</p>
                    <p className="mt-3 text-base leading-7 text-slate-700">
                      Kredibilitas, struktur program, kolaborasi, dan orientasi pada dampak pembelajaran.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </SectionShell>

        <SectionShell className="bg-white/70" id="kbli">
          <div className="space-y-10">
            <SectionHeading
              badge="Bidang Usaha"
              title="Empat bidang usaha utama."
              align="center"
            />
            <IconCardGrid items={kbliItems} columns="four" />
          </div>
        </SectionShell>

        <SectionShell id="program">
          <div className="space-y-10">
            <SectionHeading
              badge="Program Kami"
              title="Program inti kami."
              description="Dirancang untuk pembelajaran, kompetisi, dan kolaborasi yang lebih terarah."
            />
            <IconCardGrid items={programItems} columns="three" />
          </div>
        </SectionShell>

        <SectionShell className="bg-slate-950 text-white" id="audiens">
          <div className="space-y-10">
            <SectionHeading
              badge="Siapa yang Kami Layani"
              title="Untuk sekolah, orang tua, sponsor, dan mitra."
              description="Setiap kelompok bisa langsung melihat peran dan manfaat yang relevan."
              align="center"
              className="[&_h2]:text-white [&_p]:text-slate-300"
            />
            <IconCardGrid items={audienceItems} columns="three" tone="dark" />
          </div>
        </SectionShell>

        <SectionShell id="portfolio">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <SectionHeading
              badge="Portfolio"
              title="Jejak program dan kolaborasi yang bisa ditampilkan."
              description="Section ini disiapkan untuk menampilkan dokumentasi kegiatan, partner, dan hasil pelaksanaan program saat aset final sudah tersedia."
            />
            <div className="space-y-5">
              <IconCardGrid items={portfolioItems} columns="three" />
              <Card className="rounded-[2rem] border-dashed border-sky-200 bg-sky-50/80">
                <CardContent className="space-y-4 p-8">
                  <p className="font-heading text-2xl font-semibold tracking-tight text-slate-950">
                    Status aset saat ini
                  </p>
                  <p className="text-base leading-8 text-slate-600">
                    Halaman sudah siap menerima dokumentasi kegiatan, partner, dan contoh hasil program.
                    Sampai aset final tersedia, tampilkan placeholder yang bersih dan hindari konten yang dibuat-buat.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </SectionShell>

        <SectionShell className="bg-slate-50/90" id="faq">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHeading
              badge="FAQ"
              title="Pertanyaan yang kemungkinan muncul sebelum orang menghubungi Anda."
              description="FAQ ini membantu mengurangi keraguan, terutama bagi sekolah, orang tua peserta, dan calon sponsor."
            />
            <Card className="rounded-[2rem] border-slate-200 bg-white shadow-[0_24px_60px_-38px_rgba(15,23,42,0.25)]">
              <CardContent className="p-6 sm:p-8">
                <Accordion type="single" collapsible className="w-full">
                  {faqItems.map((item) => (
                    <AccordionItem key={item.question} value={item.question}>
                      <AccordionTrigger className="text-left text-base font-semibold text-slate-900 sm:text-lg">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-7 text-slate-600 sm:text-base">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </SectionShell>

        <SectionShell className="pb-10" id="kontak">
          <Card className="overflow-hidden rounded-[2rem] border-slate-200 bg-slate-950 text-white shadow-[0_40px_100px_-42px_rgba(15,23,42,0.8)]">
            <CardContent className="grid gap-10 p-8 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
              <div className="space-y-5">
                <Badge className="rounded-full bg-white/10 px-4 py-1.5 text-sky-200 hover:bg-white/10">
                  CTA Penutup
                </Badge>
                <h2 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
                  Siap membuka percakapan untuk program, kemitraan, atau pengembangan bisnis.
                </h2>
                <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  Gunakan section ini untuk mengarahkan pengunjung ke WhatsApp, email, atau form kerja
                  sama saat data kontak final sudah siap.
                </p>
              </div>
              <div className="grid gap-4 self-end">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-sky-400 px-6 text-slate-950 hover:bg-sky-300"
                >
                  <a href="#home">
                    Mulai Dari Hero
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/15 bg-white/5 px-6 text-white hover:bg-white/10 hover:text-white"
                >
                  <a href="#portfolio">Lihat Portfolio</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </SectionShell>
      </main>

      <footer className="border-t border-sky-100 bg-white/90 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <p className="font-heading text-xl font-semibold tracking-tight text-slate-950">
              Talenta Teknologi Indonesia
            </p>
            <p className="max-w-xl text-sm leading-7 text-slate-600">
              Landing page ini menyiapkan struktur yang siap diisi logo, kontak resmi, legalitas, dokumentasi,
              partner, dan testimoni pada tahap finalisasi konten.
            </p>
          </div>
          <div className="space-y-2 text-sm text-slate-500 sm:text-right">
            <p>Kontak final akan ditambahkan setelah aset perusahaan tersedia.</p>
            <p>Fokus: pendidikan, platform coding, event teknologi, dan konsultasi sekolah.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
