"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import "./runway.css";
import {
  RUNWAY_CATALOG_JSON,
  RUNWAY_LOOKS,
  RUNWAY_PRODUCTS,
  RUNWAY_SECTION_ID,
} from "@/data/runway-catalog";
import { formatPrice, PRODUCTS, type Product } from "@/data/products";
import { useStore } from "@/context/store-context";

interface CatalogVariantMatch {
  item: (typeof RUNWAY_CATALOG_JSON.items)[number];
  variant: (typeof RUNWAY_CATALOG_JSON.items)[number]["variants"][number];
}

const RUNWAY_COLOR_MAP: Record<string, { name: string; hex: string }> = {
  "tatum-5-orbit-copy": { name: "Stone / Brown", hex: "#B5AFA8" },
  tshirt: { name: "Noir / Pink", hex: "#171718" },
  sweatshirt: { name: "Warm Sand", hex: "#D8D1C5" },
  "tatum-5-orbit": { name: "White / Crimson", hex: "#EAE8E4" },
  "hoodie-black": { name: "Noir Star", hex: "#141416" },
  "sweatshirt-plus": { name: "Forest Green", hex: "#1E4433" },
  hoodie: { name: "Heather Ash", hex: "#A8ACB2" },
  "air-jordan-12-retro-copy": { name: "Black / White", hex: "#18181B" },
};

function toStoreProductFromRunway(
  item: (typeof RUNWAY_CATALOG_JSON.items)[number],
): Product {
  const runwayMeta = RUNWAY_PRODUCTS[item.id];
  const colorMeta = RUNWAY_COLOR_MAP[item.id] ?? {
    name: "Runway Edition",
    hex: "#151413",
  };
  const isShoe = runwayMeta?.optionLegend === "Shoe size";
  return {
    id: `runway-${item.id}`,
    slug: `runway-${item.id}`,
    name: item.name,
    subtitle: runwayMeta?.vendor ?? item.type,
    category: isShoe ? "Jackets" : "Tops",
    styleCategories: isShoe ? ["Sportswear", "Casual"] : ["Casual", "Winter Wear"],
    price: item.price,
    tag: `$${item.price}`,
    colorName: colorMeta.name,
    colorHex: colorMeta.hex,
    colors: [colorMeta],
    sizes: item.sizes,
    description: `${item.name} from the Maison Vael × Nike Runway Try-the-Look capsule.`,
    details: [runwayMeta?.vendor ?? "Nike", "Runway Lookbook", "Verified Piece"],
    fabricCare: "See garment care label · Complimentary atelier returns.",
    image: item.image,
    isTransparentCutout: true,
    collectionId: "monolith",
    badge: "Runway",
    rating: 4.9,
    reviewCount: 64,
  };
}

const formatUsd = (amount: number) =>
  amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

const wrapMod = (n: number, m: number) => ((n % m) + m) % m;

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function getValidatedCatalog() {
  const data = RUNWAY_CATALOG_JSON;
  if (!data || !Array.isArray(data.items)) {
    throw new Error("The product list could not load.");
  }
  const byVariant = new Map<number, CatalogVariantMatch>();
  for (const item of data.items) {
    if (
      typeof item.id !== "string" ||
      typeof item.name !== "string" ||
      !Number.isFinite(item.price) ||
      item.price < 0 ||
      !Array.isArray(item.variants)
    ) {
      throw new Error("The product list is unavailable.");
    }
    for (const variant of item.variants) {
      if (
        !Number.isSafeInteger(variant.id) ||
        typeof variant.a !== "boolean" ||
        !Array.isArray(variant.o) ||
        !variant.o.every((val) => typeof val === "string")
      ) {
        throw new Error("The product list is unavailable.");
      }
      byVariant.set(variant.id, { item, variant });
    }
  }
  return { data, byVariant };
}

function mountRunwaySection(section: HTMLElement): () => void {
  const stage = section.querySelector<HTMLElement>("[data-rw-stage]");
  const actors = section.querySelector<HTMLElement>("[data-rw-actors]");
  const heroesWrap = section.querySelector<HTMLElement>("[data-rw-heroes]");
  const panel = section.querySelector<HTMLElement>(".rw__panel");
  const liveEl = section.querySelector<HTMLElement>("[data-rw-live]");
  const piecesEl = section.querySelector<HTMLElement>("[data-rw-pieces]");
  const ticks = Array.from(
    section.querySelectorAll<HTMLButtonElement>("[data-rw-tick]"),
  );
  const heroes = Array.from(
    section.querySelectorAll<HTMLElement>("[data-rw-hero]"),
  );
  const panels = Array.from(
    section.querySelectorAll<HTMLElement>("[data-rw-panel]"),
  );
  const autoBtn = section.querySelector<HTMLButtonElement>("[data-rw-auto]");
  const cursorEl = section.querySelector<HTMLElement>("[data-rw-cursor]");
  const lb = section.querySelector<HTMLElement>("[data-rw-lb]");
  const lbStage = section.querySelector<HTMLElement>("[data-rw-lb-stage]");
  const lbKicker = section.querySelector<HTMLElement>("[data-rw-lb-kicker]");
  const lbName = section.querySelector<HTMLElement>("[data-rw-lb-name]");
  const lbClose = section.querySelector<HTMLButtonElement>(
    "[data-rw-zoom-close]",
  );

  if (!stage || !actors || !heroesWrap || !panel) return () => {};

    const n = heroes.length; // 6 looks
    const N = n * Math.ceil(8 / n); // 12 bodies

    // Build clones 6..11 if not already cloned
    const originals = Array.from(
      actors.querySelectorAll<HTMLElement>("[data-rw-model]"),
    );
    const bodies: HTMLElement[] = [...originals];
    for (let a = originals.length; a < N; a++) {
      const srcNode = originals[a % n];
      const clone = srcNode.cloneNode(true) as HTMLElement;
      clone.setAttribute("data-rw-clone", "");
      clone.setAttribute("data-index", String(a));
      const img = clone.querySelector("img");
      if (img) img.setAttribute("loading", "lazy");
      actors.appendChild(clone);
      bodies.push(clone);
    }

    // Decode handler for model images
    const bindDecode = (img: HTMLImageElement) => {
      const reveal = () => img.classList.add("is-decoded");
      if (img.complete && img.naturalWidth > 0) {
        reveal();
        return;
      }
      if (typeof img.decode === "function") {
        img
          .decode()
          .then(reveal)
          .catch(() => {
            if (img.naturalWidth > 0) reveal();
          });
      }
      img.addEventListener("load", reveal, { once: true });
    };
    section
      .querySelectorAll<HTMLImageElement>("img[data-model-image]")
      .forEach(bindDecode);

    // Feet detection on same-origin probe images (cross-origin CDN hosts lack CORS headers)
    const probeFeet = () => {
      heroes.forEach((hero, lookIndex) => {
        const probeUrl = hero.getAttribute("data-probe");
        if (!probeUrl) return;
        try {
          if (new URL(probeUrl, window.location.href).origin !== window.location.origin) {
            return;
          }
        } catch {
          return;
        }
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          try {
            const w = 48;
            const h = Math.max(
              1,
              Math.round((img.naturalHeight / Math.max(1, img.naturalWidth)) * w),
            );
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            ctx.drawImage(img, 0, 0, w, h);
            const data = ctx.getImageData(0, 0, w, h).data;
            let lastRow = h - 1;
            let found = false;
            for (let y = h - 1; y >= 0 && !found; y--) {
              for (let x = 0; x < w; x++) {
                if (data[(y * w + x) * 4 + 3] > 40) {
                  lastRow = y;
                  found = true;
                  break;
                }
              }
            }
            const foot = clamp((h - 1 - lastRow) / h, 0, 0.4);
            const val = foot.toFixed(4);
            hero.style.setProperty("--rw-foot", val);
            bodies.forEach((b, idx) => {
              if (idx % n === lookIndex) {
                b.style.setProperty("--rw-foot", val);
              }
            });
          } catch {
            // Tainted canvas keeps offset 0
          }
        };
        img.src = probeUrl;
      });
    };
    probeFeet();

    // Feel & physics state
    const K = 95;
    const C = 2 * Math.sqrt(K);
    const startOffset = prefersReduced() ? 0 : 1.15;

    let index = 0;
    let target = 0;
    let cur = -startOffset;
    let vel = 0;
    let still = false;
    let visible = true;
    let revealed = false;
    let playing = false;
    let engaged = false;
    let panelHover = false;
    let zoomed = false;
    let dragging = false;
    let suppressClickUntil = 0;
    let playTimer: number | null = null;
    let rafId = 0;
    let lastTime = 0;
    let resizeTimer: number | null = null;
    let wheelAcc = 0;
    let wheelLockUntil = 0;
    let lastTouchTapTime = 0;

    // Classic body springs
    const classicBodies = bodies.map((_, a) => ({
      x: wrapMod(a, N) + startOffset,
      g: wrapMod(a, N) + startOffset,
      v: 0,
      prevGoal: wrapMod(a, N),
      from: wrapMod(a, N) + startOffset,
      trip: false,
    }));

    // Measure metrics
    let W = 1000;
    let H = 600;
    let phone = false;
    let modelH = 560;
    let fs = 1.08;
    let unit = 300;
    let storedVH = window.innerHeight;
    let lastWinW = window.innerWidth;
    const bodyWidths: number[] = bodies.map(() => 315);
    const lastBlur: string[] = bodies.map(() => "");

    // Sheet host (mobile bottom sheet)
    const sheetHost = document.createElement("div");
    sheetHost.className = "rw-sheet-host";
    const scrimBtn = document.createElement("button");
    scrimBtn.type = "button";
    scrimBtn.className = "rw__pick-scrim";
    scrimBtn.setAttribute("data-rw-pick-close", "");
    scrimBtn.tabIndex = -1;
    scrimBtn.setAttribute("aria-hidden", "true");
    sheetHost.appendChild(scrimBtn);

    let openSheetCard: HTMLElement | null = null;
    let openSheetOrigin: HTMLElement | null = null;
    let openSheetOpener: HTMLElement | null = null;

    const copyTokensToSheetHost = () => {
      const cs = getComputedStyle(section);
      const vars = [
        "--rw-panel",
        "--rw-text",
        "--rw-muted",
        "--rw-line",
        "--rw-accent",
        "--rw-on-accent",
        "--rw-btn-bg",
        "--rw-btn-fg",
        "--rw-btn-radius",
        "--rw-pill-radius",
        "--rw-bar-r",
        "--rw-thumb-radius",
        "--rw-pt-size",
        "--rw-price",
        "--rw-opt",
        "--rw-ease",
        "--rw-ease-sheet",
        "--rw-ease-spring",
      ];
      vars.forEach((v) =>
        sheetHost.style.setProperty(v, cs.getPropertyValue(v)),
      );
      sheetHost.style.fontFamily = cs.fontFamily;
      sheetHost.style.color = cs.color;
    };

    const dockPicker = (restoreFocus = false) => {
      if (!openSheetCard || !openSheetOrigin) return;
      const picker = sheetHost.querySelector<HTMLElement>("[data-rw-picker]");
      if (picker) {
        picker.hidden = true;
        openSheetOrigin.appendChild(picker);
      }
      openSheetCard.classList.remove("is-picking");
      const btn = openSheetCard.querySelector<HTMLButtonElement>("[data-rw-add]");
      if (btn) btn.setAttribute("aria-expanded", "false");
      sheetHost.classList.remove("is-open");
      sheetHost.remove();
      section.classList.remove("rw--picking");
      const openerToFocus = openSheetOpener;
      openSheetCard = null;
      openSheetOrigin = null;
      openSheetOpener = null;
      if (restoreFocus) openerToFocus?.focus();
    };

    const openMobilePicker = (card: HTMLElement) => {
      const picker = card.querySelector<HTMLElement>("[data-rw-picker]");
      if (!picker) return;
      if (openSheetCard && openSheetCard !== card) {
        dockPicker(false);
      }
      copyTokensToSheetHost();
      openSheetCard = card;
      openSheetOrigin = card;
      openSheetOpener = card.querySelector<HTMLButtonElement>("[data-rw-add]");
      card.classList.add("is-picking");
      openSheetOpener?.setAttribute("aria-expanded", "true");
      picker.hidden = false;
      sheetHost.appendChild(picker);
      document.body.appendChild(sheetHost);
      section.classList.add("rw--picking");
      requestAnimationFrame(() => sheetHost.classList.add("is-open"));
      const checked = picker.querySelector<HTMLInputElement>("input:checked");
      checked?.focus({ preventScroll: true });
    };

    const setStill = (val: boolean) => {
      if (still === val) return;
      still = val;
      section.classList.toggle("rw--still", val);
    };

    const getHeaderHeight = () => {
      const els = Array.from(
        document.querySelectorAll<HTMLElement>(
          ".shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar",
        ),
      );
      let sum = 0;
      for (const el of els) {
        if (el.contains(section)) continue;
        const rect = el.getBoundingClientRect();
        if (rect.height > 0 && getComputedStyle(el).display !== "none") {
          sum += rect.height;
        }
      }
      return sum;
    };

    const measure = () => {
      const winW = window.innerWidth;
      const winH = window.innerHeight;
      if (winW !== lastWinW || Math.abs(winH - storedVH) >= 160) {
        storedVH = winH;
        lastWinW = winW;
      }
      const nextPhone = winW <= 749;
      if (phone && !nextPhone) {
        dockPicker(false);
      }
      phone = nextPhone;

      if (phone) {
        const pct = clamp(109, 50, 120);
        const frameH = Math.round((storedVH * pct) / 100);
        section.style.setProperty("--rw-frame-h", `${frameH}px`);
      } else {
        const hh = getHeaderHeight();
        const frameH = Math.max(380, Math.round(winH - hh));
        section.style.setProperty("--rw-frame-h", `${frameH}px`);
      }

      const rect = stage.getBoundingClientRect();
      W = rect.width || 1;
      H = rect.height || 1;
      fs = phone ? 1 : 1.08;
      section.style.setProperty("--rw-fs", String(fs));

      if (phone) {
        modelH = Math.max(200, Math.round(H - 24 - 18));
        const hx = 0.3 * W;
        const hy = 22;
        stage.style.setProperty("--rw-hx", `${hx}px`);
        stage.style.setProperty("--rw-hy", `${hy}px`);
        section.style.setProperty("--rw-ax", "30%");
        unit = Math.max(90, W * 0.32 * 1.6);
      } else {
        modelH = Math.max(200, Math.round((H - 34 - 18) / 1.08));
        const hx = 0.5 * W;
        const hy = 34;
        stage.style.setProperty("--rw-hx", `${hx}px`);
        stage.style.setProperty("--rw-hy", `${hy}px`);
        section.style.setProperty("--rw-ax", "50%");
        unit = Math.max(120, 0.3 * W);
      }
      stage.style.setProperty("--rw-model-h", `${modelH}px`);

      bodies.forEach((b, i) => {
        bodyWidths[i] = b.offsetWidth || Math.round(modelH * 0.5625);
      });
    };

    const put = (
      a: number,
      x: number,
      bottom: number,
      scale: number,
      opacity: number,
      blur: number,
      z: number,
    ) => {
      const el = bodies[a];
      if (!el) return;
      const w = bodyWidths[a] || 300;
      let op = opacity;
      if (x + (w * scale) / 2 < -4 || x - (w * scale) / 2 > W + 4) {
        op = 0;
      }
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${(-bottom).toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      el.style.opacity = op.toFixed(3);
      el.style.zIndex = String(z);
      el.style.visibility = op < 0.01 ? "hidden" : "visible";
      el.style.pointerEvents = op < 0.5 ? "none" : "auto";
      const blurVal = blur <= 0.05 ? "" : `blur(${blur.toFixed(1)}px)`;
      if (lastBlur[a] !== blurVal) {
        lastBlur[a] = blurVal;
        el.style.filter = blurVal;
      }
    };

    const renderRing = () => {
      const cx = 0.5 * W;
      const R = 0.62 * W;
      const P = 1.65 * W;
      const floor = H - 34;
      const horizon = 0.36 * H;
      const stepAngle = (2 * Math.PI) / N;

      for (let a = 0; a < N; a++) {
        let phi = ((a - cur) * stepAngle) % (2 * Math.PI);
        if (phi > Math.PI) phi -= 2 * Math.PI;
        if (phi <= -Math.PI) phi += 2 * Math.PI;

        const z = R * (1 - Math.cos(phi));
        const persp = P / (P + z);
        const sl = Math.abs(phi) / stepAngle;
        const scale = persp * (1 + (fs - 1) * clamp(1 - sl, 0, 1));
        const x = cx + R * Math.sin(phi) * persp;
        const feet = horizon + (floor - horizon) * persp;
        const bottom = H - feet;
        const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
        let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
        if (still && sl < 0.02) {
          opacity = 0;
        }
        const zIdx = Math.round(scale * 1000);
        put(a, x, bottom, scale, opacity, blur, zIdx);
      }
    };

    const renderClassic = () => {
      const ax = 0.3;
      const ay = 22;
      const sx = 0.32;
      const sy = 22;
      const sr = 0.76;
      const ex = 0.55;
      const d = 4;

      for (let a = 0; a < N; a++) {
        const b = classicBodies[a];
        const goal = wrapMod(a - target, N);
        let k = b.x;
        let e = -1;

        if (b.trip) {
          const span = Math.abs(goal - b.from) || 1;
          const u = clamp(Math.abs(b.x - b.from) / span, 0, 1);
          if (goal > b.from) {
            if (u < 0.5) e = 2 * u * 1.4;
            else k = goal + 2 * (1 - u);
          } else {
            if (u < 0.5) k = b.from + 2 * u;
            else e = 2 * (1 - u) * 1.4;
          }
        } else if (k < 0) {
          e = Math.min(-k, 1.4);
        }

        if (e >= 0) {
          const x = W * (ax - ex * e);
          const bottom = ay - 22 * e;
          const scale = 1 + 0.14 * e;
          const opacity = Math.max(0, 1 - 1.05 * e);
          const blur = 4 * Math.min(e, 1);
          put(a, x, bottom, scale, opacity, blur, 1100);
        } else {
          const x = W * (ax + sx * k);
          const bottom = ay + sy * k;
          const scale = Math.pow(sr, k);
          let opacity =
            k <= d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (4 - k));
          if (still && Math.abs(k) < 0.02) {
            opacity = 0;
          }
          const blur = Math.min(0.9 * k, 3.2);
          const zIdx = 1000 - Math.round(10 * k);
          put(a, x, bottom, scale, opacity, blur, zIdx);
        }
      }
    };

    const renderAll = () => {
      if (phone) renderClassic();
      else renderRing();
    };

    const stepLoop = (now: number) => {
      rafId = 0;
      const dt = lastTime ? Math.min(0.034, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      let moving = false;

      if (phone) {
        const sub = 3;
        const h = dt / sub;
        for (let a = 0; a < N; a++) {
          const b = classicBodies[a];
          const goal = wrapMod(a - target, N);
          if (Math.abs(goal - b.prevGoal) > N / 2) {
            b.trip = true;
            b.from = b.x;
          }
          b.prevGoal = goal;

          if (prefersReduced()) {
            b.x = goal;
            b.g = goal;
            b.v = 0;
            b.trip = false;
            continue;
          }

          const tau = dragging
            ? 0.016
            : b.trip
              ? 0.1
              : 0.03 + 0.04 * Math.min(goal, 4);
          b.g += (goal - b.g) * (1 - Math.exp(-dt / tau));

          for (let s = 0; s < sub; s++) {
            const acc = -K * (b.x - b.g) - C * b.v;
            b.v += acc * h;
            b.x += b.v * h;
          }

          if (b.trip && Math.abs(b.x - goal) < 0.02) {
            b.trip = false;
          }

          if (
            Math.abs(b.x - goal) > 0.0006 ||
            Math.abs(b.v) > 0.0006 ||
            b.trip
          ) {
            moving = true;
          } else {
            b.x = goal;
            b.g = goal;
            b.v = 0;
          }
        }
        cur = target;
      } else {
        if (prefersReduced()) {
          cur = target;
          vel = 0;
        } else {
          const sub = 3;
          const h = dt / sub;
          for (let s = 0; s < sub; s++) {
            const acc = -K * (cur - target) - C * vel;
            vel += acc * h;
            cur += vel * h;
          }
          if (Math.abs(cur - target) <= 0.0005 && Math.abs(vel) <= 0.0005) {
            cur = target;
            vel = 0;
          } else {
            moving = true;
          }
        }
      }

      if (dragging) moving = true;
      setStill(!moving);
      renderAll();

      if (moving && visible && !document.hidden) {
        rafId = requestAnimationFrame(stepLoop);
      } else {
        lastTime = 0;
      }
    };

    const kick = () => {
      if (!visible || document.hidden) return;
      if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(stepLoop);
      }
    };

    // Hot linking
    const clearHot = () => {
      section
        .querySelectorAll(".is-hot")
        .forEach((el) => el.classList.remove("is-hot"));
    };

    const hot = (cardNum: number, scroll = false) => {
      clearHot();
      const activePanel = panels[index];
      const card = activePanel?.querySelector<HTMLElement>(
        `[data-rw-card="${cardNum}"]`,
      );
      if (card) card.classList.add("is-hot");

      const pinScope = zoomed && lb ? lb : heroes[index];
      const pin = pinScope?.querySelector<HTMLElement>(
        `[data-rw-pin="${cardNum}"]`,
      );
      if (pin) pin.classList.add("is-hot");

      if (scroll && card && activePanel) {
        const list = activePanel.querySelector<HTMLElement>(".rw__items");
        const behavior: ScrollBehavior = prefersReduced() ? "auto" : "smooth";
        if (list) {
          if (list.scrollWidth > list.clientWidth + 2) {
            const left =
              card.getBoundingClientRect().left -
              list.getBoundingClientRect().left +
              list.scrollLeft -
              20;
            list.scrollTo({ left, behavior });
          } else if (list.scrollHeight > list.clientHeight + 2) {
            const top = card.offsetTop - list.offsetTop - 12;
            list.scrollTo({ top, behavior });
          } else {
            const cr = card.getBoundingClientRect();
            if (cr.top < 0 || cr.bottom > window.innerHeight - 140) {
              window.scrollBy({
                top: cr.top - 0.3 * window.innerHeight,
                behavior,
              });
            }
          }
        }
      }
    };

    // Popup (View look)
    const closePopup = () => {
      if (!zoomed) return;
      const hero = heroes[index];
      const heroFig = hero?.querySelector<HTMLElement>(".rw__figure");
      const lbModel = lbStage?.querySelector<HTMLElement>(".rw__lb-model");
      const lbFig = lbModel?.querySelector<HTMLElement>(".rw__figure");

      if (!prefersReduced() && lbModel && lbFig && heroFig) {
        const a = heroFig.getBoundingClientRect();
        const b = lbFig.getBoundingClientRect();
        if (b.height > 0 && a.height > 0) {
          lbModel.style.transformOrigin = "0 100%";
          lbModel.style.transform = `translate3d(${(a.left - b.left).toFixed(2)}px, ${(a.bottom - b.bottom).toFixed(2)}px, 0) scale(${(a.height / b.height).toFixed(4)})`;
        }
      }

      zoomed = false;
      section.classList.remove("rw--zoom");
      lb?.setAttribute("aria-hidden", "true");
      clearHot();

      if (lb && lb.contains(document.activeElement)) {
        stage.focus({ preventScroll: true });
      }

      window.setTimeout(
        () => {
          if (!zoomed && lbStage) lbStage.innerHTML = "";
        },
        prefersReduced() ? 0 : 950,
      );
      restartBar();
    };

    const openPopup = () => {
      if (zoomed || !lb || !lbStage) return;
      engage();
      clearHot();

      const hero = heroes[index];
      const heroMorph = hero?.querySelector<HTMLElement>(".rw__morph");
      const heroFig = hero?.querySelector<HTMLElement>(".rw__figure");
      if (!hero || !heroMorph || !heroFig) return;

      const stageRect = lbStage.getBoundingClientRect();
      const h = Math.max(
        160,
        Math.min(stageRect.height, stageRect.width / 0.5625),
      );
      const wrapper = document.createElement("div");
      wrapper.className = "rw__lb-model";
      wrapper.style.setProperty("--rw-model-h", `${Math.round(h)}px`);
      const foot = hero.style.getPropertyValue("--rw-foot");
      if (foot) wrapper.style.setProperty("--rw-foot", foot);

      const clonedShadow = heroMorph
        .querySelector(".rw__shadow")
        ?.cloneNode(true);
      const clonedFigure = heroFig.cloneNode(true) as HTMLElement;
      clonedFigure.querySelector("[data-rw-zoom]")?.remove();
      clonedFigure
        .querySelectorAll<HTMLButtonElement>("[data-rw-pin]")
        .forEach((p) => {
          p.tabIndex = 0;
        });
      clonedFigure
        .querySelectorAll<HTMLImageElement>("img")
        .forEach((im) => {
          im.setAttribute("loading", "eager");
          im.setAttribute("sizes", `${Math.round(h * 0.5625)}px`);
          im.classList.add("is-decoded");
        });

      if (clonedShadow) wrapper.appendChild(clonedShadow);
      wrapper.appendChild(clonedFigure);

      lbStage.innerHTML = "";
      lbStage.appendChild(wrapper);

      const word = lb.getAttribute("data-word") || "Look";
      if (lbKicker) {
        lbKicker.textContent = `${word} ${String(index + 1).padStart(2, "0")}`;
      }
      if (lbName) {
        lbName.textContent = hero.getAttribute("data-name") || "";
      }

      zoomed = true;
      section.classList.add("rw--zoom");
      lb.setAttribute("aria-hidden", "false");

      if (!prefersReduced()) {
        const a = heroFig.getBoundingClientRect();
        const b = clonedFigure.getBoundingClientRect();
        if (b.height > 0 && a.height > 0) {
          wrapper.style.transition = "none";
          wrapper.style.transformOrigin = "0 100%";
          wrapper.style.transform = `translate3d(${(a.left - b.left).toFixed(2)}px, ${(a.bottom - b.bottom).toFixed(2)}px, 0) scale(${(a.height / b.height).toFixed(4)})`;
          void wrapper.offsetHeight;
          wrapper.style.transition = "";
          wrapper.style.transform = "";
        }
      }

      lbClose?.focus({ preventScroll: true });
    };

    // Autoplay bar & timer
    const restartBar = () => {
      if (playTimer) {
        window.clearTimeout(playTimer);
        playTimer = null;
      }
      ticks.forEach((t) => t.classList.remove("is-run"));
      if (!playing) return;
      const currentTick = ticks[index];
      if (currentTick) {
        void currentTick.offsetWidth;
        currentTick.classList.add("is-run");
      }
      const speed = Number(section.getAttribute("data-speed")) || 5000;
      playTimer = window.setTimeout(() => {
        if (
          playing &&
          visible &&
          !dragging &&
          !document.hidden &&
          !panelHover &&
          !zoomed &&
          !engaged
        ) {
          next();
        } else {
          restartBar();
        }
      }, speed);
    };

    const play = (val: boolean) => {
      playing = val;
      section.classList.toggle("is-playing", val);
      autoBtn?.setAttribute("aria-pressed", val ? "true" : "false");
      restartBar();
    };

    const engage = () => {
      if (engaged) return;
      engaged = true;
      play(false);
    };

    // Index update
    const syncBodyAccessibility = () => {
      bodies.forEach((b, a) => {
        let k: number;
        if (phone) {
          k = wrapMod(a - index, N);
        } else {
          k = wrapMod(a - index, N);
          if (k > N / 2) k -= N;
        }
        const hit = b.querySelector<HTMLButtonElement>("[data-rw-go]");
        const reachable = phone ? k > 0 && k <= 3 : k !== 0 && Math.abs(k) <= 2;
        if (reachable) {
          b.removeAttribute("aria-hidden");
          if (hit) hit.tabIndex = 0;
        } else {
          b.setAttribute("aria-hidden", "true");
          if (hit) hit.tabIndex = -1;
        }
      });
    };

    const setIndex = (nextIdx: number, silent = false) => {
      const normalized = wrapMod(nextIdx, n);
      const changed = normalized !== index;
      index = normalized;

      syncBodyAccessibility();
      section.dispatchEvent(
        new CustomEvent("runway:index-change", { detail: { index: normalized } }),
      );

      if (!changed && !silent) {
        kick();
        return;
      }

      if (!silent) {
        closePopup();
        if (phone) dockPicker(false);
      }

      section.style.setProperty("--rw-progress", ((index + 1) / n).toFixed(3));

      heroes.forEach((h, i) => {
        const isOn = i === index;
        const wasOn = h.classList.contains("is-on");
        h.classList.toggle("is-on", isOn);
        h.classList.toggle("was", !isOn && wasOn);
        h.setAttribute("aria-hidden", isOn ? "false" : "true");
        const zoomBtn = h.querySelector<HTMLButtonElement>("[data-rw-zoom]");
        if (zoomBtn) zoomBtn.tabIndex = isOn ? 0 : -1;
      });

      if (!silent && !prefersReduced()) {
        stage.classList.remove("is-sweep");
        void stage.offsetWidth;
        stage.classList.add("is-sweep");
      }

      const activeHero = heroes[index];
      if (!silent && liveEl && activeHero) {
        liveEl.textContent = activeHero.getAttribute("data-label") || "";
      }

      ticks.forEach((t, i) => {
        t.setAttribute("aria-current", i === index ? "true" : "false");
        t.classList.toggle("is-past", i < index);
      });

      panels.forEach((p, i) => {
        p.hidden = i !== index;
        if (!silent) p.classList.remove("is-in");
      });

      const activePanel = panels[index];
      if (!silent && activePanel) {
        void activePanel.offsetWidth;
        activePanel.classList.add("is-in");
      }

      const tpl = activePanel?.querySelector<HTMLTemplateElement>(
        "template[data-rw-pieces-text]",
      );
      const nextPiecesText =
        activePanel?.getAttribute("data-pieces-text") ||
        tpl?.content?.textContent ||
        tpl?.textContent ||
        "3 pieces";
      if (piecesEl) {
        piecesEl.textContent = nextPiecesText;
        if (!silent) {
          piecesEl.classList.remove("is-swap");
          void piecesEl.offsetWidth;
          piecesEl.classList.add("is-swap");
        }
      }

      if (!silent) {
        clearHot();
        restartBar();
      }
      kick();
    };

    const moveTo = (T: number) => {
      target = T;
      setStill(false);
      setIndex(T);
    };

    const next = () => moveTo(Math.round(target) + 1);
    const prev = () => moveTo(Math.round(target) - 1);
    const go = (i: number) => {
      let d = wrapMod(i - index, n);
      if (d > n / 2) d -= n;
      moveTo(Math.round(target) + d);
    };

    // Variant picker logic
    const syncPicker = (card: HTMLElement, markTouched = false) => {
      const picker =
        card.querySelector<HTMLElement>("[data-rw-picker]") ||
        (openSheetCard === card
          ? sheetHost.querySelector<HTMLElement>("[data-rw-picker]")
          : null);
      if (!picker) return;
      const script = picker.querySelector<HTMLScriptElement>(
        "script[data-rw-variants]",
      );
      if (!script) return;
      let variants: { id: number; a: boolean; o: string[] }[] = [];
      try {
        variants = JSON.parse(script.textContent || "[]");
      } catch {
        return;
      }

      const checked = picker.querySelector<HTMLInputElement>(
        'input[data-rw-option="0"]:checked',
      );
      const val = checked?.value;
      const match = variants.find((v) => v.o[0] === val);

      picker.querySelectorAll<HTMLElement>(".rw__pill").forEach((pill) => {
        const input = pill.querySelector<HTMLInputElement>("input");
        const vMatch = variants.find((v) => v.o[0] === input?.value);
        pill.classList.toggle("is-unavailable", !vMatch?.a);
      });

      const confirmBtn =
        picker.querySelector<HTMLButtonElement>("[data-rw-confirm]");
      const confirmLabel =
        picker.querySelector<HTMLElement>("[data-rw-confirm-label]");
      const soldOutText =
        section.getAttribute("data-msg-soldout") || "Sold out";

      if (match && match.a) {
        card.dataset.selected = String(match.id);
        if (confirmBtn) confirmBtn.disabled = false;
        if (confirmLabel) {
          confirmLabel.textContent =
            confirmLabel.getAttribute("data-add") || "Add to bag";
        }
      } else {
        delete card.dataset.selected;
        if (confirmBtn) confirmBtn.disabled = true;
        if (confirmLabel) confirmLabel.textContent = soldOutText;
      }

      if (markTouched) {
        card.dataset.touched = "1";
      }
    };

    // Initialize selected variant on every card
    section
      .querySelectorAll<HTMLElement>("[data-rw-card]")
      .forEach((card) => syncPicker(card, false));

    // Bag integration via custom event bridged to React Bag Dialog
    const dispatchBagAdd = (
      items: { id: number; quantity: number }[],
    ): Promise<void> => {
      return new Promise((resolve, reject) => {
        const event = new CustomEvent("runway:add-to-bag", {
          detail: { items, resolve, reject },
          bubbles: true,
        });
        section.dispatchEvent(event);
      });
    };

    const markAdded = (card: HTMLElement) => {
      card.classList.remove("is-loading", "is-picking");
      card.classList.add("is-added");
      const addBtn = card.querySelector<HTMLButtonElement>("[data-rw-add]");
      if (addBtn) {
        const addedLabel = addBtn.getAttribute("data-added-label");
        if (addedLabel) addBtn.setAttribute("aria-label", addedLabel);
        addBtn.removeAttribute("aria-expanded");
      }
      if (openSheetCard === card) {
        dockPicker(false);
      } else {
        const picker = card.querySelector<HTMLElement>("[data-rw-picker]");
        if (picker) picker.hidden = true;
      }
      if (
        phone &&
        !prefersReduced() &&
        typeof navigator.vibrate === "function"
      ) {
        try {
          navigator.vibrate(12);
        } catch {
          // Ignore vibration error
        }
      }

      // Check look completion
      const lookPanel = card.closest<HTMLElement>("[data-rw-panel]");
      if (lookPanel) {
        const cards = Array.from(
          lookPanel.querySelectorAll<HTMLElement>("[data-rw-card]"),
        );
        if (
          cards.length >= 2 &&
          cards.every((c) => c.classList.contains("is-added"))
        ) {
          lookPanel.classList.add("is-complete");
          const msgEl = lookPanel.querySelector<HTMLElement>("[data-rw-msg]");
          if (msgEl) msgEl.textContent = "";
        }
      }
    };

    const handleConfirmCard = async (card: HTMLElement) => {
      if (
        card.classList.contains("is-added") ||
        card.classList.contains("is-loading")
      ) {
        return;
      }
      syncPicker(card, true);
      const selectedId = Number(card.dataset.selected);
      if (!Number.isSafeInteger(selectedId)) return;

      const lookPanel = card.closest<HTMLElement>("[data-rw-panel]");
      const msgEl = lookPanel?.querySelector<HTMLElement>("[data-rw-msg]");
      if (msgEl) msgEl.textContent = "";

      card.classList.add("is-loading");
      try {
        await dispatchBagAdd([{ id: selectedId, quantity: 1 }]);
        markAdded(card);
      } catch (err) {
        card.classList.remove("is-loading");
        if (msgEl) {
          msgEl.textContent =
            err instanceof Error
              ? err.message
              : section.getAttribute("data-msg-error") ||
                "Couldn’t add to bag. Please try again.";
        }
      }
    };

    const handleAddFullLook = async (cta: HTMLButtonElement) => {
      const lookPanel = cta.closest<HTMLElement>("[data-rw-panel]");
      if (
        !lookPanel ||
        lookPanel.classList.contains("is-complete") ||
        cta.classList.contains("is-loading")
      ) {
        return;
      }
      const msgEl = lookPanel.querySelector<HTMLElement>("[data-rw-msg]");
      if (msgEl) msgEl.textContent = "";

      const cards = Array.from(
        lookPanel.querySelectorAll<HTMLElement>("[data-rw-card]"),
      ).filter((c) => !c.classList.contains("is-added"));

      const ready: HTMLElement[] = [];
      const pending: HTMLElement[] = [];
      for (const c of cards) {
        if (c.dataset.touched === "1" && c.dataset.selected) {
          ready.push(c);
        } else {
          pending.push(c);
        }
      }

      if (ready.length > 0) {
        cta.classList.add("is-loading");
        ready.forEach((c) => c.classList.add("is-loading"));
        try {
          const payload = ready.map((c) => ({
            id: Number(c.dataset.selected),
            quantity: 1,
          }));
          await dispatchBagAdd(payload);
          ready.forEach(markAdded);
        } catch (err) {
          ready.forEach((c) => c.classList.remove("is-loading"));
          if (msgEl) {
            msgEl.textContent =
              err instanceof Error
                ? err.message
                : section.getAttribute("data-msg-error") ||
                  "Couldn’t add to bag. Please try again.";
          }
        } finally {
          cta.classList.remove("is-loading");
        }
      }

      if (pending.length > 0) {
        if (phone) {
          openMobilePicker(pending[0]);
        } else {
          pending.forEach((c) => {
            const picker = c.querySelector<HTMLElement>("[data-rw-picker]");
            const btn = c.querySelector<HTMLButtonElement>("[data-rw-add]");
            if (picker) picker.hidden = false;
            c.classList.add("is-picking");
            btn?.setAttribute("aria-expanded", "true");
          });
          pending[0].scrollIntoView({
            behavior: prefersReduced() ? "auto" : "smooth",
            block: "nearest",
          });
        }
        if (msgEl) {
          const tpl =
            section.getAttribute("data-msg-choose") ||
            "Pick a size for: [items]";
          const titles = pending
            .map((c) => c.getAttribute("data-title") || "")
            .filter(Boolean)
            .join(", ");
          msgEl.textContent = tpl.replace("[items]", titles);
        }
      }
    };

    // Delegated click handler (priority order per Section 9.2)
    const handleDelegatedClick = (e: Event) => {
      const targetEl = e.target as HTMLElement | null;
      if (!targetEl) return;

      if (targetEl.closest("[data-rw-pick-close]")) {
        dockPicker(true);
        return;
      }

      if (targetEl.closest("[data-rw-zoom-close]")) {
        closePopup();
        return;
      }

      if (
        zoomed &&
        targetEl.closest("[data-rw-lb]") &&
        !targetEl.closest(".rw__lb-model") &&
        !targetEl.closest(".rw__lb-top")
      ) {
        closePopup();
        return;
      }

      if (targetEl.closest("[data-rw-zoom]")) {
        openPopup();
        return;
      }

      if (targetEl.closest("[data-rw-next]")) {
        next();
        return;
      }

      if (targetEl.closest("[data-rw-prev]")) {
        prev();
        return;
      }

      const tickBtn = targetEl.closest<HTMLElement>("[data-rw-tick]");
      if (tickBtn) {
        go(Number(tickBtn.getAttribute("data-rw-tick")) || 0);
        return;
      }

      if (targetEl.closest("[data-rw-auto]")) {
        if (!playing) engaged = false;
        play(!playing);
        return;
      }

      const pinBtn = targetEl.closest<HTMLElement>("[data-rw-pin]");
      if (pinBtn) {
        engage();
        const pinNum = Number(pinBtn.getAttribute("data-rw-pin")) || 1;
        hot(pinNum, true);
        return;
      }

      const goBtn = targetEl.closest<HTMLElement>("[data-rw-go]");
      if (goBtn) {
        const a = Number(goBtn.getAttribute("data-rw-go"));
        let k: number;
        if (phone) {
          k = wrapMod(a - index, N);
        } else {
          k = wrapMod(a - index, N);
          if (k > N / 2) k -= N;
        }
        if (k === 0) {
          openPopup();
        } else if (Math.abs(k) < 6) {
          moveTo(Math.round(target) + k);
        }
        return;
      }

      const confirmBtn = targetEl.closest<HTMLElement>("[data-rw-confirm]");
      if (confirmBtn) {
        const card =
          confirmBtn.closest<HTMLElement>("[data-rw-card]") || openSheetCard;
        if (card) {
          engage();
          void handleConfirmCard(card);
        }
        return;
      }

      const addBtn = targetEl.closest<HTMLElement>("[data-rw-add]");
      if (addBtn) {
        const card = addBtn.closest<HTMLElement>("[data-rw-card]");
        if (!card || card.classList.contains("is-added")) return;
        engage();
        if (phone) {
          if (openSheetCard === card) dockPicker(true);
          else openMobilePicker(card);
        } else {
          const picker = card.querySelector<HTMLElement>("[data-rw-picker]");
          if (!picker) return;
          const opening = picker.hidden;
          picker.hidden = !opening;
          card.classList.toggle("is-picking", opening);
          addBtn.setAttribute("aria-expanded", opening ? "true" : "false");
          if (opening) {
            const checked =
              picker.querySelector<HTMLInputElement>("input:checked");
            checked?.focus({ preventScroll: true });
            card.scrollIntoView({
              behavior: prefersReduced() ? "auto" : "smooth",
              block: "nearest",
            });
          }
        }
        return;
      }

      const ctaBtn = targetEl.closest<HTMLButtonElement>("[data-rw-all]");
      if (ctaBtn) {
        engage();
        void handleAddFullLook(ctaBtn);
      }
    };

    const onSectionClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && panel.contains(t) && t.closest("button, a, input, select, label")) {
        engage();
      }
      handleDelegatedClick(e);
    };

    const onOptionChange = (e: Event) => {
      const targetInput = e.target as HTMLElement | null;
      if (!targetInput?.matches('input[data-rw-option="0"]')) return;
      const card =
        targetInput.closest<HTMLElement>("[data-rw-card]") || openSheetCard;
      if (card) {
        engage();
        syncPicker(card, true);
      }
    };

    // Custom cursor
    const fineHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (fineHover && cursorEl) {
      section.classList.add("rw--cursor");
    } else {
      cursorEl?.remove();
    }

    let cursorX = 0;
    let cursorY = 0;
    let cursorTX = 0;
    let cursorTY = 0;
    let cursorOn = false;
    let cursorRaf = 0;

    const tickCursor = () => {
      cursorRaf = 0;
      const factor = prefersReduced() ? 1 : 0.18;
      cursorX += (cursorTX - cursorX) * factor;
      cursorY += (cursorTY - cursorY) * factor;
      if (cursorEl) {
        cursorEl.style.transform = `translate3d(${cursorX.toFixed(1)}px, ${cursorY.toFixed(1)}px, 0)`;
      }
      if (
        Math.abs(cursorTX - cursorX) > 0.2 ||
        Math.abs(cursorTY - cursorY) > 0.2
      ) {
        cursorRaf = requestAnimationFrame(tickCursor);
      }
    };

    // Pointer drag / swipe
    let dragId = -1;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartTarget = 0;
    let dragAbandoned = false;
    const samples: { x: number; time: number }[] = [];

    const onStagePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (zoomed) return;
      dragId = e.pointerId;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragStartTarget = target;
      dragAbandoned = false;
      samples.length = 0;
      samples.push({ x: e.clientX, time: performance.now() });
    };

    const onStagePointerMove = (e: PointerEvent) => {
      if (fineHover && cursorEl && e.pointerType === "mouse") {
        const sr = stage.getBoundingClientRect();
        cursorTX = e.clientX - sr.left;
        cursorTY = e.clientY - sr.top;
        if (!cursorOn) {
          cursorOn = true;
          cursorX = cursorTX;
          cursorY = cursorTY;
          cursorEl.style.transform = `translate3d(${cursorX.toFixed(1)}px, ${cursorY.toFixed(1)}px, 0)`;
          cursorEl.classList.add("is-on");
        } else if (!cursorRaf) {
          cursorRaf = requestAnimationFrame(tickCursor);
        }
        const under = e.target as HTMLElement | null;
        cursorEl.classList.toggle(
          "is-view",
          !dragging && !!under?.closest("[data-rw-zoom]"),
        );
        cursorEl.classList.toggle(
          "is-link",
          !dragging &&
            !!(
              under?.closest("[data-rw-pin]") || under?.closest("[data-rw-go]")
            ),
        );
      }

      if (dragId !== e.pointerId || dragAbandoned) return;
      if (e.pointerType === "mouse" && e.buttons === 0) {
        finishDrag(e);
        return;
      }

      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;

      if (!dragging) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          dragAbandoned = true;
          dragId = -1;
          return;
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
          dragging = true;
          section.classList.add("is-dragging");
          setStill(false);
          try {
            stage.setPointerCapture(e.pointerId);
          } catch {
            // Ignore
          }
        }
      }

      if (dragging) {
        const now = performance.now();
        samples.push({ x: e.clientX, time: now });
        if (samples.length > 6) samples.shift();
        target = dragStartTarget - dx / unit;
        kick();
      }
    };

    const finishDrag = (e: PointerEvent) => {
      if (dragId !== e.pointerId) return;
      dragId = -1;
      if (!dragging) {
        if (e.pointerType === "touch") {
          const hitHero = (e.target as HTMLElement | null)?.closest(
            "[data-rw-zoom]",
          );
          if (hitHero && performance.now() - lastTouchTapTime < 450) {
            openPopup();
          }
          lastTouchTapTime = performance.now();
        }
        return;
      }

      dragging = false;
      section.classList.remove("is-dragging");
      try {
        if (stage.hasPointerCapture(e.pointerId)) {
          stage.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }
      suppressClickUntil = performance.now() + 60;

      const dx = e.clientX - dragStartX;
      const firstSample = samples[0];
      const lastSample = samples[samples.length - 1];
      const vx =
        firstSample && lastSample && lastSample.time > firstSample.time
          ? (lastSample.x - firstSample.x) / (lastSample.time - firstSample.time)
          : 0;
      const from = Math.round(dragStartTarget);

      if (phone) {
        if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
          moveTo(from + -(dx > 0 ? 1 : -1));
        } else {
          moveTo(from);
        }
      } else {
        let i = Math.round(target + (-vx * 160) / unit);
        if (i === from && Math.abs(vx) > 0.3) {
          i = from + (vx < 0 ? 1 : -1);
        }
        i = clamp(i, from - 2, from + 2);
        moveTo(i);
      }
    };

    const onStagePointerLeave = () => {
      cursorOn = false;
      if (cursorEl) {
        cursorEl.classList.remove("is-on", "is-link", "is-view");
      }
    };

    const onStageCaptureClick = (e: MouseEvent) => {
      if (performance.now() < suppressClickUntil) {
        e.stopPropagation();
        e.preventDefault();
      }
    };

    const onStageWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = performance.now();
      if (now < wheelLockUntil) return;
      wheelAcc += e.deltaX;
      if (Math.abs(wheelAcc) > 45) {
        if (wheelAcc > 0) next();
        else prev();
        wheelAcc = 0;
        wheelLockUntil = now + 520;
      }
    };

    const onSectionKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openSheetCard) {
          dockPicker(true);
          return;
        }
        if (zoomed) {
          closePopup();
        }
        return;
      }
      if (document.activeElement === stage) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          next();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          prev();
        }
      }
    };

    const onPanelPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-rw-card]",
      );
      if (card) {
        hot(Number(card.getAttribute("data-rw-card")) || 1, false);
      }
    };

    const onPanelPointerOut = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-rw-card]",
      );
      const rel = e.relatedTarget as Node | null;
      if (card && (!rel || !card.contains(rel))) {
        clearHot();
      }
    };

    const onPanelEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      panelHover = true;
      restartBar();
    };

    const onPanelLeave = () => {
      panelHover = false;
      restartBar();
    };

    // Observers
    const visIO = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) {
          kick();
          restartBar();
        }
      },
      { threshold: 0 },
    );
    visIO.observe(section);

    // Intro reveal
    section.classList.add("rw--js");
    const revealNow = () => {
      if (revealed) return;
      revealed = true;
      section.classList.add("is-revealed");
    };
    let revealIO: IntersectionObserver | null = null;
    if (prefersReduced()) {
      revealNow();
    } else {
      revealIO = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            requestAnimationFrame(() => requestAnimationFrame(revealNow));
            revealIO?.disconnect();
          }
        },
        { threshold: 0, rootMargin: "0px 0px -22% 0px" },
      );
      revealIO.observe(section);
    }

    const stageRO = new ResizeObserver(() => {
      measure();
      renderAll();
    });
    stageRO.observe(stage);

    const onWinResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        measure();
        renderAll();
      }, 120);
    };

    const onVisChange = () => {
      if (!document.hidden) {
        kick();
        restartBar();
      }
    };

    const onSheetKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openSheetCard) {
        dockPicker(true);
      }
    };

    const onExternalGo = (e: Event) => {
      const idx = Number((e as CustomEvent<{ index: number }>).detail?.index);
      if (!Number.isFinite(idx)) return;
      engaged = true;
      play(false);
      go(wrapMod(idx, n));
    };

    // Bind events
    section.addEventListener("runway:go", onExternalGo);
    section.addEventListener("click", onSectionClick);
    section.addEventListener("change", onOptionChange);
    section.addEventListener("keydown", onSectionKeyDown);
    sheetHost.addEventListener("click", handleDelegatedClick);
    sheetHost.addEventListener("change", onOptionChange);
    sheetHost.addEventListener("keydown", onSheetKey);
    stage.addEventListener("pointerdown", onStagePointerDown);
    stage.addEventListener("pointermove", onStagePointerMove);
    stage.addEventListener("pointerup", finishDrag);
    stage.addEventListener("pointercancel", finishDrag);
    stage.addEventListener("pointerleave", onStagePointerLeave);
    stage.addEventListener("click", onStageCaptureClick, true);
    stage.addEventListener("wheel", onStageWheel, { passive: false });
    panel.addEventListener("pointerover", onPanelPointerOver);
    panel.addEventListener("pointerout", onPanelPointerOut);
    panel.addEventListener("pointerenter", onPanelEnter);
    panel.addEventListener("pointerleave", onPanelLeave);
    window.addEventListener("resize", onWinResize);
    document.addEventListener("visibilitychange", onVisChange);

    // Initialize layout & start autoplay
    measure();
    setIndex(0, true);
    if (!prefersReduced() && section.getAttribute("data-autoplay") === "true") {
      play(true);
    } else {
      cur = 0;
      setStill(true);
      renderAll();
    }

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(cursorRaf);
      if (playTimer) window.clearTimeout(playTimer);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      visIO.disconnect();
      revealIO?.disconnect();
      stageRO.disconnect();
      section.removeEventListener("runway:go", onExternalGo);
      section.removeEventListener("click", onSectionClick);
      section.removeEventListener("change", onOptionChange);
      section.removeEventListener("keydown", onSectionKeyDown);
      sheetHost.removeEventListener("click", handleDelegatedClick);
      sheetHost.removeEventListener("change", onOptionChange);
      sheetHost.removeEventListener("keydown", onSheetKey);
      stage.removeEventListener("pointerdown", onStagePointerDown);
      stage.removeEventListener("pointermove", onStagePointerMove);
      stage.removeEventListener("pointerup", finishDrag);
      stage.removeEventListener("pointercancel", finishDrag);
      stage.removeEventListener("pointerleave", onStagePointerLeave);
      stage.removeEventListener("click", onStageCaptureClick, true);
      stage.removeEventListener("wheel", onStageWheel);
      panel.removeEventListener("pointerover", onPanelPointerOver);
      panel.removeEventListener("pointerout", onPanelPointerOut);
      panel.removeEventListener("pointerenter", onPanelEnter);
      panel.removeEventListener("pointerleave", onPanelLeave);
      window.removeEventListener("resize", onWinResize);
      document.removeEventListener("visibilitychange", onVisChange);
      dockPicker(false);
      sheetHost.remove();
    };
}

function registerRunwayElement() {
  if (typeof window === "undefined" || customElements.get("runway-section")) {
    return;
  }
  class RunwaySectionElement extends HTMLElement {
    private cleanup: (() => void) | null = null;
    private initialized = false;

    connectedCallback() {
      if (this.initialized) return;
      this.initialized = true;
      this.cleanup = mountRunwaySection(this);
    }

    disconnectedCallback() {
      this.cleanup?.();
      this.cleanup = null;
      this.initialized = false;
    }
  }
  customElements.define("runway-section", RunwaySectionElement);
}

export function TryTheLookRunway() {
  const {
    cartCount,
    setCartOpen,
    tryOnProduct,
    tryOnSize,
    setTryOnSize,
    tryOnColor,
    setTryOnColor,
    tryOnRunwayLookIndex,
    setTryOnRunwayLookIndex,
    triggerTryOn,
    clearTryOn,
    addToCart,
    addItemsToCart,
    startShopNow,
  } = useStore();

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const [activeLookIdx, setActiveLookIdx] = React.useState(0);
  const [tryOnQty, setTryOnQty] = React.useState(1);
  const [overlayOnModel, setOverlayOnModel] = React.useState(true);

  const catalog = React.useMemo(() => getValidatedCatalog(), []);

  // Sync Runway ring when Try Me Out selects an outfit or look index
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || !tryOnProduct) return;
    el.dispatchEvent(
      new CustomEvent("runway:go", { detail: { index: tryOnRunwayLookIndex } }),
    );
  }, [tryOnProduct, tryOnRunwayLookIndex]);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onIndexChange = (e: Event) => {
      const idx = (e as CustomEvent<{ index: number }>).detail?.index;
      if (typeof idx === "number") {
        setActiveLookIdx(idx);
      }
    };
    el.addEventListener("runway:index-change", onIndexChange);
    return () => el.removeEventListener("runway:index-change", onIndexChange);
  }, []);

  const cycleTryOnOutfit = React.useCallback(
    (delta: number) => {
      const pool = PRODUCTS;
      const currentIdx = tryOnProduct
        ? pool.findIndex((p) => p.id === tryOnProduct.id)
        : -1;
      const nextIdx =
        currentIdx < 0
          ? 0
          : (currentIdx + delta + pool.length) % pool.length;
      const nextProduct: Product = pool[nextIdx] ?? pool[0];
      setTryOnQty(1);
      triggerTryOn(nextProduct);
    },
    [tryOnProduct, triggerTryOn],
  );

  const activeTryOnColors = React.useMemo(() => {
    if (!tryOnProduct) return [];
    return tryOnProduct.colors && tryOnProduct.colors.length > 0
      ? tryOnProduct.colors
      : [{ name: tryOnProduct.colorName, hex: tryOnProduct.colorHex }];
  }, [tryOnProduct]);

  const activeLookMeta = RUNWAY_LOOKS[activeLookIdx] ?? RUNWAY_LOOKS[0];

  // Register <runway-section> custom element on client mount
  React.useEffect(() => {
    registerRunwayElement();
  }, []);

  // Route Runway "+ / Add to bag" and "Add full look to bag" into the unified shared Cart
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onRunwayAdd = (e: Event) => {
      const detail = (
        e as CustomEvent<{
          items: { id: number; quantity: number }[];
          resolve: () => void;
          reject: (err: Error) => void;
        }>
      ).detail;
      if (!detail) return;

      try {
        const entries = detail.items.map((incoming) => {
          const found = catalog.byVariant.get(incoming.id);
          if (!found || !found.variant.a) {
            throw new Error("Please choose an available size.");
          }
          const product = toStoreProductFromRunway(found.item);
          const chosenSize = found.variant.o[0] || product.sizes[0] || "M";
          return {
            product,
            size: chosenSize,
            color: product.colorName,
            quantity: clamp(incoming.quantity, 1, 20),
          };
        });

        addItemsToCart(
          entries,
          entries.length > 1 ? "Runway look added to bag" : "Added to bag",
        );
        detail.resolve();
      } catch (err) {
        detail.reject(
          err instanceof Error
            ? err
            : new Error("Couldn’t add to bag. Please try again."),
        );
      }
    };

    el.addEventListener("runway:add-to-bag", onRunwayAdd);
    return () => el.removeEventListener("runway:add-to-bag", onRunwayAdd);
  }, [addItemsToCart, catalog]);

  const sectionStyle = {
    "--rw-c-stage": "#ffffff",
    "--rw-c-panel": "#ffffff",
    "--rw-c-text": "#151413",
    "--rw-c-muted": "#66625c",
    "--rw-c-accent": "#0e0e0e",
    "--rw-c-on-accent": "#ffffff",
    "--rw-c-line": "#c8c8c8",
    "--rw-card": "#DFDFDF",
    "--rw-hf": "Helvetica, Arial, sans-serif",
    "--rw-hw": "400",
    "--rw-h-d": "46px",
    "--rw-h-m": "24px",
    "--rw-sub-d": "12px",
    "--rw-sub-m": "12px",
    "--rw-eyebrow-d": "11px",
    "--rw-eyebrow-m": "10px",
    "--rw-label-d": "10px",
    "--rw-label-m": "9px",
    "--rw-chip-d": "17px",
    "--rw-chip-m": "18px",
    "--rw-ph-d": "18px",
    "--rw-ph-m": "16px",
    "--rw-pt-size-d": "13px",
    "--rw-pt-size-m": "12px",
    "--rw-price-d": "12px",
    "--rw-price-m": "12px",
    "--rw-opt-d": "11px",
    "--rw-opt-m": "11px",
    "--rw-total-d": "16px",
    "--rw-total-m": "16px",
    "--rw-thumb-d": "92px",
    "--rw-thumb-m": "62px",
    "--rw-tag-top": "18px",
    "--rw-tag-left": "0px",
    "--rw-thumb-radius": "0px",
    "--rw-morph": "900ms",
    "--rw-bar-r": "20px",
    "--rw-panel-w": "380px",
    "--rw-panel-pad-d": "32px",
    "--rw-radius": "0px",
    "--rw-max": "none",
    "--rw-speed": "5s",
    "--rw-ax": "40%",
    "--rw-btn-radius": "0px",
    "--rw-pill-radius": "30px",
    "--rw-add-radius": "20px",
  } as React.CSSProperties;

  return (
    <div id="runway" className="scroll-mt-24">
      {React.createElement(
        "runway-section",
        {
          ref: sectionRef,
          id: `Runway-${RUNWAY_SECTION_ID}`,
          class: "rw rw--add-icon rw--popup rw--list has-dividers has-border",
          "data-feel": "balanced",
          "data-blur": "true",
          "data-mblur": "true",
          "data-style": "ring",
          "data-mstyle": "classic",
          "data-fit": "true",
          "data-height-mode": "original",
          "data-height-vh": "100",
          "data-mheight-mode": "custom",
          "data-mheight-vh": "109",
          "data-reflect": "false",
          "data-autoplay": "true",
          "data-speed": "5000",
          "data-after-add": "stay",
          "data-bundle-code": "",
          "data-msg-choose": "Pick a size for: [items]",
          "data-msg-error": "Couldn’t add to bag. Please try again.",
          "data-msg-soldout": "Sold out",
          style: sectionStyle,
        },
        <div className="rw__sticky">
          <div className="rw__grid">
            {/* Left Stage Column */}
            <div className="rw__left">
              <div className="rw__head">
                <div className="rw__intro">
                  <h2 className="rw__title">Try the Look.</h2>
                  <p className="rw__sub">
                    Six looks, styled head to toe. Tap a pin to see the piece.
                  </p>
                </div>
                <div className="rw__head-actions">
                  <button
                    id="open-bag"
                    type="button"
                    className="rw__bag-btn"
                    aria-label="Open shopping bag"
                    onClick={() => setCartOpen(true)}
                  >
                    <svg
                      width={22}
                      height={24}
                      viewBox="0 0 24 26"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.3}
                      aria-hidden="true"
                    >
                      <path d="M4 8h16l1 16H3L4 8zM8 8V6a4 4 0 0 1 8 0v2" />
                    </svg>
                    <span>Shopping bag</span>
                    <span data-cart-count>{cartCount}</span>
                  </button>
                </div>
                <span
                  className="rw__sr"
                  aria-live="polite"
                  aria-atomic="true"
                  data-rw-live=""
                />
              </div>

              <div
                className="rw__stage"
                data-rw-stage=""
                tabIndex={0}
                role="region"
                aria-roledescription="carousel"
                aria-label="Try the Look. — use arrow keys or swipe to change look"
              >
                <div className="rw__actors" data-rw-actors="">
                  {RUNWAY_LOOKS.map((look) => (
                    <div
                      key={look.key}
                      className="rw__model"
                      data-rw-model=""
                      data-index={look.index}
                      aria-hidden="true"
                    >
                      <span className="rw__shadow" />
                      <div
                        className="rw__figure"
                        style={{ "--rw-ar": "0.5625" } as React.CSSProperties}
                      >
                        <div className="rw__art">
                          <img
                            src={look.src640}
                            srcSet={`${look.src640} 640w, ${look.src1080} 1080w`}
                            sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px"
                            loading="eager"
                            decoding="async"
                            width={1100}
                            height={1956}
                            draggable={false}
                            data-model-image=""
                            alt={look.name}
                          />
                          <button
                            type="button"
                            className="rw__hit"
                            data-rw-go={look.index}
                            aria-label={`Look ${look.index + 1}: ${look.name}`}
                            tabIndex={-1}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rw__heroes" data-rw-heroes="">
                  {RUNWAY_LOOKS.map((look, i) => (
                    <div
                      key={look.key}
                      className={`rw__hero${i === 0 ? " is-on" : ""}`}
                      data-rw-hero=""
                      data-index={look.index}
                      data-name={look.name}
                      data-label={`Look ${look.index + 1}: ${look.name}`}
                      data-probe={look.src640}
                      aria-hidden={i === 0 ? "false" : "true"}
                    >
                      <div className="rw__morph">
                        <span className="rw__shadow" />
                        <div
                          className="rw__figure"
                          style={{ "--rw-ar": "0.5625" } as React.CSSProperties}
                        >
                          <div className="rw__art">
                            <img
                              src={look.src640}
                              srcSet={`${look.src640} 640w, ${look.src1080} 1080w`}
                              sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px"
                              loading="eager"
                              decoding="async"
                              width={1100}
                              height={1956}
                              draggable={false}
                              data-model-image=""
                              alt={look.name}
                            />
                            <button
                              type="button"
                              className="rw__zoom"
                              data-rw-zoom=""
                              aria-label={`View look: ${look.name}`}
                              tabIndex={i === 0 ? 0 : -1}
                            />
                            <div className="rw__pins">
                              {look.pins.map((pin) => (
                                <button
                                  key={pin.number}
                                  type="button"
                                  className="rw__pin"
                                  data-rw-pin={pin.number}
                                  data-tip={pin.productName}
                                  style={
                                    {
                                      left: pin.left,
                                      top: pin.top,
                                      "--pi": pin.number,
                                    } as React.CSSProperties
                                  }
                                  aria-label={`${pin.number}: ${pin.productName}`}
                                  tabIndex={-1}
                                >
                                  <span className="rw__pin-dot">
                                    {pin.number}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <span className="rw__sweep" aria-hidden="true" />
                {tryOnProduct && (
                  <div
                    key={tryOnProduct.id}
                    className="pointer-events-none absolute inset-0 z-[1560] flex flex-col items-center justify-between p-4 sm:p-6"
                  >
                    {overlayOnModel && (
                      <div className="mt-14 flex flex-col items-center animate-in fade-in zoom-in-95 duration-300 sm:mt-20">
                        <div className="relative flex size-28 items-center justify-center rounded-2xl border border-foreground/15 bg-white/80 p-2 shadow-xl backdrop-blur-md sm:size-36">
                          <img
                            src={tryOnProduct.image}
                            alt={tryOnProduct.name}
                            className={`size-full ${
                              tryOnProduct.isTransparentCutout
                                ? "object-contain"
                                : "rounded-xl object-cover"
                            }`}
                          />
                          <span
                            className="absolute -bottom-2 rounded-full border border-border bg-foreground px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-background uppercase shadow-sm"
                          >
                            On Model · {activeLookMeta.numberLabel}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="pointer-events-auto mt-auto flex max-w-full items-center gap-2.5 rounded-full border border-border bg-background/92 px-3 py-1.5 text-xs shadow-lg backdrop-blur-md">
                      <Sparkles className="size-3.5 shrink-0" />
                      <span className="max-w-44 truncate font-medium">
                        Trying: {tryOnProduct.name}
                      </span>
                      <span className="text-muted-foreground tabular-nums">
                        {formatPrice(tryOnProduct.price, tryOnProduct.currency)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setOverlayOnModel((v) => !v)}
                        title="Toggle model garment preview"
                        className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] font-medium hover:bg-muted"
                      >
                        <Layers className="size-3" />
                        {overlayOnModel ? "Hide" : "Show"}
                      </button>
                      <button
                        type="button"
                        onClick={() => cycleTryOnOutfit(-1)}
                        aria-label="Previous try-on outfit"
                        className="rounded-full p-1 hover:bg-muted"
                      >
                        <ChevronLeft className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => cycleTryOnOutfit(1)}
                        aria-label="Next try-on outfit"
                        className="rounded-full p-1 hover:bg-muted"
                      >
                        <ChevronRight className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={clearTryOn}
                        aria-label="Close virtual try-on overlay"
                        className="rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                  </div>
                )}
                <span className="rw__cursor" data-rw-cursor="" aria-hidden="true">
                  <span className="rw__cursor-in">
                    <span className="rw__cursor-label rw__cursor-drag">Drag</span>
                    <span className="rw__cursor-label rw__cursor-view">View</span>
                  </span>
                </span>
                <span className="rw__walk" aria-hidden="true">
                  <span className="rw__walk-line" />
                </span>
              </div>

              {/* Controls */}
              <div className="rw__controls">
                <button
                  type="button"
                  className="rw__icon"
                  data-rw-prev=""
                  aria-label="Previous look"
                >
                  <svg
                    width={26}
                    height={14}
                    viewBox="0 0 26 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M25 7H1M7 1L1 7l6 6" />
                  </svg>
                </button>

                <div className="rw__ticks">
                  {RUNWAY_LOOKS.map((look, i) => (
                    <button
                      key={look.key}
                      type="button"
                      className="rw__tick"
                      data-rw-tick={look.index}
                      aria-current={i === 0 ? "true" : "false"}
                      aria-label={`Look ${look.index + 1}: ${look.name}`}
                    >
                      <span className="rw__tick-bar" />
                      <span className="rw__tick-label">
                        {look.numberLabel}
                        <span className="rw__tick-name">
                          {"\u00A0\u00A0"}
                          {look.name}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="rw__icon rw__auto"
                  data-rw-auto=""
                  aria-pressed="false"
                  aria-label="Autoplay"
                >
                  <svg
                    className="rw__play"
                    width={14}
                    height={14}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M7 4.5v15l12.5-7.5z" />
                  </svg>
                  <svg
                    className="rw__pause"
                    width={14}
                    height={14}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z" />
                  </svg>
                </button>

                <button
                  type="button"
                  className="rw__icon"
                  data-rw-next=""
                  aria-label="Next look"
                >
                  <svg
                    width={26}
                    height={14}
                    viewBox="0 0 26 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M1 7h24M19 1l6 6-6 6" />
                  </svg>
                </button>
              </div>

              {/* View look lightbox */}
              <div
                className="rw__lb"
                data-rw-lb=""
                data-word="Look"
                role="region"
                aria-label="View look"
                aria-hidden="true"
              >
                <div className="rw__lb-stage" data-rw-lb-stage="" />
                <div className="rw__lb-top">
                  <p className="rw__lb-cap">
                    <span className="rw__lb-kicker" data-rw-lb-kicker="" />
                    <span className="rw__lb-name" data-rw-lb-name="" />
                  </p>
                  <button
                    type="button"
                    className="rw__lb-close"
                    data-rw-zoom-close=""
                    aria-label="Close"
                  >
                    <svg
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 5l14 14M19 5L5 19" />
                    </svg>
                  </button>
                </div>
                <p className="rw__lb-hint">Tap a dot to shop the piece</p>
              </div>
            </div>

            {/* Right Panel Column ("In this look") */}
            <aside className="rw__panel has-rule" aria-label="In this look">
              <div className="rw__panel-inner">
                <div className="rw__panel-head">
                  <h3 className="rw__panel-title">In this look</h3>
                  <span className="rw__label" data-rw-pieces="">
                    3 pieces
                  </span>
                </div>

                {/* Connected Virtual Try-On & Outfit Switcher */}
                <div className="mx-5 mb-2 rounded-xl border border-border/80 bg-muted/30 p-3 text-xs sm:mx-8">
                  {tryOnProduct ? (
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={tryOnProduct.image}
                          alt={tryOnProduct.name}
                          className="size-11 shrink-0 rounded-lg border border-border/60 bg-background object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                            Try-On Active · Look {activeLookMeta.numberLabel}
                          </p>
                          <p className="truncate text-xs font-semibold">
                            {tryOnProduct.name} ·{" "}
                            {formatPrice(tryOnProduct.price, tryOnProduct.currency)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => cycleTryOnOutfit(-1)}
                            aria-label="Previous outfit"
                            className="inline-flex size-6 items-center justify-center rounded-full border border-border bg-background hover:bg-muted"
                          >
                            <ChevronLeft className="size-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => cycleTryOnOutfit(1)}
                            aria-label="Next outfit"
                            className="inline-flex size-6 items-center justify-center rounded-full border border-border bg-background hover:bg-muted"
                          >
                            <ChevronRight className="size-3" />
                          </button>
                          <button
                            type="button"
                            onClick={clearTryOn}
                            aria-label="Clear try-on"
                            className="inline-flex size-6 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-foreground"
                          >
                            <X className="size-3" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {tryOnProduct.sizes.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setTryOnSize(s)}
                            className={`rounded-md border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                              tryOnSize === s
                                ? "border-foreground bg-foreground text-background"
                                : "border-border bg-background text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                        <span className="mx-1 text-border">|</span>
                        {activeTryOnColors.map((c) => (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() => setTryOnColor(c.name)}
                            aria-label={`Color ${c.name}`}
                            title={c.name}
                            className={`inline-flex size-4 items-center justify-center rounded-full border transition-transform ${
                              tryOnColor === c.name
                                ? "scale-110 border-foreground ring-1 ring-foreground"
                                : "border-border"
                            }`}
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <div className="inline-flex items-center rounded-full border border-border bg-background">
                          <button
                            type="button"
                            aria-label="Decrease try-on quantity"
                            onClick={() => setTryOnQty((q) => Math.max(1, q - 1))}
                            className="p-1 text-muted-foreground hover:text-foreground"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="min-w-5 text-center text-[11px] font-medium tabular-nums">
                            {tryOnQty}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase try-on quantity"
                            onClick={() => setTryOnQty((q) => q + 1)}
                            className="p-1 text-muted-foreground hover:text-foreground"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            addToCart(
                              tryOnProduct,
                              tryOnSize,
                              tryOnQty,
                              false,
                              tryOnColor,
                            )
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium hover:bg-muted"
                        >
                          <ShoppingBag className="size-3" />
                          Add to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            startShopNow(
                              tryOnProduct,
                              tryOnSize,
                              tryOnQty,
                              tryOnColor,
                            )
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-foreground px-2.5 py-1 text-[11px] font-medium text-background hover:opacity-90"
                        >
                          <Zap className="size-3" />
                          Buy Now
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                          Virtual Try-On Studio
                        </p>
                        <p className="truncate text-[11px] text-muted-foreground">
                          Preview any Maison Vael piece directly on the runway model.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setTryOnQty(1);
                          setTryOnRunwayLookIndex(activeLookIdx);
                          triggerTryOn(PRODUCTS[activeLookIdx] ?? PRODUCTS[0]);
                        }}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-foreground px-3 py-1.5 text-[11px] font-medium text-background transition-opacity hover:opacity-90"
                      >
                        <Sparkles className="size-3" />
                        Try Me Out
                      </button>
                    </div>
                  )}
                </div>

                {RUNWAY_LOOKS.map((look, lookIdx) => (
                  <div
                    key={look.key}
                    className={`rw__look-panel${lookIdx === 0 ? " is-in" : ""}`}
                    data-rw-panel={look.index}
                    data-pieces-text={look.piecesLabel}
                    hidden={lookIdx !== 0}
                  >
                    <div className="rw__mhead">
                      <span className="rw__mhead-title">{look.name}</span>
                      <span className="rw__label">{look.piecesLabel}</span>
                    </div>

                    <ul className="rw__items" role="list">
                      {look.pieces.map((pieceRef, pieceIdx) => {
                        const prod = RUNWAY_PRODUCTS[pieceRef.productId];
                        if (!prod) return null;
                        const num = pieceIdx + 1;
                        const pickerId = `Picker-${RUNWAY_SECTION_ID}-look_${look.key}-${num}`;
                        const radioName = `Opt-${RUNWAY_SECTION_ID}-look_${look.key}-${num}-1`;

                        return (
                          <li
                            key={`${look.key}-${prod.id}-${num}`}
                            className="rw__item"
                            data-rw-card={num}
                            style={{ "--i": num } as React.CSSProperties}
                            data-title={prod.name}
                          >
                            {pieceRef.tag && (
                              <span className="rw__tag">
                                <span className="rw__tag-text">
                                  {pieceRef.tag}
                                </span>
                              </span>
                            )}

                            <a
                              className="rw__media"
                              href={prod.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={-1}
                              aria-hidden="true"
                            >
                              <img
                                src={prod.image}
                                width={prod.width}
                                height={prod.height}
                                loading="lazy"
                                decoding="async"
                                alt=""
                              />
                              <span className="rw__num">{num}</span>
                            </a>

                            <div className="rw__info">
                              <span className="rw__type">{prod.vendor}</span>
                              <a
                                className="rw__name"
                                href={prod.url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {prod.name}
                              </a>
                              <span className="rw__price">
                                <span>{formatUsd(prod.price)}</span>
                              </span>
                            </div>

                            <button
                              type="button"
                              className="rw__add"
                              data-rw-add=""
                              aria-expanded="false"
                              aria-controls={pickerId}
                              aria-label={`Add to bag: ${prod.name}`}
                              data-added-label={`Added to bag: ${prod.name}`}
                            >
                              <svg
                                className="rw__add-plus"
                                width={20}
                                height={20}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={1.3}
                                aria-hidden="true"
                              >
                                <path d="M12 4v16M4 12h16" />
                              </svg>
                              <svg
                                className="rw__add-check"
                                width={20}
                                height={20}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={1.5}
                                aria-hidden="true"
                              >
                                <path d="M4.5 12.5l5 5L19.5 7" />
                              </svg>
                              <svg
                                className="rw__add-spin"
                                width={18}
                                height={18}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={1.5}
                                aria-hidden="true"
                              >
                                <path d="M12 3a9 9 0 1 1-9 9" />
                              </svg>
                            </button>

                            <div
                              id={pickerId}
                              className="rw__picker"
                              data-rw-picker=""
                              hidden
                            >
                              <div className="rw__picker-head">
                                <img
                                  className="rw__picker-thumb"
                                  src={prod.image}
                                  width={160}
                                  height={prod.sheetHeight}
                                  alt=""
                                />
                                <div className="rw__picker-meta">
                                  <span className="rw__picker-title">
                                    {prod.name}
                                  </span>
                                  <span className="rw__picker-price">
                                    {formatUsd(prod.price)}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  className="rw__picker-close"
                                  data-rw-pick-close=""
                                  aria-label="Close"
                                >
                                  <svg
                                    width={16}
                                    height={16}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={1.5}
                                    strokeLinecap="round"
                                    aria-hidden="true"
                                  >
                                    <path d="M5 5l14 14M19 5L5 19" />
                                  </svg>
                                </button>
                              </div>

                              <fieldset className="rw__opt">
                                <legend className="rw__opt-name">
                                  {prod.optionLegend}
                                </legend>
                                <div className="rw__values">
                                  {prod.sizes.map((sizeVal, sizeIdx) => (
                                    <label
                                      key={sizeVal}
                                      className="rw__pill"
                                    >
                                      <input
                                        type="radio"
                                        name={radioName}
                                        value={sizeVal}
                                        defaultChecked={sizeIdx === 0}
                                        data-rw-option="0"
                                      />
                                      <span className="rw__pill-label">
                                        {sizeVal}
                                      </span>
                                    </label>
                                  ))}
                                </div>
                              </fieldset>

                              <button
                                type="button"
                                className="rw__confirm"
                                data-rw-confirm=""
                              >
                                <span
                                  data-rw-confirm-label=""
                                  data-add="Add to bag"
                                >
                                  Add to bag
                                </span>
                                <span className="rw__sr"> — {prod.name}</span>
                              </button>

                              <script
                                type="application/json"
                                data-rw-variants=""
                                dangerouslySetInnerHTML={{
                                  __html: JSON.stringify(prod.variants),
                                }}
                              />
                            </div>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="rw__bundle has-rule">
                      <p
                        className="rw__msg"
                        data-rw-msg=""
                        role="status"
                        aria-live="polite"
                      />
                      <div className="rw__bundle-row">
                        <div className="rw__bundle-copy">
                          <span className="rw__bundle-title">
                            Complete the look
                          </span>
                          <span className="rw__bundle-note">
                            Bundle all 3 and save 10%
                          </span>
                        </div>
                        <div className="rw__bundle-price">
                          <s>$547.00</s>
                          <strong>$492.30</strong>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="rw__cta"
                        data-rw-all=""
                      >
                        <span className="rw__cta-add">
                          Add full look to bag
                        </span>
                        <span className="rw__cta-m">
                          Add full look — $492.30
                        </span>
                        <span className="rw__cta-done">
                          Full look in your bag
                        </span>
                        <svg
                          className="rw__cta-arrow"
                          width={22}
                          height={12}
                          viewBox="0 0 26 14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M1 7h24M19 1l6 6-6 6" />
                        </svg>
                        <svg
                          className="rw__cta-spin"
                          width={16}
                          height={16}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        >
                          <path d="M12 3a9 9 0 1 1-9 9" />
                        </svg>
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>,
      )}
    </div>
  );
}
