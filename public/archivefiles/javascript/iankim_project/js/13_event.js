// 엄격모드 선언
"use strict";

// 13주차 강의자료 Q12-3 (13_event.html) 마우스 이벤트 상태 관리
let eventCount = 0;
const eventHistory = [];
const MAX_HISTORY = 5;

/**
 * XSS 방지를 위한 HTML 이스케이프 함수
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/**
 * 상태 메시지를 #message 요소에 출력하는 함수
 * @param {string} text
 * @param {"success"|"info"} type
 */
function showMessage(text, type) {
    const msgEl = document.querySelector("#message");
    if (!msgEl) return;
    msgEl.textContent = text;
    msgEl.className = "";
    if (text) {
        msgEl.classList.add(`msg-${type}`);
    }
}

/**
 * 텔레메트리 UI(현재 이벤트, 현재 크기, 상단 카운트 배지, 글로우 프레임) 동기화
 * @param {string} eventName
 * @param {string} sizeText
 * @param {boolean} isLarge
 */
function updateTelemetry(eventName, sizeText, isLarge) {
    const eventStatusEl = document.querySelector("#event-status");
    const sizeStatusEl = document.querySelector("#size-status");
    const eventPill = document.querySelector("#event-pill");
    const sizePill = document.querySelector("#size-pill");
    const countPill = document.querySelector("#event-count-pill");
    const glowFrame = document.querySelector(".apple-glow-frame");

    if (eventStatusEl) eventStatusEl.textContent = eventName;
    if (sizeStatusEl) sizeStatusEl.textContent = sizeText;
    if (countPill) countPill.textContent = `🖱️ 이벤트: ${eventCount}회`;

    if (eventPill) eventPill.classList.toggle("is-large", isLarge);
    if (sizePill) sizePill.classList.toggle("is-large", isLarge);
    if (glowFrame) glowFrame.classList.toggle("is-expanded", isLarge);
}

/**
 * 최근 이벤트 로그(#event-log) 렌더링
 */
function renderEventLog() {
    const logEl = document.querySelector("#event-log");
    if (!logEl) return;

    if (eventHistory.length === 0) {
        logEl.innerHTML = `<li class="empty-list-hint">🍎 아직 발생한 마우스 이벤트가 없습니다. 위 사과 이미지에 마우스를 올려보세요!</li>`;
        return;
    }

    let html = "";
    for (let i = 0; i < eventHistory.length; i++) {
        const entry = eventHistory[i];
        const classes = ["log-item"];
        if (i === 0) classes.push("new-item");
        const badgeClass = entry.type === "enter" ? "enter" : "leave";

        html += `
            <li class="${classes.join(" ")}">
                <div class="log-left">
                    <span class="log-num">#${String(entry.seq).padStart(2, "0")}</span>
                    <span class="log-text">${escapeHtml(entry.label)}</span>
                </div>
                <span class="log-meta">
                    <span class="log-badge ${badgeClass}">${escapeHtml(entry.eventName)}</span>
                    <span class="log-time">${escapeHtml(entry.time)}</span>
                </span>
            </li>
        `;
    }

    logEl.innerHTML = html;
}

/**
 * 이벤트 히스토리 배열에 최근 기록 추가 (최대 5개 유지)
 * @param {"enter"|"leave"} type
 * @param {string} eventName
 * @param {string} label
 */
function recordEvent(type, eventName, label) {
    eventCount += 1;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");

    eventHistory.unshift({
        seq: eventCount,
        type,
        eventName,
        label,
        time: `${hh}:${mm}:${ss}`
    });

    if (eventHistory.length > MAX_HISTORY) {
        eventHistory.length = MAX_HISTORY;
    }
}

/**
 * 13주차 Q12-3 핵심 함수: 마우스가 이미지 위로 진입할 때 크기를 128px로 확대
 * (13_event.html <img onmouseenter="bigImage(this)">에서 호출)
 * @param {HTMLImageElement} x
 */
function bigImage(x) {
    if (!x) return;
    x.style.width = "128px";
    x.style.height = "128px";

    recordEvent("enter", "onmouseenter", "사과 이미지 2배 확대 (128px × 128px)");
    updateTelemetry("onmouseenter", "128px × 128px", true);
    renderEventLog();
    showMessage("✨ [onmouseenter 발동!] 사과 이미지가 128px × 128px로 2배 확대되었습니다!!", "success");

    const rect = x.getBoundingClientRect();
    spawnJackpotBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);
}

/**
 * 13주차 Q12-3 핵심 함수: 마우스가 이미지를 벗어날 때 크기를 64px로 복원
 * (13_event.html <img onmouseleave="smallImage(this)">에서 호출)
 * @param {HTMLImageElement} x
 */
function smallImage(x) {
    if (!x) return;
    x.style.width = "64px";
    x.style.height = "64px";

    recordEvent("leave", "onmouseleave", "사과 이미지 원래 크기 복원 (64px × 64px)");
    updateTelemetry("onmouseleave", "64px × 64px", false);
    renderEventLog();
    showMessage("🔄 [onmouseleave 발동!] 사과 이미지가 64px × 64px 기본 크기로 복원되었습니다!", "info");
}

/**
 * 이벤트 카운트 및 로그 초기화
 */
function resetEventState() {
    eventCount = 0;
    eventHistory.length = 0;

    const appleImg = document.querySelector("#apple-img");
    if (appleImg) {
        appleImg.style.width = "64px";
        appleImg.style.height = "64px";
    }

    updateTelemetry("대기 중", "64px × 64px", false);
    renderEventLog();
    showMessage("🧹 이벤트 기록과 이미지 크기를 초기 상태(64px × 64px)로 초기화했습니다.", "info");

    const resetBtn = document.querySelector("#reset-log-btn");
    if (resetBtn) {
        const rect = resetBtn.getBoundingClientRect();
        spawnJackpotBurst(rect.left + rect.width / 2, rect.bottom, 28);
    }
}

// 인라인 onmouseenter="bigImage(this)" / onmouseleave="smallImage(this)" 호출 지원
window.bigImage = bigImage;
window.smallImage = smallImage;

// ==========================================================================
// 배경 별가루 캔버스 + 최상단(z-index: 1200) 폭발 버스트 캔버스 + 패럴랙스
// ==========================================================================
const bursts = [];
const shockwaves = [];

function spawnJackpotBurst(x, y, count = 36) {
    const fxCanvas = document.querySelector("#fx-burst-canvas");
    if (!fxCanvas) return;

    const colors = ["#ffd700", "#fff4a3", "#ff2bd6", "#00f2ff", "#39ff14", "#ff5500"];
    shockwaves.push({
        x,
        y,
        radius: 10,
        maxRadius: 165,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
    });

    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 7.5 + 2.4;
        bursts.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 3.6,
            size: Math.random() * 7.5 + 4,
            life: 1,
            decay: Math.random() * 0.016 + 0.013,
            color: colors[i % colors.length],
            kind: i % 3
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderEventLog();

    const resetBtn = document.querySelector("#reset-log-btn");
    if (resetBtn) {
        resetBtn.addEventListener("click", resetEventState);
    }

    const bgCanvas = document.querySelector("#bg-particles");
    const bgCtx = bgCanvas ? bgCanvas.getContext("2d") : null;
    const fxCanvas = document.querySelector("#fx-burst-canvas");
    const fxCtx = fxCanvas ? fxCanvas.getContext("2d") : null;
    const ambientStars = [];

    function resizeCanvases() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        if (bgCanvas) {
            bgCanvas.width = w;
            bgCanvas.height = h;
        }
        if (fxCanvas) {
            fxCanvas.width = w;
            fxCanvas.height = h;
        }
    }

    function initAmbientStars() {
        if (!bgCanvas) return;
        ambientStars.length = 0;
        const count = Math.min(48, Math.max(20, Math.floor(window.innerWidth / 30)));
        for (let i = 0; i < count; i++) {
            ambientStars.push({
                x: Math.random() * bgCanvas.width,
                y: Math.random() * bgCanvas.height,
                r: Math.random() * 2.4 + 1.1,
                speedY: -(Math.random() * 0.45 + 0.18),
                phase: Math.random() * Math.PI * 2,
                hue: i % 3 === 0 ? "#ffd700" : i % 3 === 1 ? "#00f2ff" : "#ff66d9"
            });
        }
    }

    function renderAllParticles() {
        if (bgCtx && bgCanvas) {
            bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
            for (const s of ambientStars) {
                s.y += s.speedY;
                s.phase += 0.05;
                if (s.y < -10) {
                    s.y = bgCanvas.height + 10;
                    s.x = Math.random() * bgCanvas.width;
                }
                bgCtx.globalAlpha = 0.35 + 0.55 * Math.abs(Math.sin(s.phase));
                bgCtx.fillStyle = s.hue;
                bgCtx.beginPath();
                bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                bgCtx.fill();
            }
            bgCtx.globalAlpha = 1;
        }

        if (fxCtx && fxCanvas) {
            fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

            for (let i = shockwaves.length - 1; i >= 0; i--) {
                const sw = shockwaves[i];
                sw.radius += (sw.maxRadius - sw.radius) * 0.14;
                sw.life -= 0.04;
                if (sw.life <= 0) {
                    shockwaves.splice(i, 1);
                    continue;
                }
                fxCtx.globalAlpha = sw.life * 0.85;
                fxCtx.strokeStyle = sw.color;
                fxCtx.lineWidth = 4 * sw.life;
                fxCtx.beginPath();
                fxCtx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
                fxCtx.stroke();
            }

            for (let i = bursts.length - 1; i >= 0; i--) {
                const p = bursts[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.24;
                p.life -= p.decay;
                if (p.life <= 0) {
                    bursts.splice(i, 1);
                    continue;
                }
                fxCtx.globalAlpha = Math.min(1, p.life * 1.2);
                fxCtx.fillStyle = p.color;
                if (p.kind === 0) {
                    fxCtx.beginPath();
                    fxCtx.ellipse(p.x, p.y, p.size, p.size * 0.72, p.life * 7, 0, Math.PI * 2);
                    fxCtx.fill();
                    fxCtx.strokeStyle = "#ffffff";
                    fxCtx.lineWidth = 1.4;
                    fxCtx.stroke();
                } else if (p.kind === 1) {
                    const r = p.size * 1.15;
                    fxCtx.beginPath();
                    fxCtx.moveTo(p.x, p.y - r);
                    fxCtx.lineTo(p.x + r * 0.3, p.y - r * 0.3);
                    fxCtx.lineTo(p.x + r, p.y);
                    fxCtx.lineTo(p.x + r * 0.3, p.y + r * 0.3);
                    fxCtx.lineTo(p.x, p.y + r);
                    fxCtx.lineTo(p.x - r * 0.3, p.y + r * 0.3);
                    fxCtx.lineTo(p.x - r, p.y);
                    fxCtx.lineTo(p.x - r * 0.3, p.y - r * 0.3);
                    fxCtx.closePath();
                    fxCtx.fill();
                } else {
                    fxCtx.save();
                    fxCtx.translate(p.x, p.y);
                    fxCtx.rotate(p.life * 10);
                    fxCtx.fillRect(-p.size * 0.65, -p.size * 0.35, p.size * 1.3, p.size * 0.7);
                    fxCtx.restore();
                }
            }
            fxCtx.globalAlpha = 1;
        }
        requestAnimationFrame(renderAllParticles);
    }

    resizeCanvases();
    initAmbientStars();
    window.addEventListener("resize", () => {
        resizeCanvases();
        initAmbientStars();
    });
    requestAnimationFrame(renderAllParticles);

    const parallaxEls = document.querySelectorAll("[data-parallax]");
    if (parallaxEls.length > 0 && window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("pointermove", (event) => {
            const cx = (event.clientX / window.innerWidth - 0.5) * 2;
            const cy = (event.clientY / window.innerHeight - 0.5) * 2;
            parallaxEls.forEach((el) => {
                const factor = parseFloat(el.dataset.parallax || "0") * 220;
                el.style.translate = `${(cx * factor).toFixed(1)}px ${(cy * factor).toFixed(1)}px`;
            });
        }, { passive: true });
    }
});
