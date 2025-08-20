"use client";

import React, { useState, useEffect } from "react";
import Head from "next/head";
import { motion } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import { User, ClipboardList, Network, Cloud, Terminal, Lightbulb, GraduationCap, Briefcase, Cpu, Shield, Star, Download } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

export default function RossNesbittPortfolio() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => setIsVisible(true), []);

  const skillCategories = [
    {
      icon: Shield,
      title: "Email Security & Authentication",
      skills: [
        "Proofpoint Suite (TPRS, SER, Email Protection, Information Protection, Threat Response)",
        "DMARC, SPF, DKIM, TLS/SSL (SMTP over TLS)",
        "Message Tracking & Anti-Spam/Phishing Defense",
      ],
    },
    {
      icon: Cpu,
      title: "Operating Systems",
      skills: [
        "Linux Expert: RHEL, CentOS, Ubuntu, Debian",
        "Administration, Performance Tuning, Security Hardening",
        "UNIX, Solaris, Windows Server",
      ],
    },
    {
      icon: Network,
      title: "Networking & Advanced Troubleshooting",
      skills: [
        "TCP/IP, SMTP (Deep Expertise), HTTP/S, DNS",
        "Load Balancing, Firewalls (iptables, ACLs)",
        "Expert Tooling: tcpdump, Wireshark, strace, lsof, gdb",
      ],
    },
    {
      icon: Terminal,
      title: "Scripting & Automation",
      skills: ["Python, Bash, Perl, sed, awk", "Scripts for automation, rapid triage, and remediation", "PowerShell, VBS (context-specific)"],
    },
    {
      icon: ClipboardList,
      title: "Engineering Practices & Tools",
      skills: ["Technical Documentation (Runbooks, Design Specs)", "Incident & Problem Management, Root Cause Analysis", "Jira, Confluence, ServiceNow, Splunk, Nagios"],
    },
    {
      icon: Cloud,
      title: "Databases & Systems",
      skills: ["MySQL/MariaDB Admin & Performance Tuning", "Replication, Backup/Recovery, Percona Toolkit", "Apache, Nginx, Redis, Oracle (familiarity)"],
    },
  ];

  const contractRoles = [
    {
      title: "Senior Solutions Architect (DLP & Email Security Focus)",
      company: "Wells Fargo",
      period: "Jan 2024 – May 2025",
      highlights: [
        "Led enterprise-wide DLP and DMARC remediation, architecting solutions for stringent financial industry policies.",
        "Engineered and deployed Proofpoint TPRS and SER to secure email across complex hybrid-cloud infrastructures.",
        "Developed and troubleshot advanced SMTP routing for cloud, SaaS, and on-premises applications.",
        "Collaborated directly with application owners and security teams to define technical requirements and refine policies.",
      ],
    },
    {
      title: "Email Security Architect",
      company: "Graphic Packaging Inc.",
      period: "Jun 2022 – Sept 2023",
      highlights: [
        "Managed and enhanced email security infrastructure, focusing on Proofpoint configurations and mail flow optimization.",
        "Ensured security configurations and system migrations complied with internal technical controls and industry best practices.",
      ],
    },
    {
      title: "Systems Engineer / DR Planning & Testing",
      company: "Morgan Stanley",
      period: "Jun 2021 – Jan 2022",
      highlights: [
        "Planned and executed critical MySQL database migrations, prioritizing data integrity and security.",
        "Developed detailed Disaster Recovery runbooks for critical infrastructure, outlining technical operational procedures.",
      ],
    },
  ];

  return (
    <PageWrapper>
      <Head>
        <title>Ross Nesbitt – Linux Apache Sendmail MySQL Consultant</title>
        <meta
          name="description"
          content="Ross Nesbitt is a seasoned consultant specializing in Linux, Apache, Sendmail, and MySQL systems. He helps companies get the best use of their software and systems."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://itc.mine.nu/ross-nesbitt" />
        <script
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
        ></script>
      </Head>

      {/* --- BUSINESS CARD HEADER --- */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-center gap-4 py-8 px-6 bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl mb-12"
      >
        <div className="flex items-center gap-4">
          <motion.div whileHover={{ scale: 1.1 }} className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/60 shadow-lg">
            <Cpu className="h-8 w-8 text-cyan-300" />
          </motion.div>
          <div className="text-left">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-50">
              Ross Nesbitt
            </h1>
            <p className="text-slate-300 text-sm">Linux Apache Sendmail MySQL Consultant</p>
          </div>
        </div>
        <a
          href="/ross-nesbitt-resume.docx"
          download
          className="group relative px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center"
        >
          <Download className="w-5 h-5 mr-2" />
          Resume
        </a>
      </motion.header>

      {/* --- PROFESSIONAL SUMMARY --- */}
      <section className="py-12 px-6 bg-slate-900/40 rounded-2xl border border-slate-700/50 mb-12">
        <h2 className="text-2xl font-bold text-slate-50 flex items-center gap-2 mb-4">
          <User className="w-6 h-6 text-cyan-400" /> Professional Summary
        </h2>
        <p className="text-slate-300 leading-relaxed mb-3">
          Highly accomplished Senior Network & Systems Engineer with 25+ years of experience designing, implementing, and managing high-performance Linux-based network infrastructure, mission-critical email security systems, and complex cloud solutions.
        </p>
        <p className="text-slate-300 leading-relaxed mb-3">
          Expertise in SMTP protocols, advanced network troubleshooting (strace, tcpdump, Wireshark), MySQL/MariaDB administration, and developing shell/Python scripts for automation and remediation.
        </p>
        <p className="text-cyan-400 font-semibold">
          Skilled in direct technical collaboration with enterprise customers and IT/OT teams, focusing on permanent fixes and automation for recurring issues.
        </p>
      </section>

      {/* --- TECH SKILLS --- */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-6 text-center">
          Technical Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-slate-700/50 rounded-xl">
                  <cat.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-white font-semibold">{cat.title}</h3>
              </div>
              <ul className="space-y-2 text-slate-300">
                {cat.skills.map((skill, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <Star className="w-4 h-4 text-amber-400 mt-1" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- EXPERIENCE --- */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-6 text-center">
          Professional Experience
        </h2>
        <div className="space-y-8">
          {contractRoles.map((role, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h3 className="text-white font-semibold">{role.title}</h3>
                  <p className="text-cyan-400">{role.company}</p>
                </div>
                <p className="text-slate-400">{role.period}</p>
              </div>
              <ul className="list-disc list-inside text-slate-300 space-y-1">
                {role.highlights.map((h, hi) => (
                  <li key={hi}>{h}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- EDUCATION --- */}
      <section className="py-16">
        <h2 className="text-2xl font-bold text-slate-50 mb-6 flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-pink-400" /> Education
        </h2>
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 max-w-xl mx-auto">
          <h3 className="text-white font-semibold">University of California San Diego</h3>
          <p className="text-slate-300 mb-2">Bachelor of Arts, General Literature – Dec 1994</p>
        </div>
      </section>
    </PageWrapper>
  );
}

