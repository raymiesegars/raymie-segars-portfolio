"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DavesChickenMark, DavesMark } from "./BrandMarks";
import type { GiftConfig, GiftCoupon } from "./giftData";
import "./gifts.css";

type Phase = "checking" | "sealed" | "opening" | "revealed";

const LIGHTS = [
  { left: "8%", top: "10%", color: "#ff5d5d", delay: "0s" },
  { left: "22%", top: "6%", color: "#ffd166", delay: "0.4s" },
  { left: "38%", top: "11%", color: "#7bdff2", delay: "0.8s" },
  { left: "54%", top: "5%", color: "#b8f2a1", delay: "0.2s" },
  { left: "70%", top: "10%", color: "#ff9f1c", delay: "1s" },
  { left: "86%", top: "7%", color: "#ff5d5d", delay: "0.6s" },
];

export default function GiftExperience({ gift }: { gift: GiftConfig }) {
  const [phase, setPhase] = useState<Phase>("checking");
  const [taps, setTaps] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [flash, setFlash] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const snow = useMemo(
    () =>
      Array.from({ length: 28 }, (_, index) => ({
        id: index,
        left: `${(index * 17) % 100}%`,
        size: 4 + (index % 5),
        duration: `${8 + (index % 7)}s`,
        delay: `${(index % 9) * 0.45}s`,
        opacity: 0.35 + (index % 5) * 0.1,
      })),
    [],
  );

  useEffect(() => {
    const alreadyOpened = window.localStorage.getItem(gift.storageKey) === "1";
    setPhase(alreadyOpened ? "revealed" : "sealed");
  }, [gift.storageKey]);

  const hint =
    taps === 0
      ? "Tap the gift to shake it"
      : taps === 1
        ? "It's wiggling... tap again"
        : "One more tap to open";

  function openGift() {
    setPhase("opening");
    setFlash(true);
    setCelebrate(true);
    window.localStorage.setItem(gift.storageKey, "1");
    window.setTimeout(() => {
      setPhase("revealed");
      setFlash(false);
    }, 1400);
  }

  function handleTap() {
    if (phase !== "sealed") return;

    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(taps >= 2 ? [18, 30, 24] : 16);
    }

    const nextTaps = taps + 1;
    setTaps(nextTaps);
    setShakeKey((value) => value + 1);

    if (nextTaps >= 3) {
      window.setTimeout(openGift, 420);
    }
  }

  return (
    <div className="gift-root" data-theme={gift.theme}>
      <div className="gift-snow" aria-hidden="true">
        {snow.map((flake) => (
          <span
            key={flake.id}
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              opacity: flake.opacity,
            }}
          />
        ))}
      </div>
      <div className="gift-lights" aria-hidden="true">
        {LIGHTS.map((light) => (
          <span
            key={`${light.left}-${light.top}`}
            style={{
              left: light.left,
              top: light.top,
              color: light.color,
              background: light.color,
              animationDelay: light.delay,
            }}
          />
        ))}
      </div>

      <div className={`gift-flash${flash ? " is-on" : ""}`} />

      <AnimatePresence mode="wait">
        {phase === "checking" && (
          <motion.div
            key="checking"
            className="gift-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}

        {(phase === "sealed" || phase === "opening") && (
          <motion.section
            key="sealed"
            className="gift-stage"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
            transition={{ duration: 0.45 }}
          >
            <p className="gift-kicker">{gift.eyebrow}</p>
            <h1 className="gift-title">{gift.heading}</h1>
            <button
              type="button"
              className="gift-box-button"
              onClick={handleTap}
              aria-label="Open Christmas gift"
            >
              <div
                className={`gift-scene${phase === "opening" ? " is-opening" : ""}`}
              >
                <div className="gift-glow" />
                <div className="gift-float">
                  <div
                    key={shakeKey}
                    className={phase === "sealed" && taps > 0 ? "gift-shake" : ""}
                  >
                    <div className="gift-lid">
                      <div className="gift-face" />
                      <div className="gift-ribbon-v" />
                      <div className="gift-ribbon-h" />
                      <div className="gift-bow">
                        <div className="gift-bow-loop left" />
                        <div className="gift-bow-loop right" />
                        <div className="gift-bow-tail left" />
                        <div className="gift-bow-tail right" />
                        <div className="gift-bow-knot" />
                      </div>
                    </div>
                    <div className="gift-body">
                      <div className="gift-face" />
                      <div className="gift-ribbon-v" />
                      <div className="gift-ribbon-h" />
                    </div>
                  </div>
                </div>
              </div>
            </button>
            <p className="gift-hint">
              {phase === "opening" ? "Opening your gift..." : hint}
            </p>
          </motion.section>
        )}

        {phase === "revealed" && (
          <motion.section
            key="revealed"
            className="gift-reveal"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            {celebrate && <Confetti />}
            <header className="gift-reveal-header">
              <p className="gift-kicker">Merry Christmas, {gift.recipient}</p>
              <h1 className="gift-title">{gift.revealTitle}</h1>
              <p>{gift.revealSubtitle}</p>
            </header>
            <div className="gift-coupon-list">
              {gift.coupons.map((coupon, index) => (
                <motion.div
                  key={coupon.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + index * 0.08, duration: 0.4 }}
                >
                  <CouponCard coupon={coupon} />
                </motion.div>
              ))}
            </div>
            <p className="gift-redeem">
              Redeem with Raymie. Each coupon is good for one use.
            </p>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}

function CouponCard({ coupon }: { coupon: GiftCoupon }) {
  return (
    <article className="gift-coupon" data-brand={coupon.brand}>
      <div className="gift-coupon-inner">
        <div className="gift-coupon-brand">
          <p className="gift-coupon-kicker">Gift certificate</p>
          <BrandHeader coupon={coupon} />
          <p className="gift-coupon-detail">{coupon.detail}</p>
        </div>
        <div className="gift-coupon-amount">
          <BrandIcon coupon={coupon} />
          <strong>{coupon.amount}</strong>
          <span className="gift-coupon-serial">{coupon.serial}</span>
        </div>
      </div>
    </article>
  );
}

function BrandHeader({ coupon }: { coupon: GiftCoupon }) {
  if (coupon.brand === "swad") {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gift-coupon-photo"
          src="/gifts/swad-sign.png"
          alt="Swad Indian restaurant"
        />
        <p>{coupon.subtitle}</p>
      </>
    );
  }

  if (coupon.brand === "daves") {
    return <DavesMark className="gift-coupon-wordmark" />;
  }

  if (coupon.brand === "overwatch") {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gift-coupon-logo gift-coupon-logo-overwatch"
          src="/gifts/overwatch-2-logo-light.svg"
          alt="Overwatch 2"
        />
        <p>{coupon.subtitle}</p>
      </>
    );
  }

  if (coupon.brand === "roblox") {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gift-coupon-logo gift-coupon-logo-roblox"
          src="/gifts/roblox-wordmark-white.svg"
          alt="Roblox"
        />
        <p>{coupon.subtitle}</p>
      </>
    );
  }

  return (
    <>
      <h2>{coupon.title}</h2>
      <p>{coupon.subtitle}</p>
    </>
  );
}

function BrandIcon({ coupon }: { coupon: GiftCoupon }) {
  if (coupon.brand === "overwatch") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="gift-coupon-mark"
        src="/gifts/overwatch-circle.svg"
        alt=""
      />
    );
  }

  if (coupon.brand === "roblox") {
    return (
      <div className="gift-coupon-marks">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gift-coupon-mark"
          src="/gifts/roblox-icon-white.svg"
          alt=""
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gift-coupon-mark"
          src="/gifts/robux-white.svg"
          alt=""
        />
      </div>
    );
  }

  if (coupon.brand === "daves") {
    return <DavesChickenMark className="gift-coupon-mark" />;
  }

  return null;
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => ({
        id: index,
        left: `${(index * 13) % 100}%`,
        color: ["#ffd166", "#ff5d5d", "#7bdff2", "#b8f2a1", "#ffffff"][index % 5],
        delay: `${(index % 8) * 0.08}s`,
        duration: `${2.2 + (index % 5) * 0.25}s`,
      })),
    [],
  );

  return (
    <div className="gift-confetti" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          style={{
            left: piece.left,
            background: piece.color,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
          }}
        />
      ))}
    </div>
  );
}
