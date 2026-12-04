"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import styles from "./SplitProjectCard.module.css";
import type { ProjectCardData } from "./types";

type SplitProjectCardProps = {
  project: ProjectCardData;
  locale?: "fa" | "en";
  onOpenCaseStudy?: () => void;
};

export function SplitProjectCard({
  project,
  locale = "fa",
  onOpenCaseStudy,
}: SplitProjectCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const previousOverflow = useRef("");
  const baseId = useId().replaceAll(":", "");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const isRtl = locale === "fa";
  const labels = isRtl
    ? {
        open: "مشاهده جزئیات پروژه",
        close: "بستن",
        closeLabel: "بستن جزئیات پروژه",
        next: "بخش بعدی",
        restart: "بازگشت به بخش اول",
        full: "مشاهده مطالعه کامل",
        detail: "جزئیات پروژه",
      }
    : {
        open: "View project details",
        close: "Close",
        closeLabel: "Close project details",
        next: "Next section",
        restart: "Back to first section",
        full: "View full case study",
        detail: "Project details",
      };

  useEffect(() => {
    if (!isOpen) return;
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow.current;
    };
  }, [isOpen]);

  function openDialog() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setActiveIndex(0);
    setIsOpen(true);
    dialog.showModal();
    requestAnimationFrame(() => titleRef.current?.focus());
  }

  function closeDialog() {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }

  function handleDialogClose() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeDialog();
  }

  function selectSection(index: number, focusTab = false) {
    const normalized = (index + project.sections.length) % project.sections.length;
    setActiveIndex(normalized);
    if (focusTab) {
      requestAnimationFrame(() => {
        document.getElementById(`${baseId}-tab-${normalized}`)?.focus();
      });
    }
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const previousKey = isRtl ? "ArrowRight" : "ArrowLeft";
    const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
    if (event.key === previousKey) {
      event.preventDefault();
      selectSection(index - 1, true);
    } else if (event.key === nextKey) {
      event.preventDefault();
      selectSection(index + 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectSection(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectSection(project.sections.length - 1, true);
    }
  }


  return (
    <div className={styles.root} dir={isRtl ? "rtl" : "ltr"}>
      <button
        ref={triggerRef}
        className={styles.card}
        type="button"
        aria-haspopup="dialog"
        aria-controls={`${baseId}-dialog`}
        onClick={openDialog}
      >
        <span className={styles.cardInner}>
          <span className={styles.cardTop}>
            <span className={styles.eyebrow}>{project.eyebrow}</span>
            <span className={styles.number}>{project.number}</span>
          </span>
          <span className={styles.cardTitle}>{project.title}</span>
          <span className={styles.rule} aria-hidden="true" />
          <span className={styles.summary}>{project.summary}</span>
          <span className={styles.cardCta}>
            <span>{labels.open}</span>
            <span className={styles.arrow} aria-hidden="true">↖</span>
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        id={`${baseId}-dialog`}
        className={styles.dialog}
        aria-labelledby={`${baseId}-title`}
        onClick={handleBackdropClick}
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClose={handleDialogClose}
      >
        <div className={styles.shell}>
          <header className={styles.modalHeader}>
            <div className={styles.headerText}>
              <span>{project.eyebrow} / {project.number}</span>
              <strong>{labels.detail}</strong>
            </div>
            <button
              className={styles.iconButton}
              type="button"
              aria-label={labels.closeLabel}
              onClick={closeDialog}
            >
              ×
            </button>
          </header>

          <div className={styles.splitContent}>
            <aside className={styles.identityPanel} aria-label={project.title}>
              <div className={styles.identityNumber}>{project.number}</div>
              <div className={styles.identityBottom}>
                <h2 id={`${baseId}-title`} ref={titleRef} tabIndex={-1}>
                  {project.title}
                </h2>
                <p>{project.identityDescription}</p>
                <div className={styles.tags} aria-label={isRtl ? "فناوری‌ها" : "Technologies"}>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </aside>

            <main className={styles.detailPanel}>
              <div
                className={styles.tabs}
                role="tablist"
                aria-label={isRtl ? "بخش‌های مطالعه موردی" : "Case study sections"}
              >
                {project.sections.map((section, index) => {
                  const selected = index === activeIndex;
                  return (
                    <button
                      key={section.id}
                      id={`${baseId}-tab-${index}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`${baseId}-panel-${index}`}
                      tabIndex={selected ? 0 : -1}
                      className={selected ? styles.activeTab : styles.tab}
                      onClick={() => selectSection(index)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                    >
                      {section.label}
                    </button>
                  );
                })}
              </div>

              {project.sections.map((section, index) => {
                const selected = index === activeIndex;
                return (
                  <section
                    key={section.id}
                    id={`${baseId}-panel-${index}`}
                    role="tabpanel"
                    aria-labelledby={`${baseId}-tab-${index}`}
                    className={styles.panel}
                    hidden={!selected}
                  >
                    <h3>{section.title}</h3>
                    <p>{section.body}</p>

                    {section.bullets?.length ? (
                      <ul>
                        {section.bullets.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    ) : null}

                    {section.callout ? (
                      <div className={styles.callout}>
                        <h4>{section.callout.title}</h4>
                        <p>{section.callout.body}</p>
                      </div>
                    ) : null}

                    {section.metrics?.length ? (
                      <div className={styles.metrics}>
                        {section.metrics.map((metric) => (
                          <div key={`${metric.value}-${metric.label}`} className={styles.metric}>
                            <strong>{metric.value}</strong>
                            <span>{metric.label}</span>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </section>
                );
              })}
            </main>
          </div>

          <footer className={styles.modalFooter}>
            <button className={styles.secondaryButton} type="button" onClick={closeDialog}>
              {labels.close}
            </button>
            {onOpenCaseStudy ? (
              <button className={styles.secondaryButton} type="button" onClick={onOpenCaseStudy}>
                {labels.full}
              </button>
            ) : null}
            <button
              className={styles.primaryButton}
              type="button"
              onClick={() => selectSection(activeIndex + 1, true)}
            >
              {activeIndex === project.sections.length - 1 ? labels.restart : labels.next}
            </button>
          </footer>
        </div>
      </dialog>
    </div>
  );
}
