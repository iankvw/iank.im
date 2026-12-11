"use strict";

/**
 * 14주차 과제1 - ES6 Class 기반 대한민국 자동차 브랜드 쇼룸
 *
 * 1) Country 클래스는 나라 이름과 나라에 해당되는 자동차 브랜드 정보를 리스트로 들고 있다. (name, brands)
 * 2) Brand 클래스는 브랜드 이름과 차량 모델 정보를 리스트로 들고 있다. (name, cars)
 * 3) Car 클래스는 차량 이름과 출시년도 정보를 들고 있다. (name, year)
 * 4) Sedan 클래스는 Car를 상속하며 drive() 실행 시 `${this.name}가 부드럽게 주행합니다.` 반환
 * 5) Suv 클래스는 Car를 상속하며 offroad() 실행 시 `${this.name}가 오프로드를 달립니다.` 반환
 * 6) LuxuryCar 클래스(개별 브랜드 제네시스)는 Car를 상속하며 cruise() 실행 시 `${this.name} 모델이 프리미엄 크루즈 주행을 합니다.` 반환
 */

// 예시 원시 데이터
const hyundaiCars = [
    { name: "아반떼", year: 2024 },
    { name: "쏘나타", year: 2024 },
    { name: "그랜저", year: 2025 },
    { name: "베르나", year: 2023 }
];

const kiaCars = [
    { name: "쏘렌토", year: 2024 },
    { name: "스포티지", year: 2025 },
    { name: "셀토스", year: 2024 },
    { name: "니로", year: 2024 }
];

const genesisCars = [
    { name: "G80", year: 2025 },
    { name: "G90", year: 2025 },
    { name: "GV80", year: 2024 },
    { name: "GV70", year: 2024 }
];

// 1) Country 클래스
class Country {
    name;
    brands;

    constructor(name, brands) {
        this.name = name;
        this.brands = brands;
    }
}

// 2) Brand 클래스
class Brand {
    name;
    cars;

    constructor(name, cars) {
        this.name = name;
        this.cars = cars;
    }
}

// 3) Car 클래스
class Car {
    name;
    year;

    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
}

// 4) Sedan 클래스
class Sedan extends Car {
    drive() {
        return `${this.name}가 부드럽게 주행합니다.`;
    }
}

// 5) Suv 클래스
class Suv extends Car {
    offroad() {
        return `${this.name}가 오프로드를 달립니다.`;
    }
}

// 6) LuxuryCar 클래스 (개별 브랜드 제네시스 전용)
class LuxuryCar extends Car {
    cruise() {
        return `${this.name} 모델이 프리미엄 크루즈 주행을 합니다.`;
    }
}

// --- map()을 활용한 인스턴스 생성 ---
const cHyundaiCars = hyundaiCars.map(
    (x) => new Sedan(x.name, x.year)
);

const cKiaCars = kiaCars.map(
    (x) => new Suv(x.name, x.year)
);

const cGenesisCars = genesisCars.map(
    (x) => new LuxuryCar(x.name, x.year)
);

// 브랜드 인스턴스 생성
const hyundaiBrand = new Brand("현대", cHyundaiCars);
const kiaBrand = new Brand("기아", cKiaCars);
const genesisBrand = new Brand("제네시스", cGenesisCars);

// 국가 인스턴스 생성 (최종 데이터 구조)
const korea = new Country("대한민국", [
    hyundaiBrand,
    kiaBrand,
    genesisBrand
]);

// --- 동작 확인 ---
console.log(korea);
console.log(korea.brands[0].cars[0].drive()); // 아반떼가 부드럽게 주행합니다.
console.log(korea.brands[1].cars[0].offroad()); // 쏘렌토가 오프로드를 달립니다.
console.log(korea.brands[2].cars[0].cruise()); // G80 모델이 프리미엄 크루즈 주행을 합니다.

// ==========================================================================
// 브라우저 인터랙티브 쇼룸 UI 컨트롤러 (Node.js 단독 실행 시 안전하게 건너뜀)
// ==========================================================================
if (typeof document !== "undefined" && typeof window !== "undefined") {
    let runCount = 0;
    const runHistory = [];
    const MAX_HISTORY = 6;

    const brandMetaMap = {
        hyundai: {
            index: 0,
            icon: "🚙",
            badge: "Sedan · drive()",
            themeClass: "theme-hyundai",
            msgType: "hyundai"
        },
        kia: {
            index: 1,
            icon: "🛻",
            badge: "Suv · offroad()",
            themeClass: "theme-kia",
            msgType: "kia"
        },
        genesis: {
            index: 2,
            icon: "🏎️",
            badge: "LuxuryCar · cruise()",
            themeClass: "theme-genesis",
            msgType: "genesis"
        }
    };

    /**
     * 차량 인스턴스의 타입에 따라 고유 메소드를 실행하고 결과 메타데이터 반환
     * @param {Car} car
     * @returns {{ methodName: string, message: string, classType: string }}
     */
    function executeCarAction(car) {
        if (car instanceof Sedan) {
            return {
                methodName: "drive()",
                message: car.drive(),
                classType: "Sedan"
            };
        }
        if (car instanceof Suv) {
            return {
                methodName: "offroad()",
                message: car.offroad(),
                classType: "Suv"
            };
        }
        if (car instanceof LuxuryCar) {
            return {
                methodName: "cruise()",
                message: car.cruise(),
                classType: "LuxuryCar"
            };
        }
        return {
            methodName: "info()",
            message: `${car.name} (${car.year})`,
            classType: "Car"
        };
    }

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
     * @param {string} type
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
     * 텔레메트리 UI(선택 브랜드, 호출 메소드, 실행 횟수) 동기화
     * @param {string} brandText
     * @param {string} methodText
     * @param {boolean} isActive
     */
    function updateTelemetry(brandText, methodText, isActive) {
        const brandStatusEl = document.querySelector("#brand-status");
        const methodStatusEl = document.querySelector("#method-status");
        const brandPill = document.querySelector("#brand-pill");
        const methodPill = document.querySelector("#method-pill");
        const countPill = document.querySelector("#run-count-pill");

        if (brandStatusEl) brandStatusEl.textContent = brandText;
        if (methodStatusEl) methodStatusEl.textContent = methodText;
        if (countPill) countPill.textContent = `🚗 실행: ${runCount}회`;

        if (brandPill) brandPill.classList.toggle("is-active", isActive);
        if (methodPill) methodPill.classList.toggle("is-active", isActive);
    }

    /**
     * 선택된 브랜드 버튼 강조 상태 갱신
     * @param {string|null} activeBrandKey
     */
    function setActiveButton(activeBrandKey) {
        const buttons = document.querySelectorAll(".brand-btn");
        buttons.forEach((btn) => {
            btn.classList.toggle("is-active", btn.dataset.brand === activeBrandKey);
        });
    }

    /**
     * 차량 실행 카드 그리드(#car-result-grid) 렌더링
     * @param {string|null} brandKey
     * @param {Brand|null} brand
     * @param {number} highlightIndex
     */
    function renderCarGrid(brandKey, brand, highlightIndex = -1) {
        const gridEl = document.querySelector("#car-result-grid");
        if (!gridEl) return;

        if (!brandKey || !brand) {
            gridEl.innerHTML = `<div class="empty-grid-hint">🚗 상단의 <strong>[현대]</strong> · <strong>[기아]</strong> · <strong>[제네시스]</strong> 버튼을 클릭하면 해당 브랜드의 ES6 클래스 인스턴스가 실행됩니다!</div>`;
            return;
        }

        const meta = brandMetaMap[brandKey];
        let html = "";
        brand.cars.forEach((car, idx) => {
            const action = executeCarAction(car);
            const highlightClass = idx === highlightIndex ? " is-highlighted" : "";
            html += `
                <article class="car-card ${meta.themeClass}${highlightClass}">
                    <div class="car-card-header">
                        <span class="car-class-badge">${escapeHtml(action.classType)}</span>
                        <span class="car-year">${escapeHtml(String(car.year))}년형</span>
                    </div>
                    <h4 class="car-name">${meta.icon} ${escapeHtml(car.name)}</h4>
                    <p class="car-action-output">${escapeHtml(action.message)}</p>
                    <button type="button" class="car-run-btn" data-brand="${escapeHtml(brandKey)}" data-index="${idx}">
                        ▶ 단독 시승 (${escapeHtml(action.methodName)})
                    </button>
                </article>
            `;
        });
        gridEl.innerHTML = html;
    }

    /**
     * 최근 실행 로그(#run-log) 렌더링
     */
    function renderRunLog() {
        const logEl = document.querySelector("#run-log");
        if (!logEl) return;

        if (runHistory.length === 0) {
            logEl.innerHTML = `<li class="empty-list-hint">📋 아직 실행된 클래스 메소드가 없습니다. 위 브랜드 버튼을 눌러 프로그램을 실행해 보세요!</li>`;
            return;
        }

        let html = "";
        for (let i = 0; i < runHistory.length; i++) {
            const entry = runHistory[i];
            const classes = ["log-item"];
            if (i === 0) classes.push("new-item");

            html += `
                <li class="${classes.join(" ")}">
                    <div class="log-left">
                        <span class="log-num">#${String(entry.seq).padStart(2, "0")}</span>
                        <span class="log-text">${escapeHtml(entry.label)}</span>
                    </div>
                    <span class="log-meta">
                        <span class="log-badge ${escapeHtml(entry.brandKey)}">${escapeHtml(entry.badge)}</span>
                        <span class="log-time">${escapeHtml(entry.time)}</span>
                    </span>
                </li>
            `;
        }
        logEl.innerHTML = html;
    }

    /**
     * 실행 히스토리 기록 추가 (최대 6개 유지)
     * @param {string} brandKey
     * @param {string} badge
     * @param {string} label
     */
    function recordRun(brandKey, badge, label) {
        runCount += 1;
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");

        runHistory.unshift({
            seq: runCount,
            brandKey,
            badge,
            label,
            time: `${hh}:${mm}:${ss}`
        });

        if (runHistory.length > MAX_HISTORY) {
            runHistory.length = MAX_HISTORY;
        }
    }

    /**
     * 지정 요소의 화면 중앙 좌표 기준으로 잭팟 폭죽 버스트 발사
     * @param {HTMLElement|null} triggerEl
     * @param {number} count
     */
    function burstFromElement(triggerEl, count = 34) {
        if (!triggerEl || typeof triggerEl.getBoundingClientRect !== "function") return;
        const rect = triggerEl.getBoundingClientRect();
        spawnJackpotBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
    }

    /**
     * 브랜드 버튼 클릭 시 해당 브랜드의 모든 차량 인스턴스 메소드 실행
     * @param {"hyundai"|"kia"|"genesis"} brandKey
     * @param {HTMLElement|null} triggerEl
     */
    function runBrandProgram(brandKey, triggerEl = null) {
        const meta = brandMetaMap[brandKey];
        if (!meta) return;

        const brand = korea.brands[meta.index];
        if (!brand) return;

        const results = brand.cars.map((car) => executeCarAction(car));
        console.log(`[${korea.name} > ${brand.name}] 실행 결과:`, results.map((r) => r.message));

        setActiveButton(brandKey);
        recordRun(
            brandKey,
            meta.badge,
            `${korea.name} · ${brand.name} (${brand.cars.length}대): ${results[0].message}`
        );
        updateTelemetry(`${korea.name} · ${brand.name}`, meta.badge, true);
        renderCarGrid(brandKey, brand, -1);
        renderRunLog();
        showMessage(
            `${meta.icon} [${korea.name} > ${brand.name}] ${brand.cars.length}개 차량 인스턴스 실행 완료! (${results[0].message})`,
            meta.msgType
        );

        const targetEl = triggerEl || document.querySelector(`#btn-${brandKey}`);
        burstFromElement(targetEl, 36);
    }

    /**
     * 개별 차량 카드에서 단독 시승 버튼 클릭 시 해당 인스턴스 메소드만 실행
     * @param {"hyundai"|"kia"|"genesis"} brandKey
     * @param {number} carIndex
     * @param {HTMLElement|null} triggerEl
     */
    function runSingleCar(brandKey, carIndex, triggerEl = null) {
        const meta = brandMetaMap[brandKey];
        if (!meta) return;

        const brand = korea.brands[meta.index];
        const car = brand ? brand.cars[carIndex] : null;
        if (!car) return;

        const action = executeCarAction(car);
        console.log(`[${brand.name} > ${car.name}] ${action.methodName} => ${action.message}`);

        setActiveButton(brandKey);
        recordRun(
            brandKey,
            `${action.classType} · ${action.methodName}`,
            `${brand.name} ${car.name} (${car.year}): ${action.message}`
        );
        updateTelemetry(`${brand.name} · ${car.name}`, `${action.classType}.${action.methodName}`, true);
        renderCarGrid(brandKey, brand, carIndex);
        renderRunLog();
        showMessage(`✨ [${brand.name} ${car.name} 단독 시승] ${action.message}`, meta.msgType);
        burstFromElement(triggerEl, 28);
    }

    /**
     * 쇼룸 실행 상태 및 로그 초기화
     */
    function resetShowroomState() {
        runCount = 0;
        runHistory.length = 0;

        setActiveButton(null);
        updateTelemetry("대기 중", "버튼을 클릭하세요", false);
        renderCarGrid(null, null, -1);
        renderRunLog();
        showMessage("🧹 실행 기록과 차량 표시를 초기 상태로 되돌렸습니다.", "info");

        const resetBtn = document.querySelector("#reset-log-btn");
        burstFromElement(resetBtn, 26);
    }

    window.runBrandProgram = runBrandProgram;
    window.runSingleCar = runSingleCar;
    window.resetShowroomState = resetShowroomState;

    // ======================================================================
    // 배경 별가루 캔버스 + 최상단(z-index: 1200) 폭발 버스트 캔버스 + 패럴랙스
    // ======================================================================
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
        renderCarGrid(null, null, -1);
        renderRunLog();

        const btnHyundai = document.querySelector("#btn-hyundai");
        const btnKia = document.querySelector("#btn-kia");
        const btnGenesis = document.querySelector("#btn-genesis");
        const resetBtn = document.querySelector("#reset-log-btn");
        const carGrid = document.querySelector("#car-result-grid");

        if (btnHyundai) {
            btnHyundai.addEventListener("click", () => runBrandProgram("hyundai", btnHyundai));
        }
        if (btnKia) {
            btnKia.addEventListener("click", () => runBrandProgram("kia", btnKia));
        }
        if (btnGenesis) {
            btnGenesis.addEventListener("click", () => runBrandProgram("genesis", btnGenesis));
        }
        if (resetBtn) {
            resetBtn.addEventListener("click", resetShowroomState);
        }
        if (carGrid) {
            carGrid.addEventListener("click", (event) => {
                const targetBtn = event.target.closest(".car-run-btn");
                if (!targetBtn) return;
                const brandKey = targetBtn.dataset.brand;
                const carIndex = Number.parseInt(targetBtn.dataset.index || "-1", 10);
                if (brandKey && carIndex >= 0) {
                    runSingleCar(brandKey, carIndex, targetBtn);
                }
            });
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
}
