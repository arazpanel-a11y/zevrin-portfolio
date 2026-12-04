import { Link } from "@/i18n/navigation";
import { Hero } from "@/components/home/hero";
import { SplitProjectCard } from "@/components/project-card";
import type { ProjectCardData } from "@/components/project-card";
import { Card, Section } from "./section";
import {
  copy,
  projects,
  skills,
  timeline,
  type Locale,
} from "@/content/portfolio-v2";

type HomeExperienceProps = {
  locale: Locale;
};

type BasicProject = {
  title: string;
  tag: string;
  text: string;
};

function createProjectCardData(
  project: BasicProject,
  index: number,
  locale: Locale,
): ProjectCardData {
  const number = String(index + 1).padStart(2, "0");

  if (locale === "fa") {
    const details = [
      {
        identityDescription:
          "دستیار هوشمند برای جست‌وجو، بازیابی و پاسخ‌گویی مستند روی دانش سازمانی.",
        tags: ["AI", "RAG", "ACCESS CONTROL", "CITATIONS"],
        problemTitle: "دسترسی دشوار به دانش داخلی",
        problemBody:
          "اطلاعات سازمانی در منابع مختلف پراکنده بود و پیدا کردن پاسخ دقیق به جست‌وجوی دستی، بررسی چند منبع و زمان زیاد نیاز داشت.",
        challenge:
          "ارائه پاسخ سریع بدون قربانی‌کردن دقت، کنترل دسترسی یا قابلیت ارجاع به منبع اصلی.",
        solutionTitle: "جست‌وجوی مستند و کنترل‌شده",
        solutionBody:
          "یک جریان RAG طراحی شد که اسناد مجاز را بازیابی می‌کند، مرتبط‌ترین بخش‌ها را در اختیار مدل قرار می‌دهد و پاسخ را همراه با ارجاع ارائه می‌کند.",
        bullets: [
          "بازیابی اطلاعات براساس سطح دسترسی",
          "نمایش ارجاع برای بررسی پاسخ",
          "مدیریت وضعیت نبود اطلاعات کافی",
          "پاسخ‌گویی فارسی و انگلیسی",
        ],
        executionTitle: "اجرای ماژولار و قابل توسعه",
        executionBody:
          "لایه‌های بازیابی، کنترل دسترسی، تولید پاسخ و نمایش منابع به‌صورت مستقل طراحی شدند تا توسعه و نگهداری محصول ساده بماند.",
        quality:
          "سناریوهای پاسخ ناقص، سند غیرمجاز، نبود منبع و پرسش چندبخشی در جریان محصول بررسی می‌شوند.",
        resultTitle: "دسترسی سریع‌تر به دانش معتبر",
        resultBody:
          "کاربر می‌تواند پاسخ مرتبط را سریع‌تر دریافت کند و هم‌زمان منبع مورد استفاده را مشاهده و بررسی کند.",
        metrics: [
          { value: "RAG", label: "بازیابی مستند" },
          { value: "ACL", label: "کنترل دسترسی" },
          { value: "REF", label: "ارجاع‌پذیری" },
        ],
      },
      {
        identityDescription:
          "داشبورد عملیات محصول برای مشاهده شاخص‌ها، جریان کار و تصمیم‌گیری سریع‌تر تیم.",
        tags: ["NEXT.JS", "DASHBOARD", "WORKFLOWS", "METRICS"],
        problemTitle: "پراکندگی شاخص‌ها و جریان‌های کاری",
        problemBody:
          "اطلاعات مهم محصول در چند ابزار و نمای متفاوت قرار داشت و تیم برای ساختن تصویری قابل اعتماد از وضعیت عملیات، زمان زیادی صرف می‌کرد.",
        challenge:
          "جمع‌کردن اطلاعات مهم در یک رابط سریع، قابل فهم و مناسب استفاده روزمره.",
        solutionTitle: "داشبوردی برای تصمیم‌گیری",
        solutionBody:
          "شاخص‌ها، وضعیت جریان‌های کاری و نقاط نیازمند اقدام در یک ساختار مشترک سازمان‌دهی شدند.",
        bullets: [
          "نمایش واضح شاخص‌های مهم",
          "تفکیک وضعیت‌ها و اولویت‌ها",
          "دسترسی سریع به اقدامات اصلی",
          "چیدمان واکنش‌گرا برای موبایل و دسکتاپ",
        ],
        executionTitle: "رابط سریع و پایدار",
        executionBody:
          "کامپوننت‌های داشبورد با معماری ماژولار ساخته شدند و حالت‌های Loading، Empty، Error و Success برای هر بخش تعریف شد.",
        quality:
          "خوانایی داده، عملکرد روی موبایل و رفتار رابط در اتصال کند به‌صورت جداگانه بررسی می‌شوند.",
        resultTitle: "تصمیم‌های سریع‌تر و مطمئن‌تر",
        resultBody:
          "تیم می‌تواند وضعیت محصول را در یک نگاه بررسی کند و مسیر اقدام بعدی را با اطمینان بیشتری انتخاب کند.",
        metrics: [
          { value: "KPI", label: "شاخص‌ها" },
          { value: "FLOW", label: "جریان کار" },
          { value: "FAST", label: "عملکرد" },
        ],
      },
      {
        identityDescription:
          "پرتفولیوی چندزبانه با طراحی آینده‌نگر، معماری مقیاس‌پذیر و سئوی فنی.",
        tags: ["NEXT.JS", "RTL / LTR", "SEO", "A11Y"],
        problemTitle: "یک تجربه واحد برای دو زبان",
        problemBody:
          "طراحی باید در فارسی و انگلیسی هویت مشترکی حفظ می‌کرد، بدون اینکه چیدمان RTL، تایپوگرافی یا تجربه موبایل آسیب ببیند.",
        challenge:
          "حفظ کیفیت بصری، عملکرد و ساختار محتوایی در دو جهت نوشتار و اندازه‌های مختلف صفحه.",
        solutionTitle: "معماری چندزبانه و سیستم طراحی مشترک",
        solutionBody:
          "محتوا، مسیرها، تایپوگرافی و اجزای رابط در یک ساختار چندزبانه و قابل توسعه سازمان‌دهی شدند.",
        bullets: [
          "پشتیبانی هم‌زمان از RTL و LTR",
          "کامپوننت‌های مشترک برای تمام صفحات",
          "ساختار محتوایی مناسب SEO",
          "رعایت دسترس‌پذیری و Reduced Motion",
        ],
        executionTitle: "پیاده‌سازی مبتنی بر کامپوننت",
        executionBody:
          "صفحات با Next.js و TypeScript ساخته شدند و داده‌ها از نمایش رابط جدا ماندند تا تغییر محتوا بدون بازنویسی ساختار امکان‌پذیر باشد.",
        quality:
          "نسخه‌های فارسی و انگلیسی، رفتار موبایل، صفحه‌کلید و عملکرد مرورگر به‌صورت مستقل بررسی می‌شوند.",
        resultTitle: "پرتفولیویی قابل توسعه و متمایز",
        resultBody:
          "ساختار نهایی امکان اضافه‌کردن پروژه‌ها و قابلیت‌های آینده را بدون از دست‌رفتن هویت بصری فراهم می‌کند.",
        metrics: [
          { value: "RTL", label: "فارسی" },
          { value: "LTR", label: "انگلیسی" },
          { value: "SEO", label: "ساختار فنی" },
        ],
      },
    ][index];

    return {
      number,
      eyebrow: project.tag,
      title: project.title,
      summary: project.text,
      identityDescription:
        details?.identityDescription ?? project.text,
      tags: details?.tags ?? [project.tag],
      sections: [
        {
          id: "problem",
          label: "مسئله",
          title: details?.problemTitle ?? "مسئله پروژه",
          body: details?.problemBody ?? project.text,
          callout: {
            title: "چالش اصلی",
            body:
              details?.challenge ??
              "ساخت تجربه‌ای دقیق، سریع و قابل توسعه.",
          },
        },
        {
          id: "solution",
          label: "راهکار",
          title: details?.solutionTitle ?? "راهکار",
          body: details?.solutionBody ?? project.text,
          bullets: details?.bullets,
        },
        {
          id: "execution",
          label: "اجرا",
          title: details?.executionTitle ?? "اجرای پروژه",
          body: details?.executionBody ?? project.text,
          callout: {
            title: "کنترل کیفیت",
            body:
              details?.quality ??
              "بررسی عملکرد، دسترس‌پذیری و تجربه موبایل.",
          },
        },
        {
          id: "result",
          label: "نتیجه",
          title: details?.resultTitle ?? "نتیجه پروژه",
          body: details?.resultBody ?? project.text,
          metrics: details?.metrics,
        },
      ],
    };
  }

  const details = [
    {
      identityDescription:
        "An intelligent assistant for grounded discovery and answers across organizational knowledge.",
      tags: ["AI", "RAG", "ACCESS CONTROL", "CITATIONS"],
      problemTitle: "Fragmented internal knowledge",
      problemBody:
        "Organizational information lived across multiple sources, making reliable answers slow to find and difficult to verify.",
      challenge:
        "Deliver fast answers without sacrificing accuracy, permissions, or source visibility.",
      solutionTitle: "Grounded and controlled retrieval",
      solutionBody:
        "A RAG workflow retrieves authorized content, provides relevant context, and returns answers with visible references.",
      bullets: [
        "Permission-aware retrieval",
        "Visible source references",
        "Safe handling of missing context",
        "English and Persian support",
      ],
      executionTitle: "Modular implementation",
      executionBody:
        "Retrieval, access control, answer generation, and source presentation were separated into maintainable layers.",
      quality:
        "Missing sources, restricted documents, incomplete answers, and compound questions are tested independently.",
      resultTitle: "Faster access to trusted knowledge",
      resultBody:
        "Users can reach relevant answers faster while retaining the ability to inspect the supporting source.",
      metrics: [
        { value: "RAG", label: "Retrieval" },
        { value: "ACL", label: "Access" },
        { value: "REF", label: "References" },
      ],
    },
    {
      identityDescription:
        "A product operations dashboard for metrics, workflows, and confident team decisions.",
      tags: ["NEXT.JS", "DASHBOARD", "WORKFLOWS", "METRICS"],
      problemTitle: "Scattered product signals",
      problemBody:
        "Important metrics and workflows were distributed across different views, slowing down operational decisions.",
      challenge:
        "Bring essential information into one fast and understandable product experience.",
      solutionTitle: "A dashboard built for action",
      solutionBody:
        "Metrics, workflow states, and priority actions were organized into one coherent interface.",
      bullets: [
        "Clear product metrics",
        "Visible states and priorities",
        "Fast access to core actions",
        "Responsive layouts",
      ],
      executionTitle: "Fast and resilient interface",
      executionBody:
        "Dashboard components use a modular structure with defined loading, empty, error, and success states.",
      quality:
        "Data readability, mobile performance, and unreliable network behavior are tested separately.",
      resultTitle: "Faster, more confident decisions",
      resultBody:
        "Teams can understand product status quickly and choose the next action with greater confidence.",
      metrics: [
        { value: "KPI", label: "Metrics" },
        { value: "FLOW", label: "Workflow" },
        { value: "FAST", label: "Performance" },
      ],
    },
    {
      identityDescription:
        "A multilingual portfolio with future-facing design, scalable architecture, and technical SEO.",
      tags: ["NEXT.JS", "RTL / LTR", "SEO", "A11Y"],
      problemTitle: "One identity across two languages",
      problemBody:
        "The experience needed to preserve one visual identity across English and Persian without compromising RTL layout or mobile quality.",
      challenge:
        "Maintain visual quality, performance, and content structure across writing directions and screen sizes.",
      solutionTitle: "Shared multilingual architecture",
      solutionBody:
        "Content, routes, typography, and interface components were organized into a scalable multilingual structure.",
      bullets: [
        "RTL and LTR support",
        "Shared interface components",
        "SEO-oriented content structure",
        "Accessibility and reduced motion",
      ],
      executionTitle: "Component-driven implementation",
      executionBody:
        "Pages were built with Next.js and TypeScript while keeping structured content separate from presentation.",
      quality:
        "English and Persian views, mobile behavior, keyboard access, and browser performance are tested independently.",
      resultTitle: "A distinctive, scalable portfolio",
      resultBody:
        "The final architecture supports future projects and features without losing visual consistency.",
      metrics: [
        { value: "RTL", label: "Persian" },
        { value: "LTR", label: "English" },
        { value: "SEO", label: "Technical" },
      ],
    },
  ][index];

  return {
    number,
    eyebrow: project.tag,
    title: project.title,
    summary: project.text,
    identityDescription:
      details?.identityDescription ?? project.text,
    tags: details?.tags ?? [project.tag],
    sections: [
      {
        id: "problem",
        label: "Problem",
        title: details?.problemTitle ?? "Project problem",
        body: details?.problemBody ?? project.text,
        callout: {
          title: "Core challenge",
          body:
            details?.challenge ??
            "Create a precise, fast, and scalable experience.",
        },
      },
      {
        id: "solution",
        label: "Solution",
        title: details?.solutionTitle ?? "Solution",
        body: details?.solutionBody ?? project.text,
        bullets: details?.bullets,
      },
      {
        id: "execution",
        label: "Execution",
        title: details?.executionTitle ?? "Execution",
        body: details?.executionBody ?? project.text,
        callout: {
          title: "Quality control",
          body:
            details?.quality ??
            "Performance, accessibility, and mobile behavior are tested.",
        },
      },
      {
        id: "result",
        label: "Result",
        title: details?.resultTitle ?? "Result",
        body: details?.resultBody ?? project.text,
        metrics: details?.metrics,
      },
    ],
  };
}

export function HomeExperience({
  locale,
}: HomeExperienceProps) {
  const t = copy[locale];

  return (
    <main>
      <Hero locale={locale} />

      <Section
        eyebrow="01"
        title={t.featured}
        lead={t.featuredLead}
        action={
          <Link href="/projects" className="text-link">
            {t.all} ↗
          </Link>
        }
      >
        <div className="project-grid">
          {projects[locale].map((project, index) => (
            <SplitProjectCard
              key={project.title}
              project={createProjectCardData(
                project,
                index,
                locale,
              )}
              locale={locale}
            />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="02"
        title={t.skills}
        lead={t.skillsLead}
      >
        <div className="skill-cloud">
          {skills.map((skill, index) => (
            <div key={skill} className="skill-pill">
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>
              {skill}
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="03"
        title={t.journey}
        lead={t.journeyLead}
      >
        <div className="timeline">
          {timeline[locale].map((item) => (
            <Card key={item.year}>
              <b>{item.year}</b>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="04"
        title={t.contact}
        lead={t.contactLead}
      >
        <div className="contact-banner">
          <div className="contact-orb" />
          <Link href="/contact" className="button-primary">
            {t.talk}
          </Link>
        </div>
      </Section>
    </main>
  );
}
