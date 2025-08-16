// File: frontend/app/ross-nesbitt/page.tsx
// Version 3.0 - Perfectly aligned with professional resume for maximum authenticity and impact.
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { User, ClipboardList, Network, Cloud, Terminal, Lightbulb, GraduationCap, Briefcase, Github, Cpu, Rocket, MapPin, Mail, Phone, Sparkles, ExternalLink, Download, Star, Award, Target, Zap, Shield, Database, BookOpen, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import Head from 'next/head';
import PageWrapper from '@/components/PageWrapper';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function RossNesbittPortfolio() {
<Head>
  <title>Ross Nesbitt – Linux Apache Sendmail MySQL Consultant</title>
  <meta
    name="description"
    content="Ross Nesbitt is a seasoned consultant specializing in Linux, Apache, Sendmail, and MySQL systems. He helps companies get the best use of their software and systems."
  />
  <meta
    name="keywords"
    content="Ross Nesbitt, Linux consultant, Apache expert, Sendmail configuration, MySQL tuning, IT consulting, HapEnews"
  />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://itc.mine.nu/ross-nesbitt" />

  {/* Open Graph */}
  <meta property="og:title" content="Ross Nesbitt – Linux Apache Sendmail MySQL Consultant" />
  <meta
    property="og:description"
    content="Ross Nesbitt is a seasoned consultant specializing in Linux, Apache, Sendmail, and MySQL systems."
  />
  <meta property="og:type" content="profile" />
  <meta property="og:url" content="https://itc.mine.nu/ross-nesbitt" />
  <meta property="og:image" content="https://itc.mine.nu/public/ross-nesbitt-profile.png" />
  <meta property="og:site_name" content="HapEnews" />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Ross Nesbitt – Linux Apache Sendmail MySQL Consultant" />
  <meta
    name="twitter:description"
    content="Ross Nesbitt is a seasoned consultant specializing in Linux, Apache, Sendmail, and MySQL systems."
  />
  <meta name="twitter:image" content="https://itc.mine.nu/public/ross-nesbitt-profile.png" />

  {/* AdSense placeholder */}
  <script
    data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
    async
    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
  ></script>

  {/* JSON-LD Structured Data */}
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Ross Nesbitt",
        jobTitle: "Linux Apache Sendmail MySQL Consultant",
        url: "https://itc.mine.nu/ross-nesbitt",
        image: "https://itc.mine.nu/public/ross-nesbitt-profile.png",
        description:
          "Ross Nesbitt is a seasoned consultant specializing in Linux, Apache, Sendmail, and MySQL systems.",
        sameAs: [
          "https://www.linkedin.com/in/ross-nesbitt",
          "https://github.com/rossnesbitt"
        ]
      })
    }}
  />
</Head>

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // SKILLS: Directly from the resume
  const skillCategories = [
    {
      icon: Shield,
      title: "Email Security & Authentication",
      skills: [
        "Proofpoint Suite (TPRS, SER, Email Protection, Information Protection, Threat Response)",
        "DMARC, SPF, DKIM, TLS/SSL (SMTP over TLS)",
        "Message Tracking & Anti-Spam/Phishing Defense"
      ]
    },
    {
      icon: Cpu,
      title: "Operating Systems",
      skills: [
        "Linux Expert: RHEL, CentOS, Ubuntu, Debian",
        "Administration, Performance Tuning, Security Hardening",
        "UNIX, Solaris, Windows Server"
      ]
    },
    {
      icon: Network,
      title: "Networking & Advanced Troubleshooting",
      skills: [
        "TCP/IP, SMTP (Deep Expertise), HTTP/S, DNS",
        "Load Balancing, Firewalls (iptables, ACLs)",
        "Expert Tooling: tcpdump, Wireshark, strace, lsof, gdb"
      ]
    },
    {
      icon: Terminal,
      title: "Scripting & Automation",
      skills: [
        "Python, Bash, Perl, sed, awk",
        "Scripts for automation, rapid triage, and remediation",
        "PowerShell, VBS (context-specific)"
      ]
    },
    {
      icon: Database,
      title: "Databases & Systems",
      skills: [
        "MySQL/MariaDB Admin & Performance Tuning",
        "Replication, Backup/Recovery, Percona Toolkit",
        "Apache, Nginx, Redis, Oracle (familiarity)"
      ]
    },
    {
      icon: ClipboardList,
      title: "Engineering Practices & Tools",
      skills: [
        "Technical Documentation (Runbooks, Design Specs)",
        "Incident & Problem Management, Root Cause Analysis",
        "Jira, Confluence, ServiceNow, Splunk, Nagios"
      ]
    }
  ];

  // EXPERIENCE: Directly from the resume
  const contractRoles = [
    {
      title: "Senior Solutions Architect (DLP & Email Security Focus)",
      company: "Wells Fargo",
      period: "Jan 2024 – May 2025",
      highlights: [
        "Led enterprise-wide DLP and DMARC remediation, architecting solutions for stringent financial industry policies.",
        "Engineered and deployed Proofpoint TPRS and SER to secure email across complex hybrid-cloud infrastructures.",
        "Developed and troubleshot advanced SMTP routing for cloud, SaaS, and on-premises applications.",
        "Collaborated directly with application owners and security teams to define technical requirements and refine policies."
      ]
    },
    {
      title: "Email Security Architect",
      company: "Graphic Packaging Inc.",
      period: "Jun 2022 – Sept 2023",
      highlights: [
        "Managed and enhanced email security infrastructure, focusing on Proofpoint configurations and mail flow optimization.",
        "Ensured security configurations and system migrations complied with internal technical controls and industry best practices."
      ]
    },
    {
      title: "Systems Engineer / DR Planning & Testing",
      company: "Morgan Stanley",
      period: "Jun 2021 – Jan 2022",
      highlights: [
        "Planned and executed critical MySQL database migrations, prioritizing data integrity and security.",
        "Developed detailed Disaster Recovery runbooks for critical infrastructure, outlining technical operational procedures."
      ]
    }
  ];

  return (
    <PageWrapper>
      {/* --- HEADER --- */}
      <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row justify-between items-center gap-6 py-8 px-6 sm:px-10 bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl shadow-black/40 mb-12"
      >
          <div className="flex items-center gap-4">
              <motion.div whileHover={{ scale: 1.1, rotate: -5 }} className="p-3 rounded-lg bg-gradient-to-br from-blue-500/30 via-cyan-400/20 to-blue-500/30 border border-cyan-400/60 shadow-lg">
                  <Cpu className="h-8 w-8 text-cyan-300" />
              </motion.div>
              <div className="text-left">
                  <h1 className="text-3xl sm:text-4xl font-black font-sans tracking-tight text-slate-50">
                      <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">Ross Nesbitt</span>
                  </h1>
              </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="/ross-nesbitt-resume.docx" download className="group relative px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden inline-block">
              <span className="relative flex items-center justify-center">
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </span>
            </a>
          </div>
      </motion.header>

      {/* --- PROFESSIONAL SUMMARY --- */}
      <section id="summary" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900/40 rounded-2xl border border-slate-700/50 mb-24">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <User className="w-8 h-8 text-cyan-400 flex-shrink-0" />
            <h2 className="text-3xl font-bold text-slate-200">Professional Summary</h2>
          </div>
          <div className="prose prose-lg prose-invert text-slate-300 space-y-4">
            <p>
              Highly accomplished Senior Network & Systems Engineer with over 25 years of extensive hands-on experience in designing, implementing, and managing high-performance Linux-based network infrastructure, mission-critical email security systems (including 12+ years specializing in Proofpoint technologies), and complex cloud solutions.
            </p>
            <p>
              Deep expertise in SMTP protocols, advanced command-line network troubleshooting (strace, tcpdump, Wireshark), MySQL/MariaDB administration, and developing shell/Python scripts for automation, rapid triage, and remediation. Proven ability to lead enterprise-wide migrations, optimize system performance, and ensure robust security frameworks in fast-moving environments.
            </p>
            <p className="font-semibold text-cyan-400/90">
              Excels at direct technical collaboration with enterprise customers, internal engineering, and IT/OT teams to diagnose issues, validate fixes, and manage staged production rollouts. My focus is on permanently resolving issues and automating tasks with a proactive, "fix-it-right, fix-it-once" approach.
            </p>
          </div>
        </div>
      </section>

      {/* --- TECHNICAL EXPERTISE --- */}
      <section id="skills" className="py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
            Technical Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-700/30 transition-all duration-500">
              <div className="flex items-center gap-4 mb-4">
                <div className="inline-flex p-3 bg-slate-700/50 rounded-xl shadow-lg">
                  <category.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              <ul className="space-y-3 pl-2">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="flex items-start space-x-3">
                    <Star className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                    <span className="text-slate-300 text-base leading-relaxed">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* --- PROFESSIONAL EXPERIENCE --- */}
      <section id="experience" className="py-20 mt-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-4">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="space-y-12">
          {/* Recent Contracts */}
          {contractRoles.map((role, index) => (
            <div key={index} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-500">
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{role.title}</h3>
                  <p className="text-lg text-cyan-400 font-semibold">{role.company}</p>
                </div>
                <p className="text-slate-400 font-medium mt-2 md:mt-0 flex-shrink-0">{role.period}</p>
              </div>
              <ul className="space-y-2 mt-4 list-disc list-inside">
                {role.highlights.map((highlight, hIndex) => (
                  <li key={hIndex} className="text-slate-300">{highlight}</li>
                ))}
              </ul>
            </div>
          ))}

          {/* Proofpoint Core Experience */}
          <div className="bg-gradient-to-br from-blue-900/30 to-slate-900/30 border border-blue-500/30 rounded-2xl p-8">
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">Team Lead & Senior Technical Support Engineer</h3>
                <p className="text-lg text-cyan-400 font-semibold">Proofpoint</p>
              </div>
              <p className="text-slate-400 font-medium mt-2 md:mt-0 flex-shrink-0">Oct 2004 – Jan 2017 (12+ years)</p>
            </div>

            <Alert variant="default" className="mb-6 bg-slate-800/50 border-slate-700/50">
              <AlertTitle className="font-bold text-white">12+ Years of Deep System-Level Expertise</AlertTitle>
              <AlertDescription className="text-slate-300">
                Led team providing expert-level backend engineering and Tier 3/4 support for Proofpoint's flagship SaaS offerings on thousands of Linux systems globally.
              </AlertDescription>
            </Alert>
            
            <ul className="space-y-3 list-disc list-inside text-slate-300">
              <li>Mastered advanced command-line troubleshooting (strace, tcpdump, gdb) to rapidly resolve complex network, SMTP, MySQL, and Linux OS-level issues.</li>
              <li>Served as a critical technical liaison between enterprise customers, global support, and core engineering, meticulously reproducing issues and validating patches before production rollouts.</li>
              <li>Managed staged patching and OS upgrades (including 32-bit to 64-bit migrations) across extensive customer deployments.</li>
              <li>Developed an extensive library of Bash, Perl, and Python scripts to automate diagnostics, log collection, health checks, and routine MySQL maintenance, drastically reducing MTTR.</li>
              <li>Administered and optimized MySQL/MariaDB databases, focusing on performance tuning with Percona tools, replication, and backup/recovery.</li>
              <li>Championed a proactive approach to system reliability by identifying root causes and implementing permanent fixes or robust automation for recurring problems.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* --- EDUCATION --- */}
      <section id="education" className="py-20 mt-12">
        <div className="max-w-2xl mx-auto bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
          <div className="flex items-center mb-4">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl mr-4">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">University of California San Diego</h3>
              <p className="text-slate-300">December 10, 1994</p>
            </div>
          </div>
          <p className="text-lg text-slate-300">
            <span className="text-cyan-400 font-semibold">Bachelor of Arts</span> in General Literature
          </p>
        </div>
      </section>
    </PageWrapper>
  );
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

