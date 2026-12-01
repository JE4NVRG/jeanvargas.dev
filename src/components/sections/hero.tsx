"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { useStudioMotionPreferences } from "@/components/ui/studio-motion-provider";
import { shouldLoadStudioMedia } from "@/lib/studio-motion-policy";
import { btnPrimary, btnSecondary } from "@/components/ui/button-classes";
import { getProductPresentation } from "@/data/product-presentation";
import { useTranslation } from "@/i18n";
import { COMPANY } from "@/data/company";
import { contactEmailHref } from "@/lib/contact-email";
import { ELOZI_OPEN_CHAT_EVENT, eloziCopy } from "@/lib/communication/elozi-widget";
import styles from "./brand-hero.module.css";

const sceneQuery = "(min-width: 1024px) and (min-height: 700px)";
function subscribeSceneViewport(callback: () => void) {
  const query = window.matchMedia(sceneQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function sceneViewportSnapshot() { return window.matchMedia(sceneQuery).matches; }
function staticSceneSnapshot() { return false; }

const HERO_FILM = {
  webm: "/media/je4ndev/hero/hero-idea-to-product-1080p.webm",
  mp4: "/media/je4ndev/hero/hero-idea-to-product-1080p.mp4",
  poster: "/media/je4ndev/hero/hero-idea-to-product-poster.avif",
};

export function Hero() {
  const { t, locale } = useTranslation();
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const profile = useStudioMotionPreferences();
  const wideScene = useSyncExternalStore(subscribeSceneViewport, sceneViewportSnapshot, staticSceneSnapshot);
  const immersive = wideScene && shouldLoadStudioMedia(profile);
  // The film is a 30% blurred backdrop; it only enters after the page is idle.
  const [filmReady, setFilmReady] = useState(false);
  const pt = locale === "pt";

  // Presentation data can be unavailable in focused fixtures; the hero must still render.
  const presentation = (slug: "mepmail" | "urlpivot" | "fullcommerce360") => {
    try { return getProductPresentation(slug, locale); } catch { return undefined; }
  };
  const mepmailImage = presentation("mepmail")?.images?.[0];
  const urlpivotImage = presentation("urlpivot")?.images?.[0];
  const fullcommerceImage = presentation("fullcommerce360")?.images?.[0];

  const message = pt
    ? "Olá! Quero conversar sobre um projeto. Minha necessidade é: "
    : "Hi! I would like to discuss a project. What I need is: ";

  const copy = pt
    ? {
      eyebrow: "Da ideia ao produto real",
      lead: "Sites, sistemas e assistentes de IA para pessoas e negócios. Do primeiro escopo ao lançamento, com engenharia no mesmo time.",
      proof: "MepMail, URLPivot, FullCommerce360 e ArchScene estão publicados. As telas desta página são capturas reais dos produtos.",
      cue: "Role para ver o produto",
      chapters: ["01 Ideia", "02 Experiência", "03 Produto"],
      channel: "Da ideia ao produto real",
      wireframeLabel: "Escopo · wireframe",
      wireframeSubject: "Assunto",
      wireframeSentence: "Preciso enviar do meu domínio, com log de entrega.",
      wireframeFields: ["Domínio / verificado", "API / 1 chave", "Log / entrega"],
      wireframeState: "Primeira versão",
      wireframeNote: "Revisável, não final",
      behind: "Atrás, o estado final da mesma moldura",
      captionNumber: ["01", "02", "03"],
      captionNames: ["MepMail · e-mail transacional", "URLPivot · links e QR estáveis", "FullCommerce360 · operação"],
      footer: "Design, engenharia e IA. Do seu jeito.",
      footerSide: "Brasil · remoto · PT / EN",
      screensLabel: "Telas reais dos produtos publicados",
    }
    : {
      eyebrow: "From idea to real product",
      lead: "Websites, systems and AI assistants for people and businesses. From the first scope to launch, with engineering on the same team.",
      proof: "MepMail, URLPivot, FullCommerce360 and ArchScene are live. The screens on this page are real captures of the products.",
      cue: "Scroll to see the product",
      chapters: ["01 Idea", "02 Experience", "03 Product"],
      channel: "From idea to real product",
      wireframeLabel: "Scope · wireframe",
      wireframeSubject: "Subject",
      wireframeSentence: "I need to send from my own domain, with delivery logs.",
      wireframeFields: ["Domain / verified", "API / 1 key", "Log / delivery"],
      wireframeState: "First version",
      wireframeNote: "Reviewable, not final",
      behind: "Behind it, the same frame at its final state",
      captionNumber: ["01", "02", "03"],
      captionNames: ["MepMail · transactional email", "URLPivot · stable links and QR", "FullCommerce360 · operations"],
      footer: "Design, engineering and AI. Built your way.",
      footerSide: "Brazil · remote · EN / PT",
      screensLabel: "Real screens of the published products",
    };

  useEffect(() => {
    if (!immersive) return;
    let cancelled = false;
    const start = () => { if (!cancelled) setFilmReady(true); };
    const whenIdle = () => {
      if (document.readyState === "complete") {
        if (typeof requestIdleCallback === "function") requestIdleCallback(start, { timeout: 1500 });
        else window.setTimeout(start, 1200);
      } else {
        window.addEventListener("load", () => {
          if (typeof requestIdleCallback === "function") requestIdleCallback(start, { timeout: 1500 });
          else window.setTimeout(start, 1200);
        }, { once: true });
      }
    };
    whenIdle();
    return () => { cancelled = true; };
  }, [immersive]);

  useEffect(() => {
    const element = root.current;
    const surface = stage.current;
    if (!element || !surface || !immersive) return;
    let live = true;
    let revert = () => {};
    const chapters = Array.from(surface.querySelectorAll<HTMLElement>("[data-hero-chapter]"));

    void import("@/lib/gsap").then(({ gsap, ScrollTrigger }) => {
      if (!live) return;
      element.dataset.motion = "on";
      element.dataset.chapter = "1";
      const context = gsap.context(() => {
        const wireframe = surface.querySelector("[data-hero-wireframe]");
        const mainShot = surface.querySelector("[data-hero-shot]");
        const mainFrame = surface.querySelector("[data-hero-frame-main]");
        const second = surface.querySelector("[data-hero-frame-second]");
        const third = surface.querySelector("[data-hero-frame-third]");
        const lines = surface.querySelectorAll("[data-hero-line]");
        const enter = surface.querySelectorAll("[data-hero-enter]");

        // Entrance: only after GSAP is on, so SSR and reduced motion keep the final state.
        gsap.from(lines, { y: 18, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 });
        gsap.from(enter, { y: 12, autoAlpha: 0, duration: 0.7, ease: "power3.out", delay: 0.12, stagger: 0.06 });
        gsap.set([wireframe, second, third], { autoAlpha: 1 });
        gsap.set(mainShot, { opacity: 0.4, scale: 1.03 });

        let current = 1;
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: element, start: "top top", end: "bottom bottom", scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: ({ progress }) => {
              const next = progress < 0.35 ? 1 : progress < 0.6 ? 2 : 3;
              if (next !== current) {
                current = next;
                element.dataset.chapter = String(next);
                chapters.forEach((node, index) => { node.dataset.active = index + 1 === next ? "true" : "false"; });
              }
            },
          },
        });
        timeline
          .to(wireframe, { y: -48, rotate: 0, autoAlpha: 0, duration: 0.35 }, 0)
          .to(mainShot, { opacity: 1, scale: 1, duration: 0.35 }, 0)
          .to(mainFrame, { scale: 0.94, xPercent: 1.5, yPercent: -4, duration: 0.2 }, 0.35)
          .fromTo(second, { y: 80, rotate: 3, autoAlpha: 0 }, { y: 0, rotate: 1.4, autoAlpha: 1, duration: 0.22 }, 0.50)
          .fromTo(third, { y: 80, rotate: 3, autoAlpha: 0 }, { y: 0, rotate: 1.4, autoAlpha: 1, duration: 0.22 }, 0.56)
          // Hold 0.72 -> 1: the frame the visitor reads.
          .to({}, { duration: 0.28 }, 0.72);
      }, element);
      revert = () => context.revert();
      ScrollTrigger.refresh();
    }).catch(() => {
      delete element.dataset.motion;
      delete element.dataset.chapter;
    });

    return () => {
      live = false;
      revert();
      delete element.dataset.motion;
      delete element.dataset.chapter;
    };
  }, [immersive, locale]);

  return (
    <section ref={root} className={styles.hero} aria-labelledby="hero-heading">
      {/* The MepMail screen is the largest paint; ask for it before the markup is parsed. */}
      <link rel="preload" as="image" href="/media/je4ndev/hero/mepmail-hero-1200.avif" type="image/avif" fetchPriority="high" />
      <div ref={stage} className={styles.stage}>
        <div className={styles.grid} aria-hidden="true">
          {Array.from({ length: 12 }).map((_, index) => <span key={index} />)}
        </div>

        {filmReady ? (
          <div className={styles.filmLayer} aria-hidden="true">
            <video className={styles.film} autoPlay muted loop playsInline preload="none" poster={HERO_FILM.poster} tabIndex={-1}>
              <source src={HERO_FILM.webm} type="video/webm" />
              <source src={HERO_FILM.mp4} type="video/mp4" />
            </video>
          </div>
        ) : null}

        <div className={styles.opening}>
          <nav className={styles.chapters} aria-label={pt ? "Capítulos do hero" : "Hero chapters"}>
            {copy.chapters.map((label, index) => (
              <span key={label} data-hero-chapter data-active={index === 0 ? "true" : "false"}>{label}</span>
            ))}
          </nav>
          <div data-hero-heading>
            <p className={styles.eyebrow}><span aria-hidden="true" />{copy.eyebrow}</p>
            <h1 id="hero-heading" className={styles.title}>
              <span className={styles.line} data-hero-line>{t.hero.title}</span>
              <span className={`${styles.line} ${styles.accent}`} data-hero-line>{t.hero.titleHighlight}</span>
            </h1>
          </div>
          <p className={styles.lead} data-hero-enter>{copy.lead}</p>
          <div className={styles.actions} data-hero-enter>
            <a
              href={pt ? COMPANY.whatsappUrl + "?text=" + encodeURIComponent(message) : contactEmailHref(locale)}
              target={pt ? "_blank" : undefined}
              rel={pt ? "noopener noreferrer" : undefined}
              data-analytics-event="lead-cta-click"
              data-cta={pt ? "hero-whatsapp" : "hero-email"}
              data-offer="diagnosis-first-milestone"
              className={btnPrimary}
            >
              {t.hero.secondaryCta}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="#work" data-analytics-event="portfolio-proof-cta" data-cta="hero-products" className={btnSecondary}>
              {t.hero.cta}<ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <p className={styles.proof} data-hero-enter>{copy.proof}</p>
          <button
            type="button"
            data-cta="hero-nora-demo"
            onClick={() => window.dispatchEvent(new Event(ELOZI_OPEN_CHAT_EVENT))}
            className={styles.nora}
            data-hero-enter
          >
            <MessageCircle size={14} aria-hidden="true" />{eloziCopy(locale).launcher}
          </button>
        </div>

        <div className={styles.collage} role="group" aria-label={copy.screensLabel}>
          <a className={styles.frameMain} href="#project-mepmail" data-hero-frame-main>
            <span className={styles.caption}><b>{copy.captionNumber[0]}</b>{copy.captionNames[0]}</span>
            <span className={styles.shot} data-hero-shot>
              {/* Plain <picture>: the optimizer round-trip cost ~200 ms of LCP on a local build. */}
              {mepmailImage ? (
                <picture>
                  <source srcSet="/media/je4ndev/hero/mepmail-hero-1200.avif" type="image/avif" />
                  <img src="/media/je4ndev/hero/mepmail-hero-1200.webp?v=2" alt={mepmailImage.alt} width={1200} height={825} fetchPriority="high" decoding="async" />
                </picture>
              ) : null}
            </span>
          </a>

          <div className={styles.wireframe} aria-hidden="true" data-hero-wireframe>
            <div className={styles.paperHead}>
              <span>{copy.wireframeLabel}</span>
              <span className={styles.dots}><i /><i /><i /></span>
            </div>
            <div className={styles.paperField}>
              <span className={styles.paperLabel}>{copy.wireframeSubject}</span>
              <p>{copy.wireframeSentence}<span className={styles.caret} /></p>
            </div>
            <div className={styles.paperRule} />
            <div className={styles.paperRules}><span /><span /></div>
            <div className={styles.paperGrid}>
              {copy.wireframeFields.map(field => (
                <div key={field}><span className={styles.paperLabel}>{field.split(" / ")[0]}</span><small>{field.split(" / ")[1]}</small></div>
              ))}
            </div>
            <div className={styles.paperFoot}>
              <span>{copy.wireframeState}</span>
              <span>{copy.wireframeNote}</span>
            </div>
          </div>

          <a className={styles.frameSecond} href="#project-urlpivot" data-hero-frame-second>
            <span className={styles.caption}><b>{copy.captionNumber[1]}</b>{copy.captionNames[1]}</span>
            <span className={styles.shot}>
              {urlpivotImage ? <Image src={urlpivotImage.src} alt={urlpivotImage.alt} width={urlpivotImage.width} height={urlpivotImage.height} sizes="(min-width: 1024px) 420px, 320px" loading="lazy" /> : null}
            </span>
          </a>

          <a className={styles.frameThird} href="#project-fullcommerce360" data-hero-frame-third>
            <span className={styles.caption}><b>{copy.captionNumber[2]}</b>{copy.captionNames[2]}</span>
            <span className={styles.shot}>
              {fullcommerceImage ? <Image src={fullcommerceImage.src} alt={fullcommerceImage.alt} width={fullcommerceImage.width} height={fullcommerceImage.height} sizes="(min-width: 1024px) 300px, 320px" loading="lazy" /> : null}
            </span>
          </a>
        </div>

        <div className={styles.footer}>
          <div className={styles.footerLine}>
            <p>{copy.footer}</p>
            <p>{copy.footerSide}</p>
          </div>
          <a className={styles.cue} href="#work"><span className={styles.rule} aria-hidden="true" />{copy.cue}</a>
        </div>
      </div>
    </section>
  );
}
