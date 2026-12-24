import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Achievement,
  achievements,
  unlockAchievement,
  registerRaccoonInteraction,
} from "../achievements";

import "../Styles/achievements.css";
import { StashPanel, useStash, StashObjects } from "./Stash";

const STORAGE_KEY = "trippy-achievements-v2";

function loadAchievements(): string[] {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(saved)
      ? saved.filter((id) =>
          achievements.some((a) => a.id === id)
        )
      : [];
  } catch {
    return [];
  }
}

const AchievementSystem: React.FC = () => {
  const [unlocked, setUnlocked] =
    useState<string[]>(loadAchievements);

  const unlockedRef = useRef(unlocked);

  const [isOpen, setIsOpen] = useState(false);

  const [notifications, setNotifications] =
    useState<Achievement[]>([]);

  const notification = notifications[0];
  const stash = useStash();
  const [tab, setTab] = useState("Achievements");
  useEffect(() => {
    if (unlocked.includes("completionist")) return;
    if (achievements.filter(a => a.id !== "completionist").every(a => unlocked.includes(a.id))) unlockAchievement("completionist");
  }, [unlocked]);

  /* ========================================
     ACHIEVEMENT ENGINE
     ======================================== */

  useEffect(() => {
    const handleAchievement = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;

      const achievement = achievements.find(
        (a) => a.id === id
      );

      if (
        !achievement ||
        unlockedRef.current.includes(id)
      ) {
        return;
      }

      const next = [...unlockedRef.current, id];

      unlockedRef.current = next;
      setUnlocked(next);

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(next)
        );
      } catch {
        // Continue without persistent storage.
      }

      setNotifications((previous) => [
        ...previous,
        achievement,
      ]);
    };

    window.addEventListener(
      "trippy-achievement",
      handleAchievement
    );

    const arrivalTimer = window.setTimeout(() => {
      unlockAchievement("arrival");
    }, 1200);

    return () => {
      window.clearTimeout(arrivalTimer);

      window.removeEventListener(
        "trippy-achievement",
        handleAchievement
      );
    };
  }, []);

  /* ========================================
     NOTIFICATION TIMER
     ======================================== */

  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(() => {
      setNotifications((previous) =>
        previous.slice(1)
      );
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [notification]);

  /* ========================================
     EXPLORER ACHIEVEMENT
     ======================================== */

  useEffect(() => {
    let visibleSince: number | null = null;

    const timer = window.setInterval(() => {
      if (unlockedRef.current.includes("explorer")) {
        return;
      }

      if (
        document.hidden ||
        window.location.hash.startsWith("#/project/")
      ) {
        visibleSince = null;
        return;
      }

      const section =
        document.getElementById("projects");

      if (!section) {
        visibleSince = null;
        return;
      }

      const rect = section.getBoundingClientRect();

      const visibleHeight = Math.max(
        0,
        Math.min(rect.bottom, window.innerHeight) -
          Math.max(rect.top, 90)
      );

      const requiredHeight = Math.min(
        250,
        window.innerHeight * 0.4,
        rect.height
      );

      if (visibleHeight >= requiredHeight) {
        if (visibleSince === null) {
          visibleSince = Date.now();
        }

        if (Date.now() - visibleSince >= 2000) {
          unlockAchievement("explorer");
        }
      } else {
        visibleSince = null;
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, []);

  /* ========================================
     DOCUMENT & RACCOON INTERACTIONS
     ======================================== */

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      // Raccoon interaction.
      if (target.closest(".footer-mascot")) {
        registerRaccoonInteraction();
      }

      // Opening or downloading a design document.
      const documentLink = target.closest(
        "#documents a, #documentation a"
      );

      if (documentLink instanceof HTMLAnchorElement) {
        const href = documentLink.getAttribute("href");

        if (href && /\.pdf(?:[?#]|$)/i.test(href)) {
          unlockAchievement("lore");
        }
      }
    };

    document.addEventListener(
      "click",
      handleClick,
      true
    );

    return () => {
      document.removeEventListener(
        "click",
        handleClick,
        true
      );
    };
  }, []);

  /* ========================================
     END CREDITS ACHIEVEMENT
     ======================================== */

  useEffect(() => {
    const checkBottom = () => {
      if (unlockedRef.current.includes("credits")) {
        return;
      }

      // Case-study pages do not count.
      if (
        window.location.hash.startsWith("#/project/")
      ) {
        return;
      }

      if (!document.getElementById("projects")) {
        return;
      }

      const scrollElement =
        document.scrollingElement ||
        document.documentElement;

      const distanceFromBottom =
        scrollElement.scrollHeight -
        scrollElement.clientHeight -
        scrollElement.scrollTop;

      if (
        scrollElement.scrollTop > 0 &&
        distanceFromBottom <= 8
      ) {
        unlockAchievement("credits");
      }
    };

    window.addEventListener(
      "scroll",
      checkBottom,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        checkBottom
      );
    };
  }, []);

  /* ========================================
     KEYBOARD CONTROLS
     ======================================== */

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      closeOnEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        closeOnEscape
      );
    };
  }, [isOpen]);

  const progress =
    (unlocked.length / achievements.length) * 100;

  /* ========================================
     USER INTERFACE
     ======================================== */

  return (
    <div className="achievement-system">
      <StashObjects stash={stash} />

      {notification && (
        <div
          className="achievement-toast"
          role="status"
          key={notification.id}
        >
          <div className="achievement-toast-icon">
            {notification.symbol}
          </div>

          <div>
            <small>ACHIEVEMENT UNLOCKED</small>
            <strong>{notification.name}</strong>
          </div>

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() =>
              setNotifications((previous) =>
                previous.slice(1)
              )
            }
          >
            ×
          </button>
        </div>
      )}

      {isOpen && (
        <aside
          id="achievement-journal"
          className="achievement-journal"
          aria-label="Achievement journal"
        >

          <div className="achievement-header">
            <span>EXPLORER MENU //</span>

            <button
              type="button"
              aria-label="Close achievements"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="achievement-journal-body">

            <div className="stash-tabs">{["Achievements", "Inventory", "Quests", "NPC"].map(t => <button type="button" key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>
            {tab !== "Achievements" ? <StashPanel tab={tab} stash={stash} /> : <>
            <h2>Achievements<span>.</span></h2>

            <div className="achievement-count">
              <strong>
                {String(unlocked.length).padStart(2, "0")}
                {" / "}
                {String(achievements.length).padStart(2, "0")}
              </strong>

              <span>
                {Math.round(progress)}% COMPLETE
              </span>
            </div>

            <div
              className="achievement-progress"
              role="progressbar"
              aria-label="Achievement completion"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="achievement-list">

              {achievements.map((achievement) => {
                const earned = unlocked.includes(
                  achievement.id
                );

                const hidden =
                  achievement.secret && !earned;

                return (
                  <div
                    key={achievement.id}
                    className={
                      earned
                        ? "achievement-item is-earned"
                        : "achievement-item is-locked"
                    }
                  >
                    <div className="achievement-symbol">
                      {earned
                        ? achievement.symbol
                        : "?"}
                    </div>

                    <div>
                      <strong>
                        {hidden
                          ? "???"
                          : achievement.name}
                      </strong>

                      <p>
                        {hidden
                          ? "Hidden achievement"
                          : achievement.description}
                      </p>
                    </div>

                    {earned && (
                      <span
                        className="achievement-check"
                        aria-label="Unlocked"
                      >
                        ✓
                      </span>
                    )}

                  </div>
                );
              })}

            </div>

            {unlocked.length === achievements.length && (
              <div className="achievement-completion">
                <strong>★ 100% COMPLETION ★</strong>
                <p>
                  Mr. Trinkets is impressed.
                </p>
              </div>
            )}

            </>}
            <div className="achievement-note">
              Progress saved on this device.
            </div>

          </div>

        </aside>
      )}

      <button
        type="button"
        className="achievement-toggle"
        aria-label="Open achievement journal"
        aria-expanded={isOpen}
        aria-controls={
          isOpen ? "achievement-journal" : undefined
        }
        onClick={() => setIsOpen(!isOpen)}
      >
        <span aria-hidden="true">★</span>

        <span>
          {unlocked.length}/{achievements.length}
        </span>
      </button>

    </div>
  );
};

export default AchievementSystem;
