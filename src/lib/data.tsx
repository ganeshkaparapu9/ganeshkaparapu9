import React from "react";
import { Layout, Server, Cpu, Database } from "lucide-react";

export const expertiseData = [
  {
    title: "Frontend",
    icon: <Layout className="h-6 w-6" />,
    skills: ["Next.js (App Router/SSR)", "React.js", "TypeScript", "JavaScript ES6+", "HTML5 / CSS3"],
  },
  {
    title: "Backend & Cloud",
    icon: <Server className="h-6 w-6" />,
    skills: ["Node.js / Express.js", "Spring Boot / Hibernate", "AWS (EC2, S3, AppConfig, DynamoDB)", "Azure Blob", "Docker / Jenkins"],
  },
  {
    title: "AI & ML",
    icon: <Cpu className="h-6 w-6" />,
    skills: ["NVIDIA NIM Foundation Models", "AI Code Review Agents", "Conversational AI", "RAG Pipelines", "Generative AI Proof of Concepts"],
  },
  {
    title: "Data & DevOps",
    icon: <Database className="h-6 w-6" />,
    skills: ["MySQL / PostgreSQL / DynamoDB", "Redis Caching", "CI/CD (Jenkins, UDeploy)", "GDPR / WCAG / I-9 Compliance", "X-Ray Security Auditing"],
  },
];

export const experienceData = [
  {
    company: "Infinite Computer Solutions",
    subtitle: "Turbify — Cloud-Based Business Solutions",
    role: "Senior Software Engineer",
    period: "June 2023 – Present",
    description: [
      "Architected an AI Code Review Agent using NVIDIA NIM foundation models that analyzes pull requests, flags security risks, and enforces code quality standards — reducing manual review overhead for a team of 10+ engineers.",
      "Designed and deployed a context-aware Conversational AI chatbot powered by NVIDIA foundation models to streamline internal platform assistance and improve first-contact resolution rates.",
      "Spearheaded the migration of legacy customer-facing templates from Handlebars.js/Dust.js to Next.js with SSR, directly improving Core Web Vitals scores and reducing page load latency.",
      "Built scalable Node.js/Express.js microservices deployed on AWS (EC2, S3, AppConfig), integrating SmartyStreets and ZeroBounce for address and email hygiene accuracy.",
      "Implemented a centralized Redis caching layer that reduced database query overhead and API latencies, increasing throughput under peak load.",
      "Led systematic X-ray security audits, decoupling deprecated dependencies and patching high-risk npm packages across multiple codebases.",
      "Tailored GDPR configuration parameters for multi-region deployments and mentored junior developers on secure API integration and efficient UI rendering.",
    ],
  },
  {
    company: "Infinite Computer Solutions",
    subtitle: "Onboard — Talent Management Solutions",
    role: "Senior Software Engineer",
    period: "October 2021 – June 2023",
    description: [
      "Retained in the same product domain following Infinite Computer Solutions' acquisition of IBM's Onboard talent management platform — maintaining institutional knowledge and uninterrupted product delivery.",
      "Co-led a ground-up rewrite of the onboarding pipeline from legacy JSP/Spring layers into a modern React.js and Spring Boot architecture, reducing corporate licensing overhead and improving codebase maintainability.",
      "Built configurable UI entry frameworks and server-side validation rules supporting USCIS Form I-9 workflows and automated E-Verify tracking for enterprise clients.",
      "Engineered multi-region UI patterns enforcing WCAG accessibility standards and European GDPR mandates, expanding compliant product reach across North American and European markets.",
    ],
  },
  {
    company: "IBM India Pvt. Ltd.",
    subtitle: "Onboard — Talent Management Solutions",
    role: "Associate Engineer → Software Engineer → Senior Engineer",
    period: "January 2016 – September 2021",
    description: [
      "Designed, optimized, and deployed RESTful APIs using Spring, Hibernate, and SQL to manage end-to-end onboarding workflows for 150+ global enterprise accounts including Best Buy, FedEx Ground, Disney, and Lowe's.",
      "Built a custom multi-tenant configuration framework enabling distinct corporate clients to independently configure state, federal, and country-specific regulatory workflows.",
      "Authored secure reporting modules and data auditing mechanics granting authenticated client administrators controlled visibility into sensitive applicant profile data.",
      "Managed critical production bugs and emergency escalations under tight SLAs alongside distributed global DevOps teams across multiple time zones.",
    ],
  },
];

export const projectsData = [
  {
    title: "AI Code Review Agent",
    type: "AI Engineering",
    description: "Architected using NVIDIA NIM foundation models and Next.js (App Router). The agent autonomously analyzes pull requests, flags security vulnerabilities, enforces code quality standards, and simulates a senior peer-review process — eliminating manual overhead for a 10+ engineer team.",
    tags: ["NVIDIA NIM", "Foundation Models", "Next.js", "GitHub Webhooks", "Node.js", "AWS"],
    highlight: true,
  },
  {
    title: "Conversational AI Chatbot",
    type: "AI & Product",
    description: "Designed and deployed a context-aware AI chatbot powered by NVIDIA foundation models to streamline internal platform assistance for Turbify. Improved first-contact resolution rates and reduced support response times for customer-facing workflows.",
    tags: ["NVIDIA NIM", "Conversational AI", "Node.js", "AWS", "Next.js"],
    highlight: true,
  },
  {
    title: "Turbify Frontend Modernization",
    type: "Enterprise SaaS",
    description: "Led the migration of legacy customer-facing templates from Handlebars.js/Dust.js to Next.js with Server-Side Rendering. Improved Core Web Vitals, reduced page load latency, and maintained GDPR compliance across multi-region deployments.",
    tags: ["Next.js", "SSR", "Node.js", "Redis", "AWS", "GDPR"],
    highlight: false,
  },
  {
    title: "Acclator",
    type: "Mobile App — Early Career",
    description: "Co-developed an Android application for language translation and accent coaching during an internship at Krify Software Technologies. Integrated Google Cloud Speech-to-Text and Text-to-Speech APIs to deliver a seamless bilingual user experience.",
    tags: ["Android", "Google Cloud Speech API", "Java", "Mobile"],
    highlight: false,
  },
];
