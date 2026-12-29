/* StatsWall GSAP layer — mosaic cascade: tiles drop in diagonal waves,
   panels settle like grouted slabs. No-op if CDN fails / reduced motion. */
(function () {
  "use strict";
  if (!window.gsap) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  gsap.from(".hero-copy > *", { y: 26, opacity: 0, duration: .7, stagger: .09, ease: "back.out(1.6)" });
  gsap.from(".hero-number", { y: 34, rotation: 1.2, opacity: 0, duration: .8, ease: "back.out(1.4)", delay: .15 });
  gsap.from(".mini-wall i", { scale: 0, opacity: 0, duration: .35, ease: "back.out(2.2)",
    stagger: { each: .008, grid: [10, 10], from: "start" }, delay: .35 });
  gsap.from(".record", { y: 22, immediateRender: false, duration: .55, stagger: .08, ease: "back.out(1.7)",
    scrollTrigger: window.ScrollTrigger ? { trigger: ".records", start: "top 88%" } : undefined });

  if (window.ScrollTrigger) {
    gsap.from("#wallGrid .tile", { scale: .2, immediateRender: false, duration: .4, ease: "back.out(2)",
      stagger: { each: .01, grid: [10, 10], from: "start" },
      scrollTrigger: { trigger: "#wallGrid", start: "top 85%" } });
    gsap.utils.toArray(".panel, .finale-note").forEach(function (el) {
      gsap.from(el, { y: 36, immediateRender: false, duration: .7, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%" } });
    });
    gsap.from(".era", { x: -28, immediateRender: false, duration: .5, stagger: .07, ease: "power2.out",
      scrollTrigger: { trigger: "#eraList", start: "top 85%" } });
  }
})();
