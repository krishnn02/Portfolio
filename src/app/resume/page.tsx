"use client";

import { Printer, ArrowLeft, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import Link from "next/link";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.2 5.2 0 0 0-1.5-3.78 4.8 4.8 0 0 0-.15-3.72s-1.2-.38-3.9 1.44a13.4 13.4 0 0 0-7 0c-2.7-1.82-3.9-1.44-3.9-1.44a4.8 4.8 0 0 0-.15 3.72 5.2 5.2 0 0 0-1.5 3.78c0 5.22 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4"/>
    <path d="M9 20.5a5.5 5.5 0 0 1-5-2.5"/>
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
      {/* Header / Actions - Hidden during print */}
      <div className="max-w-[800px] mx-auto mb-8 flex justify-between items-center print:hidden">
        <Link 
          href="/" 
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 rounded-full hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl active:scale-95"
        >
          <Printer className="w-4 h-4" /> Print / Save as PDF
        </button>
      </div>

      {/* Resume Paper */}
      <div className="max-w-[800px] mx-auto bg-white shadow-2xl rounded-sm p-12 md:p-16 text-slate-800 print:shadow-none print:p-0 print:m-0">
        
        {/* Contact Info */}
        <header className="border-b-2 border-slate-900 pb-8 mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-4 uppercase tracking-tight">Krishna Khirbadodiya</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> 754, Main Road Bijalpur, Indore (M.P.) 452012
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> (+91) 626-430-0836
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> krishnakhirbadodiya@gmail.com
            </div>
            <div className="flex items-center gap-4">
              <Link href="https://github.com/krishnn02" className="flex items-center gap-1 hover:text-slate-900 underline decoration-slate-300">
                <GithubIcon className="w-4 h-4" /> github.com/krishnn02
              </Link>
              <Link href="https://linkedin.com/in/krishna-khirbadodiya" className="flex items-center gap-1 hover:text-slate-900 underline decoration-slate-300">
                <LinkedinIcon className="w-4 h-4" /> linkedin.com/krishna-khirbadodiya
              </Link>
            </div>
          </div>
        </header>

        <main className="space-y-8">
          {/* Career Objective */}
          <section>
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Career Objective</h2>
            <p className="text-slate-700 leading-relaxed">
              To grow as a Full Stack Developer by creating dynamic and efficient web solutions using both frontend and backend technologies.
            </p>
          </section>

          {/* Academic Record */}
          <section>
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Academic Record</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-slate-800 text-base">B.Tech in Computer Science and IT</h3>
                  <span className="text-slate-500 font-medium">2023 - 2027</span>
                </div>
                <p className="text-slate-600 italic">Acropolis Institute of Technology & Research, Indore</p>
                <p className="text-sm text-slate-500 mt-1">Affiliated to RGPV Bhopal | Specialized in CSIT | Avg: 75.10%</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-bold text-slate-800">Class XII (MPBSE)</h3>
                  <p className="text-slate-600 text-sm">Lord Krishna Public School, Indore</p>
                  <p className="text-slate-500 text-sm italic">2023 | 82.20%</p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">Class X (CBSE)</h3>
                  <p className="text-slate-600 text-sm">Chameli Devi Public School, Indore</p>
                  <p className="text-slate-500 text-sm italic">2021 | 91.20%</p>
                </div>
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Technical Skills</h2>
            <p className="text-slate-700"><span className="font-bold">Languages & Technologies:</span> C/C++, OOP, JavaScript (Node.js), SQL.</p>
          </section>

          {/* Projects */}
          <section>
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Minor Projects</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-slate-800">Consilium - Review & Assessment Platform</h3>
                <p className="text-slate-700 text-sm mt-1">Web application for managing participant evaluation, scoring, result processing, and automated certificate generation.</p>
                <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-tighter">Role: Backend Development</p>
              </div>
              <div>
                <h3 className="font-bold text-slate-800">SecureLab - Food Lab Management System</h3>
                <p className="text-slate-700 text-sm mt-1">Backend system for managing lab samples with role-based access, task assignment, and report tracking.</p>
                <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-tighter">Role: Backend Development</p>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Certifications</h2>
            <ul className="list-disc list-inside text-slate-700 space-y-1 text-sm">
              <li>Fundamentals of Object-Oriented Programming (NPTEL, 2025)</li>
              <li>AWS Certified Cloud Practitioner (Amazon Web Services, 2026)</li>
            </ul>
          </section>

          {/* Rewards & Co-curricular */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section>
              <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Rewards</h2>
              <ul className="list-disc list-inside text-slate-700 space-y-1 text-sm">
                <li>Leading Tech Track Team, RAMSITA 2026</li>
                <li>Winner Robo Race, Tech-o-tsav 2024</li>
                <li>Winner IIST Technical Fest 2025</li>
              </ul>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Co-curricular</h2>
              <ul className="list-disc list-inside text-slate-700 space-y-1 text-sm">
                <li>CPS & IoT Workshop, IIT Ropar 2025</li>
                <li>Outside Promotion Coordinator, Techotsav 2025</li>
              </ul>
            </section>
          </div>

          {/* Personal Traits */}
          <section className="bg-slate-50 p-4 rounded-sm border border-slate-100 grid grid-cols-2 gap-4 text-sm">
            <div><span className="font-bold">Strengths:</span> Teamwork, Resilient</div>
            <div><span className="font-bold">Hobbies:</span> Travelling, Kabaddi</div>
            <div><span className="font-bold">Interests:</span> Ag-Tech, Web Dev</div>
            <div><span className="font-bold">Languages:</span> Hindi, English</div>
          </section>

          {/* Declaration */}
          <footer className="pt-8 text-xs text-slate-400 italic text-center border-t border-slate-100">
            I hereby declare that the information furnished above is true to the best of my knowledge.
          </footer>
        </main>
      </div>
    </div>
  );
}
