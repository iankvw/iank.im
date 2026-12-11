"use strict";

// 14주차 과제2 - 에디오피아 게뎁 DOM 상품 갤러리(showBig) & 상세보기 토글
let actionCount = 0;
let cartCount = 0;
let isDetailOpen = false;
const domHistory = [];
const MAX_HISTORY = 6;

const DEFAULT_IMG_SRC = "./img/coffee-pink.jpg";
const DEFAULT_IMG_LABEL = "에디오피아 게뎁 · 핑크";

/**
 * XSS 방지를 위한 HTML 이스케이프 함수
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/**
 * 상태 메시지를 #message 배너에 표시
 * @param {string} text
 * @param {"image"|"detail"|"cart"|"info"} type
 */
function showMessage(text, type) {
    const msgEl = document.querySelector("#message");
    if (!msgEl) return;
    msgEl.textContent = text;
    msgEl.className = "";
    if (text && type) {
        msgEl.classList.add(`msg-${type}`);
    }
}

/**
 * 텔레메트리 UI(현재 큰 그림, 상세보기 상태, 상단 동작 카운트 배지) 동기화
 * @param {string} imgText
 * @param {string} detailText
 * @param {boolean} detailOpen
 */
function updateTelemetry(imgText, detailText, detailOpen) {
    const imgStatusEl = document.querySelector("#img-status");
    const detailStatusEl = document.querySelector("#detail-status");
    const imgPill = document.querySelector("#img-pill");
    const detailPill = document.querySelector("#detail-pill");
    const countPill = document.querySelector("#action-count-pill");

    if (imgStatusEl && imgText !== null) imgStatusEl.textContent = imgText;
    if (detailStatusEl && detailText !== null) detailStatusEl.textContent = detailText;
    if (countPill) countPill.textContent = `🖼️ 동작: ${actionCount}회`;

    if (imgPill) imgPill.classList.add("is-active");
    if (detailPill) detailPill.classList.toggle("is-active", detailOpen);
}

/**
 * 최근 DOM 동작 로그(#dom-log) 렌더링
 */
function renderDomLog() {
    const logEl = document.querySelector("#dom-log");
    if (!logEl) return;

    if (domHistory.length === 0) {
        logEl.innerHTML = `<li class="empty-list-hint">☕ 아직 실행된 DOM 동작이 없습니다. 작은 커피 그림이나 [상세 설명 보기] 링크를 클릭해 보세요!</li>`;
        return;
    }

    let html = "";
    for (let i = 0; i < domHistory.length; i++) {
        const entry = domHistory[i];
        const classes = ["log-item"];
        if (i === 0) classes.push("new-item");

        html += `
            <li class="${classes.join(" ")}">
                <div class="log-left">
                    <span class="log-num">#${String(entry.seq).padStart(2, "0")}</span>
                    <span class="log-text">${escapeHtml(entry.label)}</span>
                </div>
                <span class="log-meta">
                    <span class="log-badge ${escapeHtml(entry.badgeType)}">${escapeHtml(entry.badge)}</span>
                    <span class="log-time">${escapeHtml(entry.time)}</span>
                </span>
            </li>
        `;
    }
    logEl.innerHTML = html;
}

/**
 * DOM 실행 히스토리 기록 추가 (최대 6개 유지)
 * @param {"image"|"detail"|"cart"} badgeType
 * @param {string} badge
 * @param {string} label
 */
function recordDomAction(badgeType, badge, label) {
    actionCount += 1;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");

    domHistory.unshift({
        seq: actionCount,
        badgeType,
        badge,
        label,
        time: `${hh}:${mm}:${ss}`
    });

    if (domHistory.length > MAX_HISTORY) {
        domHistory.length = MAX_HISTORY;
    }
}

/**
 * 대상 요소 좌표 기준으로 잭팟 폭죽 버스트 발사
 * @param {HTMLElement|null} el
 * @param {number} count
 */
function burstFromElement(el, count = 30) {
    if (!el || typeof el.getBoundingClientRect !== "function") return;
    const rect = el.getBoundingClientRect();
    spawnJackpotBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
}

/**
 * 작은 그림(.small) 클릭 시 큰 그림(#cup)의 src를 변경하는 showBig 함수
 * @param {HTMLImageElement} smallImgEl
 */
function showBig(smallImgEl) {
    const bigPic = document.querySelector("#cup");
    if (!bigPic || !smallImgEl) return;

    const newPic = smallImgEl.getAttribute("src") || smallImgEl.src;
    const label = (smallImgEl.dataset && smallImgEl.dataset.label) || smallImgEl.alt || newPic;
    const fileName = newPic.split("/").pop() || newPic;

    bigPic.setAttribute("src", newPic);
    bigPic.setAttribute("alt", label);

    const smallPics = document.querySelectorAll(".small");
    smallPics.forEach((img) => {
        img.classList.toggle("is-selected", img === smallImgEl);
    });

    const glowFrame = document.querySelector(".cup-glow-frame");
    if (glowFrame) {
        glowFrame.classList.add("is-switched");
    }

    recordDomAction("image", "setAttribute('src')", `큰 이미지 변경 → ${label} (${fileName})`);
    updateTelemetry(`${fileName} (${label.split("·").pop().trim()})`, isDetailOpen ? "열림 (block)" : "닫힘 (none)", isDetailOpen);
    renderDomLog();
    showMessage(`🖼️ [showBig 실행!] 큰 이미지가 '${label}' (${fileName})로 변경되었습니다!`, "image");
    burstFromElement(bigPic, 34);
}

/**
 * #view 클릭 시 #detail 상세 설명 영역을 간단히 열거나 닫는 토글 함수
 * @param {Event} [event]
 */
function toggleDetail(event) {
    if (event && typeof event.preventDefault === "function") {
        event.preventDefault();
    }

    const viewLink = document.querySelector("#view");
    const detailBox = document.querySelector("#detail");
    if (!viewLink || !detailBox) return;

    isDetailOpen = !isDetailOpen;

    if (isDetailOpen) {
        detailBox.style.display = "block";
        viewLink.textContent = "📖 상세 설명 닫기 ▲";
        viewLink.setAttribute("aria-expanded", "true");
        recordDomAction("detail", "display: block", "상세 설명 보기 열림 (#detail 표시)");
        updateTelemetry(null, "열림 (block)", true);
        renderDomLog();
        showMessage("📖 [상세보기 열림!] 에디오피아 게뎁의 원산지·정보·풍미 상세 내용을 표시했습니다.", "detail");
        burstFromElement(viewLink, 30);
    } else {
        detailBox.style.display = "none";
        viewLink.textContent = "📖 상세 설명 보기 ▼";
        viewLink.setAttribute("aria-expanded", "false");
        recordDomAction("detail", "display: none", "상세 설명 보기 닫힘 (#detail 숨김)");
        updateTelemetry(null, "닫힘 (none)", false);
        renderDomLog();
        showMessage("📁 [상세보기 닫힘!] 상세 설명 영역을 접었습니다.", "info");
    }
}

/**
 * 장바구니 담기 버튼 동작
 */
function addToCart() {
    cartCount += 1;
    const bigPic = document.querySelector("#cup");
    const currentLabel = (bigPic && bigPic.getAttribute("alt")) || DEFAULT_IMG_LABEL;

    recordDomAction("cart", `장바구니 (${cartCount})`, `${currentLabel} 장바구니에 담김 (9,000원)`);
    updateTelemetry(null, isDetailOpen ? "열림 (block)" : "닫힘 (none)", isDetailOpen);
    renderDomLog();
    showMessage(`🛒 '${currentLabel}' 상품을 장바구니에 담았습니다! (누적 ${cartCount}개)`, "cart");

    const cartBtn = document.querySelector("#cart-btn");
    burstFromElement(cartBtn, 32);
}

/**
 * 갤러리, 상세보기, 로그 초기 상태 복원
 */
function resetGallery() {
    actionCount = 0;
    cartCount = 0;
    isDetailOpen = false;
    domHistory.length = 0;

    const bigPic = document.querySelector("#cup");
    if (bigPic) {
        bigPic.setAttribute("src", DEFAULT_IMG_SRC);
        bigPic.setAttribute("alt", DEFAULT_IMG_LABEL);
    }

    const smallPics = document.querySelectorAll(".small");
    smallPics.forEach((img, idx) => {
        img.classList.toggle("is-selected", idx === 0);
    });

    const glowFrame = document.querySelector(".cup-glow-frame");
    if (glowFrame) {
        glowFrame.classList.remove("is-switched");
    }

    const detailBox = document.querySelector("#detail");
    const viewLink = document.querySelector("#view");
    if (detailBox) detailBox.style.display = "none";
    if (viewLink) {
        viewLink.textContent = "📖 상세 설명 보기 ▼";
        viewLink.setAttribute("aria-expanded", "false");
    }

    updateTelemetry("coffee-pink.jpg (핑크)", "닫힘 (none)", false);
    const imgPill = document.querySelector("#img-pill");
    if (imgPill) imgPill.classList.remove("is-active");

    renderDomLog();
    showMessage("🧹 상품 이미지와 상세 설명 보기를 초기 상태로 되돌렸습니다.", "info");

    const resetBtn = document.querySelector("#reset-btn");
    burstFromElement(resetBtn, 26);
}

window.showBig = showBig;
window.toggleDetail = toggleDetail;
window.resetGallery = resetGallery;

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
    renderDomLog();

    const smallPics = document.querySelectorAll(".small");
    for (let i = 0; i < smallPics.length; i++) {
        smallPics[i].addEventListener("click", function () {
            showBig(this);
        });
    }

    const viewLink = document.querySelector("#view");
    if (viewLink) {
        viewLink.addEventListener("click", toggleDetail);
    }

    const cartBtn = document.querySelector("#cart-btn");
    if (cartBtn) {
        cartBtn.addEventListener("click", addToCart);
    }

    const resetBtn = document.querySelector("#reset-btn");
    if (resetBtn) {
        resetBtn.addEventListener("click", resetGallery);
    }

    const bgCanvas = document.querySelector("#bg-particles");
    const bgCtx = bgCanvas && typeof bgCanvas.getContext === "function" ? bgCanvas.getContext("2d") : null;
    const fxCanvas = document.querySelector("#fx-burst-canvas");
    const fxCtx = fxCanvas && typeof fxCanvas.getContext === "function" ? fxCanvas.getContext("2d") : null;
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
        if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(renderAllParticles);
        }
    }

    if (bgCtx || fxCtx) {
        resizeCanvases();
        initAmbientStars();
        window.addEventListener("resize", () => {
            resizeCanvases();
            initAmbientStars();
        });
        if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(renderAllParticles);
        }
    }

    const parallaxEls = document.querySelectorAll("[data-parallax]");
    if (
        parallaxEls.length > 0 &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(pointer: fine)").matches
    ) {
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
