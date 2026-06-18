'use client';

import { Download } from 'lucide-react';

export default function DownloadsPage() {
  const files = ['Admission Prospectus', 'Fee Structure', 'Academic Calendar', 'Transport Guidelines'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
      <section className="section-padding pt-32">
        <h1 className="text-5xl md:text-6xl font-bold text-light text-center mb-12">
          Downloads <span className="gradient-text">Center</span>
        </h1>
        <div className="max-w-3xl mx-auto space-y-4">
          {files.map((file) => (
            <a key={file} href={`mailto:info@nfa.edu?subject=Request%20${encodeURIComponent(file)}`} className="glass-dark p-5 rounded-2xl flex items-center justify-between hover:border-gold/40 transition-all">
              <span className="text-light font-semibold">{file}</span>
              <Download className="text-gold" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
