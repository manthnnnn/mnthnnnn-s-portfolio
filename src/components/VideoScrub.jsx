"use client";
import { useEffect, useRef, useState } from "react";

export default function VideoScrub() {
  const videoRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const isPhone = window.innerWidth <= 480;
    setIsMobile(isPhone);
    setMounted(true);

    const checkMobile = () => setIsMobile(window.innerWidth <= 480);
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!mounted || isMobile) return;

    const video = videoRef.current;
    if (!video) return;

    let duration = 0;
    let raf = null;
    let currTime = 0;
    let videoEndScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const calcVideoEnd = () => {
      const contact = document.getElementById("contact-section");
      if (contact) {
        const rect = contact.getBoundingClientRect();
        const absTop = rect.top + window.scrollY;
        videoEndScroll = Math.max(1, absTop + contact.offsetHeight * 0.5 - window.innerHeight * 0.5);
      } else {
        videoEndScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      }
    };
    calcVideoEnd();
    window.addEventListener("load", calcVideoEnd, { once: true });
    window.addEventListener("resize", calcVideoEnd, { passive: true });

    const ro = new ResizeObserver(calcVideoEnd);
    ro.observe(document.body);

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!duration) return;

      const scrollY = window.scrollY;
      const progress = videoEndScroll > 0 ? Math.min(1, Math.max(0, scrollY / videoEndScroll)) : 0;
      const targetTime = progress * duration;

      // Damped interpolation toward scroll target
      currTime += (targetTime - currTime) * 0.24;
      if (Math.abs(targetTime - currTime) < 0.004) currTime = targetTime;

      // Intra-frame video (-g 1 -bf 0) seeks in <1ms in both directions
      if (!video.seeking && Math.abs(video.currentTime - currTime) > 0.016) {
        video.currentTime = Math.max(0, Math.min(duration - 0.001, currTime));
      }
    };

    const setup = () => {
      duration = video.duration || 1;
      const progress = videoEndScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / videoEndScroll)) : 0;
      currTime = progress * duration;
      video.pause();
      video.currentTime = currTime;
      raf = requestAnimationFrame(frame);
    };

    if (video.readyState >= 1) setup();
    else video.addEventListener("loadedmetadata", setup, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", calcVideoEnd);
    };
  }, [isMobile, mounted]);

  const SECTION_IMAGES = [
    { id: null, src: "/photo/hero.webp" },
    { id: "about-section", src: "/photo/about.webp" },
    { id: "work-section", src: "/photo/project.webp" },
    { id: "contact-section", src: "/photo/contact.webp" },
  ];

  const mobileLayersRef = useRef([]);

  useEffect(() => {
    if (!isMobile) return;
    const TRANSITION_ZONE = 0.35;

    const getIndex = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      for (let i = SECTION_IMAGES.length - 1; i >= 1; i--) {
        const el = document.getElementById(SECTION_IMAGES[i].id);
        if (el && scrollY + vh * 0.5 >= el.offsetTop) return i;
      }
      return 0;
    };

    const getProgress = (idx) => {
      const nextIdx = idx + 1;
      if (nextIdx >= SECTION_IMAGES.length) return 0;
      const nextEl = document.getElementById(SECTION_IMAGES[nextIdx].id);
      if (!nextEl) return 0;
      const sectionTop = nextEl.offsetTop;
      const zone = nextEl.offsetHeight * TRANSITION_ZONE;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const rel = scrollY + vh * 0.5 - (sectionTop - zone);
      return Math.max(0, Math.min(1, rel / zone));
    };

    let rafId = null;
    let lastIdx = 0;
    let lastProg = 0;

    const frame = () => {
      rafId = requestAnimationFrame(frame);
      const idx = getIndex();
      const prog = getProgress(idx);

      if (idx === lastIdx && Math.abs(prog - lastProg) < 0.001) return;
      lastIdx = idx;
      lastProg = prog;

      const layers = mobileLayersRef.current;
      if (!layers.length) return;

      const curLayer = layers[idx];
      const nxtLayer = layers[idx + 1];

      const lazyLoad = (l) => {
        if (l && !l.style.backgroundImage && l.dataset.bg) {
          l.style.backgroundImage = `url(${l.dataset.bg})`;
        }
      };
      if (curLayer) lazyLoad(curLayer);
      if (nxtLayer) lazyLoad(nxtLayer);

      layers.forEach((l, i) => {
        if (!l) return;
        if (i === idx) {
          l.style.transform = `translateY(${-(prog * 8)}%)`;
          l.style.opacity = `${1 - prog * 0.6}`;
          l.style.zIndex = "1";
        } else if (i === idx + 1 && nxtLayer) {
          l.style.transform = `translateY(${(1 - prog) * 100}%)`;
          l.style.opacity = `${0.4 + prog * 0.6}`;
          l.style.zIndex = "2";
        } else if (i < idx) {
          l.style.transform = "translateY(-8%)";
          l.style.opacity = "0";
          l.style.zIndex = "0";
        } else {
          l.style.transform = "translateY(100%)";
          l.style.opacity = "0";
          l.style.zIndex = "0";
        }
      });
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [isMobile, mounted]);

  if (!mounted) {
    return (
      <div className="fixed inset-0 z-0 bg-[#0a0a0a]">
        <div
          className="absolute inset-0 w-full h-full opacity-60"
          style={{
            backgroundImage: "url('/photo/hero.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
      </div>
    );
  }

  if (isMobile) {
    return (
      <div className="fixed inset-0 z-0 overflow-hidden bg-[#0a0a0a]">
        {SECTION_IMAGES.map((sec, i) => (
          <div
            key={sec.src}
            ref={(el) => {
              mobileLayersRef.current[i] = el;
              if (el && i === 0) el.style.backgroundImage = `url(${sec.src})`;
            }}
            className="absolute inset-0 w-full h-full"
            data-bg={sec.src}
            style={{
              backgroundSize: "cover",
              backgroundPosition: "center top",
              transform: i === 0 ? "translateY(0%)" : "translateY(100%)",
              opacity: i === 0 ? 1 : 0,
              willChange: "transform, opacity",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/45 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/10 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25 z-10" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0 bg-[#0a0a0a]">
      <video
        ref={videoRef}
        src="/videos/optimized-scrub.mp4"
        poster="/photo/hero.webp"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ willChange: "transform", transform: "translate3d(0,0,0)" }}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        suppressHydrationWarning
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
    </div>
  );
}
