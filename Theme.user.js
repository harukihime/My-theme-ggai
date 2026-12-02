// ==UserScript==
// @name         Chiikawa Theme v2
// @author       Lang Suong
// @namespace    http://aistudio.google.com/
// @version      4.1.2
// @description  Chiikawa Theme + Siêu mượt chống lag
// @match        https://aistudio.google.com/*
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/harukihime/My-theme-ggai/refs/heads/main/Theme.user.js
// @downloadURL  https://raw.githubusercontent.com/harukihime/My-theme-ggai/refs/heads/main/Theme.user.js
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      docs.google.com
// ==/UserScript==

(function () {
    'use strict';

    const presets = {
        pink:      { name: 'Hồng Phấn Chiikawa', desc: 'Hồng phấn · kem sữa', bg: '#FCD5E1', card: '#FFF8FA', border: '#C98A9C', accent: '#FBBFD1', text: '#6B4F4F', btnText: '#5E4242', subBg: '#FFEDF3', isDark: false },
        lavender:  { name: 'Tím Lavender Pastel', desc: 'Tím mộng mơ trắng kem', bg: '#D7D4F0', card: '#F9F8FF', border: '#9591B8', accent: '#DFD8FF', text: '#565278', btnText: '#4B466E', subBg: '#EEECFF', isDark: false },
        blue:      { name: 'Xanh Trời Hachiware', desc: 'Xanh da trời · mây trắng', bg: '#D1E9FF', card: '#F6FBFF', border: '#7EA8C9', accent: '#C0E1FF', text: '#476178', btnText: '#3A5268', subBg: '#E7F4FF', isDark: false },
        yellow:    { name: 'Vàng Kem Usagi', desc: 'Vàng bơ · kem vani', bg: '#FCEFA8', card: '#FFFDF6', border: '#C4A76C', accent: '#FFE488', text: '#6B5A3E', btnText: '#5C4C31', subBg: '#FFF7D6', isDark: false },
        matcha:    { name: 'Xanh Matcha Bạc Hà', desc: 'Matcha dịu · kem sữa', bg: '#D2EEDE', card: '#F6FCF8', border: '#7FB392', accent: '#BBE6CD', text: '#3F634D', btnText: '#33523F', subBg: '#E7F7ED', isDark: false },
        peach:     { name: 'Cam Đào Sữa', desc: 'Đào ngọt · kem ấm', bg: '#FFDEC9', card: '#FFF9F6', border: '#D4947A', accent: '#FFCCB0', text: '#6E4C3E', btnText: '#5E3E31', subBg: '#FFEDE4', isDark: false },
        milktea:   { name: 'Nâu Trà Sữa Kem', desc: 'Trà sữa · bánh quy', bg: '#E8D7C3', card: '#FDF9F5', border: '#9E826C', accent: '#DEC2A4', text: '#5C4738', btnText: '#4D3A2D', subBg: '#F4EBE0', isDark: false },
        milkwhite: { name: 'Trắng Sữa Tối Giản', desc: 'Sáng nhẹ · tối giản', bg: '#E8E8F0', card: '#FBFBFE', border: '#A3A3B2', accent: '#DCDCE8', text: '#4A4A58', btnText: '#3A3A47', subBg: '#F2F2F8', isDark: false },
        dark_lavender: { name: 'Đen Tím Đêm', desc: 'Tối dịu · tím đêm', bg: '#12121A', card: '#1E1E2B', border: '#A7A0DC', accent: '#353152', text: '#EEECF8', btnText: '#F5F3FF', subBg: '#252536', isDark: true },
        dark_pink:     { name: 'Đen Hồng Berry', desc: 'Tối · hồng dâu', bg: '#161216', card: '#241C24', border: '#E59CB5', accent: '#4D2C3A', text: '#FCEEF3', btnText: '#FFF0F5', subBg: '#2E222D', isDark: true },
        dark_blue:     { name: 'Đen Xanh Biển', desc: 'Tối · xanh biển sâu', bg: '#10151C', card: '#1A2330', border: '#87BFE6', accent: '#273D52', text: '#EBF6FF', btnText: '#F0F8FF', subBg: '#212C3B', isDark: true },
        dark_matcha:   { name: 'Đen Xanh Matcha', desc: 'Tối · matcha rừng', bg: '#101714', card: '#1A2721', border: '#8AD1A8', accent: '#264234', text: '#ECFDF3', btnText: '#F0FFF6', subBg: '#203129', isDark: true },
        dark_oled:     { name: 'Đen Thuần OLED', desc: 'Đen tuyền tiết kiệm pin', bg: '#08080A', card: '#16161B', border: '#7C7C8E', accent: '#2A2A35', text: '#F2F2F7', btnText: '#FFFFFF', subBg: '#1D1D24', isDark: true }
    };

    const defaultOOCs = [
        { label: '✍️ Chi tiết hơn', text: '[OOC: Hãy miêu tả chi tiết hơn về bối cảnh, hành động và nội tâm nhân vật, không tóm tắt.]' },
        { label: '💬 Đúng tính cách', text: '[OOC: Giữ đúng tính cách nhân vật, đối thoại tự nhiên và tiếp tục mạch truyện.]' },
        { label: '🔄 Viết lại', text: '[OOC: Hãy viết lại phản hồi trước đó với văn phong mượt mà và cảm xúc hơn.]' }
    ];

    const CORNER_EMOTES = ['♡', '(˶ᵔ ᵕ ᵔ˶)', '✦', '( ˘͈ ᵕ ˘͈♡)', '♪', '(˶˃ ᵕ ˂˶)'];

    const defaultConfig = {
        font: "'Lexend', sans-serif",
        headingFont: "'Lexend', sans-serif",
        monoFont: "'Noto Sans Mono', monospace",
        fontSize: 14,
        themePreset: 'lavender',
        customColors: { bg: '#D7D4F0', card: '#F9F8FF', border: '#9591B8', accent: '#DFD8FF', text: '#565278' },
        showNoteDeco: true,
        hideThinking: false,
        collapseOldTurns: true,
        ultraLightMode: true,
        keepRecentCount: 6,
        lockBubble: false,
        userName: 'Bé Mây',
        aiName: '',
        chatProfiles: {},
        musicName: 'Chưa chọn nhạc',
        musicType: 'local',
        musicYtId: '',
        musicVolume: 0.7,
        bubbleX: null,
        bubbleY: null,
        oocList: defaultOOCs
    };

    let cachedCfg = null;
    function getConfig() {
        if (cachedCfg) return cachedCfg;
        try {
            const saved = JSON.parse(localStorage.getItem('chiikawa_cfg_v21') || localStorage.getItem('chiikawa_cfg_v20') || '{}');
            cachedCfg = {
                ...defaultConfig, ...saved,
                customColors: { ...defaultConfig.customColors, ...(saved.customColors || {}) },
                chatProfiles: (saved.chatProfiles && typeof saved.chatProfiles === 'object') ? saved.chatProfiles : {},
                oocList: Array.isArray(saved.oocList) ? saved.oocList : defaultOOCs
            };
        } catch { cachedCfg = { ...defaultConfig }; }
        return cachedCfg;
    }

    function hexToRgb(hex) {
        const clean = hex.replace('#', '');
        const bigint = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
    }
    function isDarkHex(hex) { const [r, g, b] = hexToRgb(hex); return (r * 0.299 + g * 0.587 + b * 0.114) < 130; }
    function getPalette(cfg) {
        if (cfg.themePreset === 'custom') {
            const c = cfg.customColors, dark = isDarkHex(c.card);
            return { bg: c.bg, card: c.card, border: c.border, accent: c.accent, text: c.text, btnText: isDarkHex(c.accent) ? '#FFFFFF' : '#3B3648', subBg: dark ? '#22222C' : c.card, isDark: dark };
        }
        return presets[cfg.themePreset] || presets.lavender;
    }

    function startDinoLoader() {
        if (document.getElementById('ck-dino-loader')) return;
        const cfg = getConfig(), pal = getPalette(cfg), dF = pal.isDark ? '#B8B9C4' : '#8A8D96', gC = pal.border;
        const rc = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
        const bodyRects = rc(17,1,8,2,dF)+rc(15,3,12,1.2,dF)+rc(16,4,10,4.5,dF)+rc(26,5,1.2,3.2,dF)+rc(19,9.2,6,1.3,dF)+rc(13,5,3,1,'#18181C')+rc(16,5,4.5,3,'#18181C')+rc(20.5,5.5,1,1,'#18181C')+rc(21.5,5,4.5,3,'#18181C')+rc(17,5.7,1,1,'#FFF')+rc(18,6.7,1,1,'#FFF')+rc(22.5,5.7,1,1,'#FFF')+rc(23.5,6.7,1,1,'#FFF')+rc(15,8.5,4,4,dF)+rc(10,11.5,9,7,dF)+rc(11,18.5,6.5,1.6,dF)+rc(8,13.5,2,4.5,dF)+rc(6,11.5,2,4.5,dF)+rc(4.5,9.5,1.5,4,dF)+rc(19,13,2.5,1.3,dF)+rc(20.5,14.3,1,1.2,dF);
        const legsA = rc(11,20,2,4.5,dF)+rc(11,24.5,3.2,1.3,dF)+rc(15.5,20,2,2.2,dF)+rc(15.5,22.2,3,1.2,dF);
        const legsB = rc(11,20,2,2.2,dF)+rc(11,22.2,3,1.2,dF)+rc(15.5,20,2,4.5,dF)+rc(15.5,24.5,3.2,1.3,dF);
        const caro2 = `color-mix(in srgb, ${pal.border} 52%, ${pal.card})`;

        const loaderStyle = document.createElement('style');
        loaderStyle.id = 'ck-dino-loader-style';
        loaderStyle.textContent = `#ck-dino-loader{position:fixed;inset:0;z-index:2147483647;background:${pal.bg};color:${pal.text};font-family:${cfg.font};display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity .28s ease;user-select:none;will-change:opacity}#ck-dino-loader.ck-loader-done{opacity:0;pointer-events:none}.ck-dino-stage{position:relative;width:236px;display:flex;flex-direction:column;align-items:center}.ck-dino-track{position:relative;width:210px;height:66px}.ck-dino-runner{position:absolute;left:0;bottom:0;width:74px;height:60px;will-change:transform}.ck-dino-bob{position:relative;width:74px;height:60px;will-change:transform;animation:ck-dino-bob .26s ease-in-out infinite}.ck-dino-frame{position:absolute;inset:0;width:74px;height:60px;display:block;will-change:opacity}.ck-dino-f1{animation:ck-f1 .22s steps(1) infinite}.ck-dino-f2{animation:ck-f2 .22s steps(1) infinite}@keyframes ck-dino-bob{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-3px,0)}}@keyframes ck-f1{0%,49%{opacity:1}50%,100%{opacity:0}}@keyframes ck-f2{0%,49%{opacity:0}50%,100%{opacity:1}}.ck-dino-ground{width:220px;height:3px;background:${gC};border-radius:999px;margin-top:-2px;position:relative;overflow:hidden}.ck-dino-pebbles-wrap{width:220px;height:10px;overflow:hidden;position:relative}.ck-dino-pebbles{width:360px;height:10px;background-image:radial-gradient(${gC} 1.4px,transparent 1.5px),radial-gradient(${gC} 1.2px,transparent 1.3px);background-size:46px 10px,92px 10px;background-position:0 2px,22px 6px;will-change:transform;animation:ck-pebbles-run 1.15s linear infinite;opacity:.75}@keyframes ck-pebbles-run{from{transform:translate3d(0,0,0)}to{transform:translate3d(-92px,0,0)}}.ck-dino-bar-wrap{position:relative;width:196px;height:13px;border-radius:999px;background:${pal.card};border:2px solid ${pal.border};overflow:hidden;margin-top:10px}.ck-dino-bar-fill{position:absolute;inset:0;overflow:hidden;clip-path:inset(0 100% 0 0);will-change:clip-path}.ck-dino-caro{position:absolute;top:0;left:0;width:calc(100% + 24px);height:100%;background-color:${pal.accent};background-image:repeating-conic-gradient(${pal.accent} 0% 25%,${caro2} 0% 50%);background-size:12px 12px;will-change:transform;animation:ck-caro-run .45s linear infinite}@keyframes ck-caro-run{from{transform:translate3d(0,0,0)}to{transform:translate3d(-12px,0,0)}}.ck-dino-pct{margin-top:8px;font-size:13px;font-weight:700;letter-spacing:.04em;color:${pal.text};font-variant-numeric:tabular-nums}`;
        document.documentElement.appendChild(loaderStyle);
        const loader = document.createElement('div');
        loader.id = 'ck-dino-loader';
        loader.innerHTML = `<div class="ck-dino-stage"><div class="ck-dino-track"><div class="ck-dino-runner" id="ck-dino-runner"><div class="ck-dino-bob"><svg class="ck-dino-frame ck-dino-f1" viewBox="0 0 36 28" shape-rendering="crispEdges">${bodyRects + legsA}</svg><svg class="ck-dino-frame ck-dino-f2" viewBox="0 0 36 28" shape-rendering="crispEdges">${bodyRects + legsB}</svg></div></div></div><div class="ck-dino-ground"></div><div class="ck-dino-pebbles-wrap"><div class="ck-dino-pebbles"></div></div><div class="ck-dino-bar-wrap"><div class="ck-dino-bar-fill" id="ck-dino-bar-fill"><div class="ck-dino-caro"></div></div></div><div class="ck-dino-pct" id="ck-dino-pct">0%</div></div>`;
        document.documentElement.appendChild(loader);

        let pct = 0, lastIntPct = -1, finishing = false, noSpinnerSince = 0, lastCheckTs = 0, lastFrameTs = performance.now();
        const startTs = Date.now(), barEl = loader.querySelector('#ck-dino-bar-fill'), pctEl = loader.querySelector('#ck-dino-pct'), runnerEl = loader.querySelector('#ck-dino-runner');
        function isSpinnerVisible() {
            const list = document.querySelectorAll('mat-spinner, mat-progress-spinner, .mdc-circular-progress');
            for (let i = 0; i < list.length; i++) {
                const st = getComputedStyle(list[i]);
                if (st.display !== 'none' && st.visibility !== 'hidden' && parseFloat(st.opacity) > 0.05) return true;
            }
            return false;
        }
        function isAppReady() {
            if (document.readyState === 'loading') return false;
            if (isSpinnerVisible()) { noSpinnerSince = 0; return false; }
            const now = Date.now();
            if (!noSpinnerSince) noSpinnerSince = now;
            const path = location.pathname || '';
            const isSavedChat = /\/prompts\/[^/?#]+/i.test(path) && !/\/prompts\/new_chat/i.test(path);
            if (isSavedChat) {
                const decTurn = document.querySelector('ms-chat-turn[data-ck-decorated="1"]');
                if (decTurn && decTurn.firstElementChild) return true;
                const anyTurn = document.querySelector('ms-chat-turn');
                if (anyTurn && anyTurn.firstElementChild && (now - noSpinnerSince > 650)) return true;
                if (document.querySelector('ms-prompt-box') && (now - noSpinnerSince > 2500)) return true;
                return false;
            }
            return !!(document.querySelector('ms-prompt-box, ms-history, ms-history-v2, ms-library') && (now - noSpinnerSince > 350));
        }
        function tick(nowTs) {
            const dt = Math.min(40, Math.max(8, nowTs - lastFrameTs));
            lastFrameTs = nowTs;
            if (!finishing && (nowTs - lastCheckTs > 200)) {
                lastCheckTs = nowTs;
                if (isAppReady() || (Date.now() - startTs) > 28000) finishing = true;
            }
            if (finishing) pct = Math.min(100, pct + Math.max(0.85, (100 - pct) * 0.13) * (dt / 16));
            else {
                const cap = 94, speed = pct < 40 ? 0.55 : (pct < 72 ? 0.22 : (pct < 88 ? 0.08 : 0.025));
                pct = Math.min(cap, pct + speed * (dt / 16));
            }
            const frac = pct / 100;
            if (barEl) barEl.style.clipPath = `inset(0 ${(100 - pct).toFixed(2)}% 0 0)`;
            if (runnerEl) runnerEl.style.transform = `translate3d(${(frac * 136).toFixed(2)}px,0,0)`;
            const intPct = Math.round(pct);
            if (pctEl && intPct !== lastIntPct) { lastIntPct = intPct; pctEl.textContent = intPct + '%'; }
            if (finishing && intPct >= 100) {
                setTimeout(() => { loader.classList.add('ck-loader-done'); setTimeout(() => { loader.remove(); loaderStyle.remove(); }, 280); }, 160);
                return;
            }
            requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }
    startDinoLoader();

    function bootApp() {
        const fontLink = document.createElement('link');
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700&family=Be+Vietnam+Pro:wght@400;600;700&family=Comfortaa:wght@500;700&family=Cormorant+Garamond:wght@600;700&family=Dancing+Script:wght@600;700&family=Fira+Code:wght@400;600&family=Fraunces:wght@600;700&family=IBM+Plex+Mono:wght@400;600&family=Inconsolata:wght@400;600&family=Itim&family=JetBrains+Mono:wght@400;600&family=Lexend:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,700;1,400&family=Mali:wght@400;600;700&family=Merriweather:wght@400;700&family=Montserrat:wght@400;600;700&family=Noto+Sans+Mono:wght@400;600&family=Nunito:wght@400;600;700&family=Pacifico&family=Pangolin&family=Patrick+Hand&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700&family=Quicksand:wght@500;600;700&family=Readex+Pro:wght@400;600;700&family=Roboto+Mono:wght@400;600&family=Source+Code+Pro:wght@400;600&family=Space+Mono:wght@400;700&family=Sriracha&family=Vollkorn:wght@500;700&display=swap';
        document.head.appendChild(fontLink);

        const DB_NAME = 'ChiikawaThemeDB', STORE_NAME = 'assets';
        function openDB() { return new Promise((res, rej) => { const r = indexedDB.open(DB_NAME, 1); r.onupgradeneeded = () => r.result.createObjectStore(STORE_NAME); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
        async function saveAsset(k, v) { const db = await openDB(); return new Promise(res => { const tx = db.transaction(STORE_NAME, 'readwrite'); tx.objectStore(STORE_NAME).put(v, k); tx.oncomplete = () => res(); }); }
        async function getAsset(k) { const db = await openDB(); return new Promise(res => { const tx = db.transaction(STORE_NAME, 'readonly'); const req = tx.objectStore(STORE_NAME).get(k); req.onsuccess = () => res(req.result); req.onerror = () => res(null); }); }

        let newChatTempChar = { aiName: '', aiAvt: null };
        function getCurrentChatId() { const m = location.pathname.match(/\/prompts\/([^/?#]+)/i); return (m && m[1]) ? m[1] : 'new_chat'; }
        function getCurrentCharName() {
            const chatId = getCurrentChatId();
            if (chatId === 'new_chat') return newChatTempChar.aiName || '';
            const profiles = getConfig().chatProfiles || {};
            return (profiles[chatId] && profiles[chatId].aiName) ? profiles[chatId].aiName : '';
        }
        function setCurrentCharName(nameVal) {
            const chatId = getCurrentChatId(), cleanName = nameVal || '';
            if (chatId === 'new_chat') { newChatTempChar.aiName = cleanName; refreshAllChatHeaders(); return; }
            const cur = getConfig(); cur.chatProfiles[chatId] = { ...(cur.chatProfiles[chatId] || {}), aiName: cleanName };
            setConfig(cur, { headers: true });
        }

        function setConfig(newCfg, opts = null) {
            cachedCfg = newCfg;
            localStorage.setItem('chiikawa_cfg_v21', JSON.stringify(newCfg));
            applyThemeVars();
            if (!opts || opts.headers) refreshAllChatHeaders();
            if (!opts || opts.collapse) applyAntiLagCollapse();
            if (!opts || opts.thinking) syncHideThinking();
            if (!opts || opts.ooc) renderQuickOOCBar();
        }

        function buildStarDataUrl(outerFill, midFill, centerFill, strokeCol) {
            const p = "M10.47 5Q12 1.6 13.53 5Q15.06 8.39 18.76 8.8Q22.46 9.2 19.7 11.7Q16.95 14.21 17.71 17.85Q18.47 21.5 15.23 19.65Q12 17.8 8.77 19.65Q5.53 21.5 6.29 17.85Q7.05 14.21 4.3 11.7Q1.54 9.2 5.24 8.8Q8.94 8.39 10.47 5Z";
            return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='${p}' fill='${outerFill}' stroke='${strokeCol}' stroke-width='1.7' stroke-linejoin='round'/><path transform='translate(12 12.6) scale(.58) translate(-12 -12.6)' d='${p}' fill='${midFill}'/><path transform='translate(12 12.6) scale(.32) translate(-12 -12.6)' d='${p}' fill='${centerFill}'/></svg>`)}")`;
        }
        function extractYouTubeId(url) { const m = (url || '').match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i); return m ? m[1] : null; }

        const NARUTO_BADGE_SVG = `<svg viewBox="0 0 32 32" width="26" height="26" style="display:block;"><path d="M27.4 16 Q30.68 19.93 25.87 21.7 Q26.75 26.75 21.7 25.87 Q19.93 30.68 16 27.4 Q12.07 30.68 10.3 25.87 Q5.25 26.75 6.13 21.7 Q1.32 19.93 4.6 16 Q1.32 12.07 6.13 10.3 Q5.25 5.25 10.3 6.13 Q12.07 1.32 16 4.6 Q19.93 1.32 21.7 6.13 Q26.75 5.25 25.87 10.3 Q30.68 12.07 27.4 16 Z" fill="#FFFFFF" stroke="#C8C8D4" stroke-width="1.6" stroke-linejoin="round"/><path d="M19.8 11.2 C16.5 9.2 11.2 10.8 10.6 15.6 C10.0 20.6 14.8 23.2 18.8 21.4 C22.4 19.7 22.8 14.8 19.4 13.0 C16.4 11.4 13.6 13.6 14.2 16.6 C14.7 18.8 17.6 19.0 18.2 16.8" fill="none" stroke="#FFD6E4" stroke-width="2.1" stroke-linecap="round"/></svg>`;
        const COPY_ICON_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
        const FLOWER_SVG = `<svg viewBox="0 0 60 60" width="48" height="48"><path d="M30 8 C35 3, 45 8, 42 16 C50 14, 55 24, 48 30 C55 36, 48 46, 40 43 C42 52, 32 56, 27 48 C20 55, 10 49, 14 40 C6 40, 5 29, 13 26 C7 19, 15 10, 23 15 C23 9, 27 8, 30 8 Z" fill="#FFFFFF" stroke="#9591B8" stroke-width="3"/><path d="M30 13 C34 9, 41 13, 39 19 C45 18, 49 25, 44 30 C49 34, 44 41, 38 39 C39 46, 32 49, 28 43 C23 48, 16 44, 19 37 C13 37, 12 29, 18 27 C13 22, 19 15, 25 19 C25 14, 28 13, 30 13 Z" fill="#FFB8CE" stroke="#5A4A60" stroke-width="2"/><circle cx="28" cy="27" r="1.8" fill="#FFE66D"/><circle cx="33" cy="29" r="1.8" fill="#FFE66D"/><circle cx="29" cy="33" r="1.8" fill="#FFE66D"/></svg>`;
        const COOKIE_SVG = `<svg viewBox="0 0 60 60" width="48" height="48"><circle cx="30" cy="30" r="23" fill="#FFFFFF" stroke="#9591B8" stroke-width="3"/><circle cx="30" cy="30" r="18" fill="#F6E5A7" stroke="#5A4A60" stroke-width="2.2"/><path d="M22 23 Q30 19 38 24 M20 31 Q30 27 40 32 M23 38 Q30 35 37 39" fill="none" stroke="#8C6A4A" stroke-width="2" stroke-linecap="round"/><path d="M26 20 Q28 30 25 40 M35 21 Q33 31 36 39" fill="none" stroke="#8C6A4A" stroke-width="2" stroke-linecap="round"/></svg>`;
        const STAR_DECO_SVG = `<svg viewBox="0 0 60 60" width="48" height="48"><path d="M26.5 13 Q30 5 33.5 13 Q37 21 46 22 Q55 23 48.5 29 Q42 35 44 44 Q46 53 38 48.5 Q30 44 22 48.5 Q14 53 16 44 Q18 35 11.5 29 Q5 23 14 22 Q23 21 26.5 13 Z" fill="#FFFFFF" stroke="#C4A76C" stroke-width="5.5" stroke-linejoin="round"/><path d="M26.5 13 Q30 5 33.5 13 Q37 21 46 22 Q55 23 48.5 29 Q42 35 44 44 Q46 53 38 48.5 Q30 44 22 48.5 Q14 53 16 44 Q18 35 11.5 29 Q5 23 14 22 Q23 21 26.5 13 Z" fill="#E6EE8A" stroke="#6B5A3E" stroke-width="2.2" stroke-linejoin="round"/><circle cx="25.5" cy="29.5" r="1.8" fill="#5C4C31"/><circle cx="34.5" cy="29.5" r="1.8" fill="#5C4C31"/></svg>`;
        const ACORN_SVG = `<svg viewBox="0 0 60 60" width="48" height="48"><g transform="rotate(-12 30 30)"><path d="M29 10 L31 10 L31 15 C40 16, 46 21, 46 27 C46 37, 40 47, 30 49 C20 47, 14 37, 14 27 C14 21, 20 16, 29 15 Z" fill="#FFFFFF" stroke="#C4A76C" stroke-width="5.5" stroke-linejoin="round"/><path d="M16 27 C16 37, 22 46, 30 48 C38 46, 44 37, 44 27 Z" fill="#B57B54" stroke="#5A4235" stroke-width="2.2"/><path d="M13 27 C13 19, 20 15, 30 15 C40 15, 47 19, 47 27 Z" fill="#8C593B" stroke="#5A4235" stroke-width="2.2" stroke-linejoin="round"/><path d="M29 15 L29 10 L32 10 L32 15" fill="#8C593B" stroke="#5A4235" stroke-width="2" stroke-linecap="round"/><path d="M19 20 Q23 23 27 20 M28 19 Q32 22 36 19 M37 21 Q40 24 43 21" fill="none" stroke="#5A4235" stroke-width="1.5" stroke-linecap="round"/><path d="M18 32 C10 31, 8 38, 15 41 C20 42, 22 36, 18 32 Z" fill="#8CC474" stroke="#4D6E3E" stroke-width="2"/></g></svg>`;
        const FISH_SVG = `<svg viewBox="0 0 60 60" width="48" height="48"><g transform="rotate(-12 30 30)"><path d="M10 30 C16 17, 31 16, 40 24 L49 17 L47 30 L49 43 L40 36 C31 44, 16 43, 10 30 Z" fill="#FFFFFF" stroke="#7EA8C9" stroke-width="6" stroke-linejoin="round"/><path d="M10 30 C16 17, 31 16, 40 24 L49 17 L47 30 L49 43 L40 36 C31 44, 16 43, 10 30 Z" fill="#9ED3EE" stroke="#3F566D" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 23 Q25 30 22 37" fill="none" stroke="#3F566D" stroke-width="2" stroke-linecap="round"/><circle cx="17" cy="27.5" r="1.7" fill="#3F566D"/></g></svg>`;
        const STAFF_SVG = `<svg viewBox="0 0 60 60" width="48" height="48"><g transform="rotate(14 30 30)"><path d="M24 9 L21 20 C21 26, 26 29, 28 30 L28 51 L32 51 L32 30 C34 29, 39 26, 39 20 L36 9 L34 19 C34 23, 26 23, 26 19 Z" fill="#FFFFFF" stroke="#7EA8C9" stroke-width="6" stroke-linejoin="round"/><path d="M30 29 L30 51" stroke="#3F566D" stroke-width="5.5" stroke-linecap="round"/><path d="M30 29 L30 51" stroke="#8AC0E2" stroke-width="2.5" stroke-linecap="round"/><path d="M23 9 C20 16, 21 27, 30 27 C39 27, 40 16, 37 9" fill="none" stroke="#3F566D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 9 C20 16, 21 27, 30 27 C39 27, 40 16, 37 9" fill="none" stroke="#8AC0E2" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
        const DECO_PAIRS = [[FLOWER_SVG, COOKIE_SVG], [STAR_DECO_SVG, ACORN_SVG], [FISH_SVG, STAFF_SVG]];
        const STAR_RELOAD_SVG = `<svg viewBox="0 0 64 64" width="22" height="22" style="display:block;"><path d="M32 6 C35.5 6, 38 17, 41 19.5 C44 22, 55 21, 56.5 24.5 C58 28, 48.5 34.5, 47.5 38 C46.5 41.5, 51.5 52, 48.5 54.5 C45.5 57, 36.5 50.5, 32 50.5 C27.5 50.5, 18.5 57, 15.5 54.5 C12.5 52, 17.5 41.5, 16.5 38 C15.5 34.5, 6 28, 7.5 24.5 C9 21, 20 22, 23 19.5 C26 17, 28.5 6, 32 6 Z" fill="var(--ck-accent)" stroke="var(--ck-border)" stroke-width="4" stroke-linejoin="round"/><path d="M32 16 C34.2 16, 35.6 22.5, 37.5 24 C39.5 25.5, 46 25, 47 27 C48 29, 42 33, 41.2 35.2 C40.5 37.5, 43.5 43.5, 41.8 45 C40 46.5, 34.8 42.5, 32 42.5 C29.2 42.5, 24 46.5, 22.2 45 C20.5 43.5, 23.5 37.5, 22.8 35.2 C22 33, 16 29, 17 27 C18 25, 24.5 25.5, 26.5 24 C28.4 22.5, 29.8 16, 32 16 Z" fill="var(--ck-card)" opacity="0.85"/></svg>`;

        let lastThemeColor = null;
        function updateSafariThemeColor(hexColor) {
            if (lastThemeColor === hexColor) return;
            lastThemeColor = hexColor;
            document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.remove());
            const meta = document.createElement('meta'); meta.name = 'theme-color'; meta.content = hexColor; document.head.appendChild(meta);
        }

        const style = document.createElement('style'); style.id = 'chiikawa-theme-style'; document.head.appendChild(style);
        let baseStyleInjected = false;
        function ensureBaseStyles() {
            if (baseStyleInjected) return;
            baseStyleInjected = true;
            style.textContent = `
                :root,body{--mat-sys-background:var(--ck-bg)!important;--mat-sys-surface:var(--ck-card)!important;--mat-sys-surface-bright:var(--ck-card)!important;--mat-sys-surface-dim:var(--ck-bg)!important;--mat-sys-surface-container-lowest:var(--ck-card)!important;--mat-sys-surface-container-low:var(--ck-card)!important;--mat-sys-surface-container:var(--ck-card)!important;--mat-sys-surface-container-high:var(--ck-card)!important;--mat-sys-surface-container-highest:var(--ck-sub)!important;--mat-sys-on-surface:var(--ck-text)!important;--mat-sys-on-surface-variant:var(--ck-text)!important;--mat-sidenav-content-background-color:var(--ck-bg)!important;--mat-sidenav-container-background-color:var(--ck-bg)!important;--mat-card-elevated-container-color:var(--ck-card)!important;--mat-card-outlined-container-color:var(--ck-card)!important;--mat-expansion-container-background-color:var(--ck-card)!important;--mdc-filled-text-field-container-color:var(--ck-card)!important;--mdc-outlined-text-field-container-color:var(--ck-card)!important;--mat-select-panel-background-color:var(--ck-card)!important;--mat-menu-container-color:var(--ck-card)!important;--color-surface:var(--ck-bg)!important;--color-surface-container:var(--ck-card)!important;--color-surface-container-low:var(--ck-card)!important;--color-surface-container-high:var(--ck-card)!important;--color-bg:var(--ck-bg)!important;--color-bg-secondary:var(--ck-card)!important;--color-v3-surface:var(--ck-bg)!important;--color-v3-surface-1:var(--ck-card)!important;--color-v3-surface-2:var(--ck-card)!important}
                html,body{overflow-x:clip!important;max-width:100vw!important;overscroll-behavior:none!important;font-family:var(--ck-font)!important;background-color:var(--ck-bg)!important}
                main,.mat-sidenav-container,.mat-drawer-container,.chat-container{overflow-x:clip!important;max-width:100%!important;box-sizing:border-box!important;overscroll-behavior-y:contain!important}
                body,p,li,input,textarea,select,button,.ck-note-card{font-family:var(--ck-font)!important}
                h1,h2,h3,h4,.ck-chat-name,.ck-modal-head h3{font-family:var(--ck-heading-font)!important}
                code,pre,ms-code-block pre,ms-code-block code{font-family:var(--ck-mono-font)!important}
                ms-prompt-box,ms-prompt-box *,ms-chat-turn,button,[role="button"],#ck-load-older-bar,.ck-collapse-bar,#ck-quick-ooc-trigger{touch-action:manipulation!important;-webkit-tap-highlight-color:transparent!important}
                body,ms-app,ms-playground,ms-history,ms-history-v2,ms-library,.mat-app-background,.mat-sidenav-container,.mat-sidenav-content,.mat-drawer-container,.mat-drawer-content,main,.chat-view-container,.playground-container,.history-container{background-color:var(--ck-bg)!important;color:var(--ck-text)!important}
                .bottom-container,.input-container,.prompt-container,footer,.ck-prompt-wrap,.ck-prompt-wrap>*:not(ms-prompt-box):not(#ck-ooc-side-wrap){background:transparent!important;background-color:transparent!important;background-image:none!important;color:var(--ck-text)!important}
                .bottom-container::before,.bottom-container::after,.input-container::before,.input-container::after,.prompt-container::before,.prompt-container::after,.ck-prompt-wrap::before,.ck-prompt-wrap::after,.chat-container::before,.chat-container::after,ms-autoscroll-container::before,ms-autoscroll-container::after{background:transparent!important;background-image:none!important}
                :is(.chat-container,ms-autoscroll-container,.chat-view-container,.playground-container,.bottom-container,.input-container,.prompt-container,.ck-prompt-wrap){mask-image:none!important;-webkit-mask-image:none!important}
                body .ck-tinted-surface.ck-tinted-surface{background:var(--ck-bg)!important;border:none!important;box-shadow:none!important;color:var(--ck-text)!important}
                body .ck-tinted-card.ck-tinted-card,body .ck-tinted-card-light.ck-tinted-card-light{background:var(--ck-card)!important;border:1.5px solid var(--ck-border)!important;border-radius:16px!important;color:var(--ck-text)!important;box-shadow:none!important}
                body .ck-single-border-card.ck-single-border-card{background:var(--ck-card)!important;border:1.5px solid var(--ck-border)!important;border-radius:16px!important;box-shadow:none!important;color:var(--ck-text)!important}
                body .ck-single-border-card *:not(.mdc-switch):not(.mat-mdc-slide-toggle){border:none!important;box-shadow:none!important;outline:none!important}
                body .ck-tool-row-card.ck-tool-row-card{background:var(--ck-card)!important;border:1.5px solid var(--ck-border)!important;border-radius:14px!important;padding:8px 12px!important;margin:0 0 8px 0!important;box-sizing:border-box!important;color:var(--ck-text)!important;display:flex!important;align-items:center!important}
                body .ck-search-light.ck-search-light{background:var(--ck-card)!important;background-color:var(--ck-card)!important;border:1.5px solid var(--ck-border)!important;border-radius:999px!important;box-shadow:none!important}
                body .ck-search-light *:not(mat-icon):not(.material-symbols-outlined){background:transparent!important;background-color:transparent!important;border:none!important;box-shadow:none!important}
                body .ck-search-light input{color:var(--ck-text)!important}
                body .ck-search-light input::placeholder{color:var(--ck-text)!important;opacity:.62!important}
                body .ck-token-popover.ck-token-popover{background:var(--ck-card)!important;background-color:var(--ck-card)!important;border:2px solid var(--ck-border)!important;border-radius:18px!important;padding:12px 14px!important;box-shadow:0 10px 26px -6px rgba(20,20,45,.28)!important;color:var(--ck-text)!important}
                body .ck-token-popover *{color:var(--ck-text)!important}
                body .ck-token-popover a{text-decoration:underline!important;font-weight:700!important}
                body .mdc-dialog__surface.ck-model-dialog,body [role="dialog"].ck-model-dialog .mdc-dialog__surface,body .ck-model-dialog ms-model-selection,body .ck-model-dialog .mat-mdc-dialog-content,body .ck-model-dialog [mat-dialog-content],body .ck-model-dialog .mat-mdc-dialog-title{background:var(--ck-bg)!important}
                body .ck-model-card-wrap.ck-model-card-wrap{background:var(--ck-card)!important;border:2px solid var(--ck-border)!important;border-radius:18px!important;padding:12px!important;margin-bottom:10px!important;box-sizing:border-box!important;color:var(--ck-text)!important;display:block!important}
                body .ck-model-card-wrap .ck-tinted-card-light,body .ck-model-card-wrap .ck-tinted-card,body .ck-model-card-wrap .ck-tinted-surface,body .ck-model-card-wrap>div{border:none!important;box-shadow:none!important;background:transparent!important}
                header,ms-header,ms-toolbar,ms-playground-header,mat-toolbar,.toolbar,.toolbar-container,.header-container,.playground-header,[class*="top-bar"],[class*="header-bar"],.ck-top-bar{background-color:var(--ck-bg)!important;color:var(--ck-text)!important;z-index:1!important;border-bottom:1.5px dashed var(--ck-border)!important}
                :is(header,ms-header,ms-toolbar,ms-playground-header,mat-toolbar,.toolbar,.toolbar-container,.header-container,.playground-header,[class*="top-bar"],[class*="header-bar"],.ck-top-bar):where(:not(.mat-drawer *):not(ms-chat-turn *):not(#ck-modal *)){position:sticky!important;top:0!important;z-index:1!important}
                body.ck-overlay-active :is(header,ms-header,ms-toolbar,ms-playground-header,mat-toolbar,.toolbar,.toolbar-container,.header-container,.playground-header,[class*="top-bar"],[class*="header-bar"],.ck-top-bar){z-index:0!important}
                header>div,ms-header>div,ms-toolbar>div,mat-toolbar>div,.toolbar>div,.toolbar-container>div{background-color:transparent!important}
                header *,ms-header *,ms-toolbar *,mat-toolbar *{color:var(--ck-text)}
                .mat-drawer,mat-drawer,mat-sidenav,ms-nav,ms-left-nav,ms-sidenav,ms-navbar,ms-run-settings,ms-right-panel,html body nav.ck-main-nav{background-color:var(--ck-nav-panel-bg)!important;color:var(--ck-text)!important;z-index:100!important}
                body.ck-overlay-active :is(.mat-drawer-opened,ms-navbar,ms-run-settings,ms-right-panel,nav.ck-main-nav){-webkit-backdrop-filter:blur(20px) saturate(1.5);backdrop-filter:blur(20px) saturate(1.5)}
                .mat-drawer-backdrop{z-index:90!important}
                .mat-drawer-inner-container,.mat-drawer>*,.sidenav-container,.run-settings-container,ms-nav>*,ms-left-nav>*,ms-sidenav>*,ms-nav header,ms-left-nav header,mat-drawer header,mat-drawer [class*="logo"],mat-drawer [class*="brand"],mat-drawer [class*="header"]:not(.section-header){background:var(--ck-bg)!important;color:var(--ck-text)!important;border:none!important;box-shadow:none!important}
                .mat-drawer *,ms-navbar *{color:var(--ck-text)!important}
                html body nav.ck-main-nav{background:color-mix(in srgb,var(--ck-card) 35%,var(--ck-bg))!important;border-right:1px solid color-mix(in srgb,var(--ck-border) 32%,transparent)!important}
                html body nav.ck-main-nav :is(ms-nav-items-v2,ms-nav-items-playground-v2,ms-nav-items-build-v2){background:transparent!important}
                html body nav.ck-main-nav ms-nav-items-v2{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 10px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 10px),transparent)}
                html body nav.ck-main-nav ms-nav-items-main-v2{margin:4px 6px 10px!important;padding:12px 8px 12px!important;border-radius:20px!important;background-color:var(--ck-nav-glass)!important;background-image:var(--ck-sheen)!important;background-size:100% 100%!important;background-position:0 0!important;background-repeat:no-repeat!important;border:1px solid color-mix(in srgb,var(--ck-border) 42%,transparent)!important;box-shadow:var(--ck-rim),var(--ck-shadow)!important}
                html body nav.ck-main-nav .section-header{display:flex!important;align-items:center;gap:8px;padding:8px 12px 4px!important;font-size:10px!important;font-weight:700!important;letter-spacing:.14em!important;text-transform:uppercase;color:var(--ck-text)!important;background:transparent!important;border:none!important;box-shadow:none!important}
                html body nav.ck-main-nav .section-header::before{content:"";flex:none;width:6px;height:6px;border-radius:50%;background:var(--ck-border);box-shadow:0 0 0 2px var(--ck-sub)}
                html body nav.ck-main-nav .section-header::after{content:"";flex:1;height:0;border-top:1.5px dashed color-mix(in srgb,var(--ck-border) 48%,transparent);margin-right:2px}
                html body nav.ck-main-nav a.ms-button-borderless{position:relative;min-height:36px;margin:1px 0!important;padding:0 11px!important;border:1px solid transparent!important;border-radius:12px!important;background:transparent!important;font-size:13.5px!important;font-weight:600!important;color:var(--ck-text)!important;transition:background-color .18s ease,box-shadow .18s ease,transform .18s cubic-bezier(.2,.8,.2,1)!important}
                html body nav.ck-main-nav a.ms-button-borderless .nav-item-main-text{color:inherit!important;font-weight:inherit!important}
                html body nav.ck-main-nav :is(.material-symbols-outlined,.material-symbols-rounded){color:var(--ck-border)!important}
                html body nav.ck-main-nav a.ms-button-borderless>span.material-symbols-outlined:last-child:not(:first-child){margin-left:auto;opacity:.6}
                @media (hover:hover){html body nav.ck-main-nav a.ms-button-borderless:hover{background-color:color-mix(in srgb,var(--ck-sub) 65%,transparent)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ck-border) 35%,transparent)!important}}
                html body nav.ck-main-nav a.ms-button-borderless:active{transform:scale(.985)}
                html body nav.ck-main-nav a.ms-button-borderless:is(.active-override,.active,[aria-current="page"]){background-color:color-mix(in srgb,var(--ck-sub) 68%,var(--ck-card))!important;background-image:var(--ck-sheen)!important;border:1.5px solid color-mix(in srgb,var(--ck-border) 62%,transparent)!important;box-shadow:var(--ck-rim),0 8px 14px -10px rgba(40,60,90,.2)!important;color:var(--ck-text)!important;font-weight:700!important;padding-right:34px!important}
                html body nav.ck-main-nav a.ms-button-borderless:is(.active-override,.active,[aria-current="page"])::after{content:"";position:absolute;right:11px;top:50%;width:17px;height:17px;margin-top:-8.5px;background:var(--ck-star) center/contain no-repeat}
                html body nav.ck-main-nav a.ms-button-borderless:is(.active-override,.active,[aria-current="page"]) :is(.material-symbols-outlined,.nav-item-main-text){color:var(--ck-text)!important}
                .mat-drawer:not(.ck-has-v2-nav) a.active,.mat-drawer:not(.ck-has-v2-nav) [aria-current="page"]{background:var(--ck-card)!important;border:1.5px solid var(--ck-border)!important;border-radius:14px!important}
                html body nav.ck-main-nav ms-navbar-promo-card{display:block;margin:4px 6px 0!important}
                html body nav.ck-main-nav ms-navbar-promo-card :is(.promo-card-wrapper,.promo-card,.text-container)::before,html body nav.ck-main-nav ms-navbar-promo-card :is(.promo-card-wrapper,.promo-card,.text-container)::after{content:none!important;display:none!important}
                html body nav.ck-main-nav ms-navbar-promo-card :is(.promo-card-wrapper,.promo-card){background-image:none!important;filter:none!important;min-height:0!important}
                html body nav.ck-main-nav ms-navbar-promo-card .promo-card{padding:10px 12px 9px!important;border-radius:16px!important;border:1.2px solid color-mix(in srgb,var(--ck-border) 55%,transparent)!important;background-color:var(--ck-nav-glass)!important;background-image:var(--ck-sheen)!important;background-size:100% 100%!important;background-position:0 0!important;background-repeat:no-repeat!important;box-shadow:var(--ck-rim),var(--ck-shadow)!important;text-align:left}
                html body nav.ck-main-nav ms-navbar-promo-card .promo-card .text-container{gap:2px!important;padding:0!important}
                html body nav.ck-main-nav ms-navbar-promo-card .title{display:flex!important;align-items:center;gap:6px;margin:0!important;font-style:italic;font-size:13px!important;line-height:1.25!important;font-weight:700!important;color:var(--ck-text)!important}
                html body nav.ck-main-nav ms-navbar-promo-card .title::before{content:"";flex:none;width:21px;height:21px;background:var(--ck-star) center/contain no-repeat}
                html body nav.ck-main-nav ms-navbar-promo-card .subtitle{display:block;margin:3px 0 0!important;padding-top:4px!important;border-top:1px dashed color-mix(in srgb,var(--ck-border) 48%,transparent);font-size:11px!important;line-height:1.35!important;color:var(--ck-text)!important;opacity:.82}
                html body nav.ck-main-nav .icon-button-row{margin-top:8px!important;gap:8px}
                html body nav.ck-main-nav .icon-box button{border:1.2px solid color-mix(in srgb,var(--ck-border) 50%,transparent)!important;border-radius:12px!important;background-color:var(--ck-nav-glass)!important;background-image:var(--ck-sheen)!important;box-shadow:var(--ck-rim),0 6px 12px -8px rgba(40,60,90,.22)!important}
                html body nav.ck-main-nav .icon-box button:active{transform:scale(.96)}
                html body nav.ck-main-nav ms-account-switcher .account-switcher-button{border-radius:16px!important;border:1.2px solid color-mix(in srgb,var(--ck-border) 50%,transparent)!important;background-color:var(--ck-nav-glass)!important;background-image:var(--ck-sheen)!important;box-shadow:var(--ck-rim),0 8px 16px -12px rgba(40,60,90,.25)!important}
                ms-run-settings .mdc-notched-outline,ms-right-panel .mdc-notched-outline,mat-drawer .mdc-notched-outline,.mdc-notched-outline__leading,.mdc-notched-outline__notch,.mdc-notched-outline__trailing{border:none!important}
                ms-history,ms-history-v2,ms-library,ms-history>*,ms-history-v2>*,ms-history .history-header,ms-history-v2 .history-header,ms-history [class*="header"],ms-history-v2 [class*="header"]{background:var(--ck-bg)!important;color:var(--ck-text)!important}
                body.ck-no-prompt .mat-button-toggle-group,ms-history .mat-button-toggle-group,ms-history-v2 .mat-button-toggle-group{background:var(--ck-card)!important;border:1.5px solid var(--ck-border)!important;border-radius:999px!important}
                body.ck-no-prompt .mat-button-toggle-checked,ms-history .mat-button-toggle-checked,ms-history-v2 .mat-button-toggle-checked{background:var(--ck-sub)!important;border-radius:999px!important}
                ms-history *,ms-history-v2 *,ms-library *{color:var(--ck-text)}
                body .ck-history-card.ck-history-card{position:relative!important;z-index:0!important;isolation:isolate!important;overflow:visible!important;margin-top:24px!important;margin-bottom:18px!important;border-radius:20px!important;border:2px solid var(--ck-border)!important;background:var(--ck-card)!important;background-color:var(--ck-card)!important;box-shadow:none!important;color:var(--ck-text)!important}
                body .ck-history-card *{color:var(--ck-text)!important}
                .ck-history-card .ck-note-deco-l{top:-20px;left:-2px;z-index:5!important}
                .ck-history-card .ck-note-deco-r{top:-18px;right:2px;z-index:5!important}
                .ck-history-card :is(button,[role="button"],.mat-mdc-icon-button),ms-history :is(button.mat-mdc-icon-button,.mat-mdc-icon-button),ms-history-v2 :is(button.mat-mdc-icon-button,.mat-mdc-icon-button){--mat-icon-button-state-layer-color:transparent!important;--mdc-icon-button-hover-state-layer-opacity:0!important;--mdc-icon-button-focus-state-layer-opacity:0!important;--mdc-icon-button-pressed-state-layer-opacity:0!important;--mat-ripple-color:transparent!important;background:transparent!important;background-color:transparent!important;border:none!important;box-shadow:none!important;outline:none!important}
                .ck-history-card :is(button,[role="button"]):is(:hover,:focus,:focus-visible,:active,.cdk-focused,.cdk-program-focused,.cdk-keyboard-focused,[aria-expanded="true"]),.ck-history-card :is(button,[role="button"])::before,.ck-history-card :is(button,[role="button"])::after{background:transparent!important;background-color:transparent!important;border:none!important;box-shadow:none!important;outline:none!important}
                .ck-history-card :is(.mat-ripple,.mat-ripple-element,.mat-mdc-button-ripple,.mat-mdc-button-persistent-ripple,.mat-mdc-focus-indicator,.mat-focus-indicator,.mdc-icon-button__ripple){display:none!important;opacity:0!important;background:transparent!important}
                .mat-mdc-dialog-container,.mat-mdc-dialog-inner-container,[role="dialog"]:not(.mdc-dialog__surface){border:none!important;box-shadow:none!important;background:transparent!important}
                .mdc-dialog__surface,.mat-mdc-menu-panel,.mat-mdc-select-panel,.mdc-menu-surface{background:var(--ck-card)!important;border:2px solid var(--ck-border)!important;border-radius:20px!important;color:var(--ck-text)!important;box-shadow:0 10px 26px -10px rgba(40,60,90,.25)!important}
                .mat-mdc-menu-panel .mat-mdc-menu-item,.mat-mdc-select-panel .mat-mdc-option{--mat-menu-item-hover-state-layer-color:transparent!important;--mat-menu-item-focus-state-layer-color:transparent!important;--mat-ripple-color:transparent!important;border-radius:10px!important;background:transparent!important;border:none!important;box-shadow:none!important;outline:none!important}
                .mat-mdc-menu-panel .mat-mdc-menu-item:is(:hover,:focus,:focus-visible,.cdk-focused,.cdk-program-focused,.cdk-keyboard-focused),.mat-mdc-select-panel .mat-mdc-option:is(:hover,:focus,:focus-visible,.cdk-focused,.cdk-program-focused,.cdk-keyboard-focused){background:transparent!important;border:none!important;box-shadow:none!important;outline:none!important}
                .mat-mdc-menu-panel .mat-mdc-menu-item:active{background:color-mix(in srgb,var(--ck-sub) 55%,transparent)!important}
                .mat-mdc-menu-panel :is(.mat-ripple,.mat-ripple-element,.mat-mdc-focus-indicator,.mat-mdc-button-persistent-ripple),button :is(.mat-mdc-button-persistent-ripple,.mat-focus-indicator,.mat-mdc-focus-indicator,.mdc-icon-button__ripple){display:none!important;opacity:0!important}
                .mat-mdc-dialog-container *,.mat-mdc-menu-panel *,.mat-mdc-select-panel *{color:var(--ck-text)!important}
                .chat-container,ms-autoscroll-container{background:transparent!important}
                .disclaimer,.footer-disclaimer,ms-disclaimer,[class*="disclaimer"]{background:transparent!important;color:var(--ck-text)!important;opacity:.78}
                ms-prompt-box{display:block!important;width:calc(100% - 16px)!important;max-width:calc(100% - 16px)!important;box-sizing:border-box!important;margin:0 8px 4px 8px!important;background-color:var(--ck-card)!important;border-radius:20px!important;border:2.5px solid var(--ck-border)!important;box-shadow:0 3px 0 var(--ck-accent)!important;color:var(--ck-text)!important;overflow:hidden!important;contain:style}
                ms-prompt-box textarea,ms-prompt-box input{color:var(--ck-text)!important;background:transparent!important}
                ms-prompt-box textarea::placeholder{color:var(--ck-text)!important;opacity:.6}
                ms-prompt-box .prompt-input-wrapper,ms-prompt-box .prompt-box-container,.prompt-input-wrapper{border:none!important;box-shadow:none!important;background:transparent!important;max-width:100%!important;box-sizing:border-box!important}
                ms-prompt-box button,ms-prompt-box .mat-mdc-outlined-button,ms-prompt-box .mat-mdc-icon-button{color:var(--ck-text)!important;background-color:var(--ck-card)!important;border:1.5px solid var(--ck-border)!important}
                ms-prompt-box [class*="chip"],ms-prompt-box [class*="attachment"],ms-prompt-box .file-chip{background-color:var(--ck-card)!important;border-color:var(--ck-border)!important;color:var(--ck-text)!important}
                ms-prompt-box .mat-icon,ms-prompt-box .material-symbols-outlined{color:var(--ck-text)!important}
                .ck-note-card{display:block!important;position:relative!important;z-index:0!important;overflow:visible!important;width:calc(100% - 24px)!important;max-width:calc(100% - 24px)!important;box-sizing:border-box!important;background-color:var(--ck-card)!important;border:2.5px solid var(--ck-border)!important;border-radius:20px!important;padding:12px 12px 20px 12px!important;margin:24px 14px 18px 10px!important;color:var(--ck-text)!important;contain:style}
                .ck-note-card.ck-collapsed{padding-bottom:10px!important;cursor:pointer!important;contain:layout style}
                .ck-note-card.ck-ultra-hidden{display:none!important}
                .ck-rail-dot-hidden{display:none!important}
                #ck-load-older-bar{position:relative;z-index:0;margin:10px 14px 8px 10px;padding:10px 12px;border-radius:16px;background:var(--ck-card);border:2px dashed var(--ck-border);color:var(--ck-text);font-size:12px;font-weight:700;text-align:center;line-height:1.5;cursor:pointer;user-select:none}
                #ck-load-older-bar:active{background:var(--ck-sub)}
                .ck-note-card .chat-turn-container,.ck-note-card .turn-content{border:none!important;box-shadow:none!important;background:transparent!important;padding-left:2px!important;padding-right:2px!important;color:var(--ck-text)!important;max-width:100%!important;box-sizing:border-box!important;overflow-wrap:break-word!important;word-break:break-word!important}
                .ck-note-card :is(.turn-content p,.turn-content li,.turn-content blockquote,.user-prompt-container p,.user-prompt-container>div){font-size:var(--ck-font-size)!important;line-height:1.62!important}
                .ck-note-card .turn-content h1{font-size:calc(var(--ck-font-size) * 1.35)!important}
                .ck-note-card .turn-content h2{font-size:calc(var(--ck-font-size) * 1.2)!important}
                .ck-note-card .turn-content h3{font-size:calc(var(--ck-font-size) * 1.1)!important}
                .ck-note-card .ck-quote-pill{display:inline!important;background:var(--ck-quote-bg)!important;border-radius:10px!important;padding:2px 8px!important;font-style:italic!important;color:var(--ck-text)!important}
                .ck-note-card .ck-em-quote-wrap{background:transparent!important;padding:0!important}
                .ck-note-card mat-divider,.ck-note-card .mat-divider,.ck-note-card [class*="divider"],.ck-note-card [class*="separator"],.ck-note-card hr:not(.ck-keep){display:none!important;border:none!important;height:0!important}
                .ck-note-card .turn-header,.ck-note-card [class*="turn-header"],.ck-note-card [class*="turn-information"],.ck-note-card [class*="author-container"],.ck-note-card .chat-turn-container>div{border-top:none!important;border-bottom:none!important}
                .ck-note-card .ck-timer-hidden,.ck-note-card [class*="elapsed-time"],.ck-note-card [class*="run-time"],.ck-note-card [class*="duration"]{display:none!important}
                .ck-note-card .ck-actions-wrap,.ck-note-card [class*="actions-container"],.ck-note-card [class*="turn-actions"]{background:transparent!important;border:none!important;box-shadow:none!important}
                .ck-note-card [class*="actions-container"] :is(button,[role="button"]),.ck-note-card [class*="turn-actions"] :is(button,[role="button"]){border-radius:50%!important;background:transparent!important;border:1.5px solid transparent!important}
                .ck-note-card [class*="actions-container"] :is(button,[role="button"]):is(:active,:hover),.ck-note-card [class*="turn-actions"] :is(button,[role="button"]):is(:active,:hover){background:var(--ck-sub)!important;border-color:var(--ck-border)!important}
                .ck-note-card .turn-footer{background:transparent!important;border:none!important;box-shadow:none!important;padding:2px 0!important}
                .ck-note-card .turn-footer>*{background:transparent!important}
                .ck-note-card .turn-footer button{background-color:var(--ck-card)!important;border:1.5px solid var(--ck-border)!important;border-radius:50%!important;box-shadow:none!important}
                .ck-note-card .turn-footer button>*{border:none!important;box-shadow:none!important}
                .ck-note-card .turn-footer.ck-like-footer{display:inline-flex!important;align-items:center!important;gap:4px!important;min-width:74px!important;min-height:30px!important;opacity:0!important;cursor:pointer!important;transition:opacity .16s ease!important}
                .ck-note-card .turn-footer.ck-like-footer.ck-footer-open{opacity:1!important}
                .ck-note-card ms-thought-chunk{display:block!important;background-color:var(--ck-card)!important;border:1.5px solid var(--ck-border)!important;border-radius:16px!important;overflow:hidden!important;box-shadow:none!important;margin:6px 0 10px!important}
                .ck-note-card ms-thought-chunk *{border:none!important;box-shadow:none!important;outline:none!important;background:transparent!important;background-image:none!important}
                .ck-note-card ms-thought-chunk :is(mat-expansion-panel-header,.mat-expansion-panel-header){padding:8px 14px!important;min-height:40px!important;height:auto!important}
                .ck-note-card ms-thought-chunk .mat-expansion-panel-body{padding:8px 14px 12px!important;border-top:1.5px dashed color-mix(in srgb,var(--ck-border) 45%,transparent)!important}
                body.ck-hide-thinking .ck-note-card ms-thought-chunk,body.ck-hide-thinking .ck-note-card .ck-thought-hidden,body.ck-hide-thinking ms-thought-chunk,body.ck-hide-thinking .ck-thought-hidden{display:none!important}
                .ck-note-card .ck-code-note{position:relative!important;display:block!important;max-width:100%!important;box-sizing:border-box!important;margin:22px 4px 12px 2px!important;padding:0!important;background-color:var(--ck-note-bg)!important;border:1.5px solid color-mix(in srgb,var(--ck-border) 55%,transparent)!important;border-radius:18px!important;box-shadow:5px 6px 0 var(--ck-note-sh)!important;overflow:visible!important}
                .ck-note-card .ck-code-note::before{content:"";position:absolute;top:-11px;left:50%;transform:translateX(-50%);width:86px;height:22px;background:var(--ck-note-tape);clip-path:polygon(0 0,100% 0,96% 50%,100% 100%,0 100%,4% 50%);z-index:4;pointer-events:none;opacity:.94}
                .ck-note-card .ck-code-copy-btn{position:absolute!important;top:8px!important;right:10px!important;width:26px!important;height:26px!important;min-width:26px!important;padding:0!important;margin:0!important;border-radius:50%!important;background:var(--ck-card)!important;border:1.5px solid color-mix(in srgb,var(--ck-border) 60%,transparent)!important;color:var(--ck-text)!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;font-size:12px!important;font-weight:700!important;cursor:pointer!important;z-index:6!important;box-shadow:none!important;opacity:.85;transition:transform .12s ease,background-color .15s ease,opacity .15s ease!important}
                .ck-note-card .ck-code-copy-btn:active{transform:scale(.9);background:var(--ck-sub)!important;opacity:1}
                .ck-note-card .ck-code-note :is(mat-expansion-panel,.mat-expansion-panel,.mat-expansion-panel-header,.mat-expansion-panel-content,.mat-expansion-panel-body){background:transparent!important;background-image:none!important;border:none!important;box-shadow:none!important}
                .ck-note-card .ck-code-note :is(mat-expansion-panel-header,.mat-expansion-panel-header){padding:12px 14px 6px!important;min-height:38px!important;height:auto!important;border-bottom:1.5px dashed var(--ck-note-line)!important;border-radius:16px 16px 0 0!important}
                .ck-note-card .ck-code-note .mat-expansion-panel-body{padding:0!important}
                .ck-note-card .ck-code-note :is(mat-expansion-panel-header,.mat-expansion-panel-header) :is(div,span,.actions,[class*="actions"]){background:transparent!important;border:none!important;box-shadow:none!important}
                .ck-note-card .ck-code-note :is(button,[role="button"]):not(.ck-code-copy-btn){position:relative!important;width:30px!important;height:30px!important;min-width:30px!important;padding:0!important;margin:0 2px!important;border-radius:50%!important;background:transparent!important;border:1.5px solid transparent!important;box-shadow:none!important;overflow:hidden!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;transition:background-color .15s ease,border-color .15s ease,transform .12s ease!important}
                .ck-note-card .ck-code-note :is(button,[role="button"]):not(.ck-code-copy-btn):is(:active,:hover){background:var(--ck-sub)!important;border-color:var(--ck-border)!important}
                .ck-note-card .ck-code-note :is(button,[role="button"]):not(.ck-code-copy-btn):active{transform:scale(.92)}
                .ck-note-card .ck-code-note .mat-expansion-indicator{width:30px!important;height:30px!important;border-radius:50%!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;border:1.5px solid transparent!important;transition:background-color .15s ease,border-color .15s ease!important}
                .ck-note-card .ck-code-note :is(mat-expansion-panel-header,.mat-expansion-panel-header):is(:active,:hover) .mat-expansion-indicator{background:var(--ck-sub)!important;border-color:var(--ck-border)!important}
                .ck-note-card .ck-code-note pre,.ck-note-card pre.ck-code-note>code{display:block!important;margin:0!important;padding:4px 16px 14px!important;overflow-x:auto!important;border:none!important;border-radius:0 0 16px 16px!important;background-color:transparent!important;background-image:repeating-linear-gradient(to bottom,transparent 0 23px,var(--ck-note-line) 23px 24px)!important;background-size:100% 24px!important;background-position:0 4px!important;background-attachment:local!important;font-size:calc(var(--ck-font-size) * .9)!important;line-height:24px!important}
                .ck-note-card .ck-code-note pre code{background:transparent!important;padding:0!important;border:none!important;line-height:24px!important}
                .ck-note-card pre.ck-code-note>code{padding-top:16px!important;padding-right:42px!important;background-position:0 16px!important;border-radius:16px!important}
                .ck-note-card code:not(pre code):not(.ck-code-note code){background-color:var(--ck-note-bg)!important;border:1px solid color-mix(in srgb,var(--ck-border) 42%,transparent)!important;border-radius:6px!important;padding:1px 5px!important}
                .ck-note-card table{max-width:100%!important;box-sizing:border-box!important;overflow-x:auto!important;background-color:var(--ck-note-bg)!important;border-radius:12px!important}
                .ck-note-card p,.ck-note-card li,.ck-note-card h1,.ck-note-card h2,.ck-note-card h3,.ck-note-card .material-symbols-outlined,.ck-note-card mat-icon{color:var(--ck-text)!important}
                .ck-note-card :is(strong,b){color:var(--ck-text)!important;font-weight:700!important;background:linear-gradient(transparent 50%,var(--ck-hl-green) 50% 94%,transparent 94%)!important;padding:0 3px!important;border-radius:3px!important}
                .ck-note-card :is(em,i):not(.material-symbols-outlined):not(.material-icons):not(mat-icon){color:var(--ck-text)!important;font-style:italic!important;background:linear-gradient(transparent 50%,var(--ck-hl-purple) 50% 94%,transparent 94%)!important;padding:0 3px!important;border-radius:3px!important}
                .ck-note-card :is(ms-thought-chunk,.ck-code-note,ms-code-block,pre,code,button,.ck-chat-header,.ck-collapse-bar,ms-katex,.katex) :is(strong,b,em,i){background:transparent!important;padding:0!important;border-radius:0!important}
                .ck-note-card.ck-collapsed>*:not(.ck-chat-header):not(.ck-collapse-bar):not(.ck-note-deco-l):not(.ck-note-deco-r){display:none!important}
                .ck-collapse-bar{display:none;position:relative;z-index:2;padding:6px 10px;border-radius:12px;background:var(--ck-card);border:1.5px dashed var(--ck-border);color:var(--ck-text);font-size:12px;font-weight:700;text-align:center;cursor:pointer}
                .ck-note-card.ck-collapsed .ck-collapse-bar{display:block!important}
                .ck-chat-header{position:relative;z-index:1;display:flex;align-items:center;gap:8px;padding-bottom:8px;padding-right:44px;margin-bottom:10px;border-bottom:2px dashed var(--ck-border)!important}
                .ck-chat-avt{width:34px;height:34px;border-radius:50%;border:2px solid var(--ck-border);background:var(--ck-card);display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;overflow:hidden}
                .ck-chat-avt img{width:100%;height:100%;object-fit:cover}
                .ck-chat-name{font-weight:700;font-size:14.5px;color:var(--ck-text)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
                .ck-turn-num{position:relative;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;flex-shrink:0;margin-left:auto}
                .ck-turn-num-text{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:#4E4869!important;line-height:1;pointer-events:none;text-shadow:0 0 3px #FFF,0 0 3px #FFF}
                .ck-note-heart{position:absolute;bottom:6px;right:12px;font-size:13px;color:var(--ck-border);pointer-events:none;opacity:.82}
                .ck-note-deco-l,.ck-note-deco-r{display:block;position:absolute;pointer-events:none;z-index:5!important}
                body.ck-hide-deco .ck-note-deco-l,body.ck-hide-deco .ck-note-deco-r{display:none!important}
                .ck-note-deco-l svg,.ck-note-deco-r svg{width:48px;height:48px;display:block}
                .ck-note-deco-l{top:-22px;left:-4px}
                .ck-note-deco-r{top:14px;right:-4px}
                .ck-star-reload-wrap{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:22px!important;height:22px!important}
                #ck-ooc-side-wrap{display:flex;justify-content:flex-start;width:calc(100% - 20px)!important;align-self:stretch!important;margin:0 10px 6px 10px;position:relative;z-index:1}
                #ck-quick-ooc-trigger{display:inline-flex;align-items:center;gap:4px;padding:4px 12px;background:var(--ck-card);border:2px solid var(--ck-border);box-shadow:0 2px 0 var(--ck-accent);border-radius:999px;font-size:12px;font-weight:700;color:var(--ck-text);cursor:pointer}
                #ck-quick-ooc-trigger:active{background:var(--ck-sub)}
                #ck-circle-bubble{position:fixed;width:48px;height:48px;border-radius:50%;background:var(--ck-card);border:3px solid var(--ck-border);box-shadow:0 3px 0 var(--ck-accent),0 4px 10px rgba(0,0,0,.2);z-index:80;cursor:grab;touch-action:none!important;user-select:none;-webkit-user-select:none;display:flex;align-items:center;justify-content:center;overflow:hidden}
                body.ck-lock-bubble #ck-circle-bubble{cursor:pointer}
                #ck-circle-bubble.playing{box-shadow:0 0 0 3px var(--ck-accent),0 4px 12px rgba(0,0,0,.25)}
                #ck-circle-bubble.playing .ck-bubble-inner{animation:ck-spin 8s linear infinite}
                @keyframes ck-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
                .ck-bubble-inner{width:100%;height:100%;display:flex;align-items:center;justify-content:center;pointer-events:none}
                .ck-bubble-inner img{width:100%;height:100%;object-fit:cover}
                #ck-music-badge{display:none;position:fixed;pointer-events:none;font-size:11px;z-index:81;background:var(--ck-card);border:2px solid var(--ck-border);border-radius:50%;width:20px;height:20px;align-items:center;justify-content:center}
                body.ck-no-prompt #ck-circle-bubble,body.ck-no-prompt #ck-music-badge,body.ck-no-prompt #ck-ooc-side-wrap,body.ck-no-prompt #ck-quick-ooc-popover,body.ck-overlay-active #ck-circle-bubble,body.ck-overlay-active #ck-music-badge,body.ck-overlay-active #ck-ooc-side-wrap,body.ck-overlay-active #ck-quick-ooc-popover{opacity:0!important;pointer-events:none!important;visibility:hidden!important}
                #ck-quick-ooc-popover{display:none;position:fixed;left:10px;right:10px;max-width:360px;margin-right:auto;background:var(--ck-card);border:2.5px solid var(--ck-border);box-shadow:0 5px 0 var(--ck-accent),0 8px 18px rgba(0,0,0,.2);border-radius:18px;padding:10px;z-index:85;max-height:270px;overflow-y:auto;overscroll-behavior:contain;color:var(--ck-text);box-sizing:border-box}
                #ck-quick-ooc-popover.open{display:block}
                .ck-pop-head{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;padding-bottom:6px;border-bottom:1.5px dashed var(--ck-border)}
                .ck-pop-head-actions{display:flex;align-items:center;gap:5px}
                #ck-pop-items{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;direction:ltr}
                .ck-pop-ooc-btn{display:block;width:100%;box-sizing:border-box;text-align:left;background:var(--ck-card);border:1.5px solid var(--ck-border);border-radius:999px;padding:5px 10px;font-size:11.5px;font-weight:700;color:var(--ck-text);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
                .ck-pop-ooc-btn:active{background:var(--ck-sub)}
                #ck-pop-add-form{display:none;background:var(--ck-card);border:1.5px solid var(--ck-border);border-radius:12px;padding:7px;margin-bottom:7px}
                #ck-pop-add-form.open{display:block}
                #ck-yt-host{position:fixed;left:-30px;top:-30px;width:4px;height:4px;opacity:.01;pointer-events:none;overflow:hidden;border-radius:12px;z-index:100001;background:#000}
                #ck-yt-host.ck-yt-visible{opacity:1;pointer-events:auto;border:1.5px solid var(--ck-border)}
                #ck-yt-host iframe{width:100%;height:100%;border:none;display:block}
                #ck-modal{display:none;position:fixed;inset:0;background:rgba(15,15,25,.5);z-index:99999;align-items:center;justify-content:center;padding:14px;overscroll-behavior:none;touch-action:none}
                #ck-modal.open{display:flex}
                #ck-modal-box{background:var(--ck-bg);border:3px solid var(--ck-border);box-shadow:0 8px 0 var(--ck-accent);border-radius:26px;width:100%;max-width:400px;max-height:82vh;display:flex;flex-direction:column;overflow:hidden;color:var(--ck-text);font-family:var(--ck-font)!important;overscroll-behavior:contain;touch-action:auto}
                .ck-modal-head{padding:14px 16px 10px 16px;border-bottom:2px dashed var(--ck-border);flex-shrink:0}
                .ck-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:10px}
                .ck-tab-btn{padding:7px 2px;border-radius:12px;border:2px solid var(--ck-border);background:var(--ck-card);color:var(--ck-text);font-weight:700;font-size:11px;white-space:nowrap;cursor:pointer;text-align:center;opacity:.85}
                .ck-tab-btn.active{background:var(--ck-accent);color:var(--ck-btn-text);opacity:1}
                .ck-fb-chips{display:flex;gap:6px;flex-wrap:wrap;border-radius:12px;padding:2px}
                .ck-fb-chip{padding:6px 14px;border-radius:999px;border:2px solid var(--ck-border);background:var(--ck-card);color:var(--ck-text);font-size:12px;font-weight:700;cursor:pointer}
                .ck-fb-chip.active{background:var(--ck-accent);color:var(--ck-btn-text)}
                .ck-fb-invalid{border-color:#e57399!important;box-shadow:0 0 0 2px rgba(229,115,153,.28)!important}
                .ck-modal-body{padding:14px 16px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;flex:1}
                .ck-tab-panel{display:none}
                .ck-tab-panel.active{display:block}
                .ck-section{background:var(--ck-card);border:2px solid var(--ck-border);border-radius:18px;padding:12px;margin-bottom:12px}
                .ck-row{margin-bottom:10px}
                .ck-row:last-child{margin-bottom:0}
                .ck-row label{display:block;font-weight:700;font-size:12.5px;margin-bottom:4px;color:var(--ck-text)}
                .ck-input,.ck-select,.ck-textarea{width:100%;padding:8px 10px;border-radius:12px;border:2px solid var(--ck-border);background:var(--ck-card);box-sizing:border-box;font-size:13px;color:var(--ck-text)}
                .ck-btn-small{background:var(--ck-sub);border:2px solid var(--ck-border);border-radius:12px;padding:5px 9px;font-weight:700;font-size:11.5px;cursor:pointer;color:var(--ck-text);white-space:nowrap}
                .ck-profile-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
                .ck-profile-col{display:flex;flex-direction:column;align-items:center;text-align:center;background:var(--ck-sub);border:1.5px dashed var(--ck-border);border-radius:16px;padding:10px 8px;min-width:0}
                .ck-profile-role-tag{font-size:11.5px;font-weight:700;margin-bottom:7px;color:var(--ck-text)}
                .ck-avt-circle-preview{width:64px;height:64px;border-radius:50%;border:3px solid var(--ck-border);box-shadow:0 3px 0 var(--ck-accent);background:var(--ck-card);flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer;font-size:24px}
                .ck-avt-circle-preview img{width:100%;height:100%;object-fit:cover}
                .ck-profile-avt-actions{display:flex;gap:4px;margin:8px 0 6px}
                .ck-profile-name-input{text-align:center!important;font-weight:700!important;padding:6px 8px!important;font-size:12.5px!important}
                .ck-subtab-bar{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:var(--ck-card);border:2px solid var(--ck-border);border-radius:999px;padding:3px;margin-bottom:12px}
                .ck-subtab-btn{padding:7px 6px;border-radius:999px;border:none;background:transparent;color:var(--ck-text);font-weight:700;font-size:12px;cursor:pointer;opacity:.75}
                .ck-subtab-btn.active{background:var(--ck-sub);box-shadow:0 1px 0 var(--ck-border);opacity:1}
                .ck-subtab-panel{display:none}
                .ck-subtab-panel.active{display:block}
                .ck-palette-head{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:11px;color:var(--ck-text)}
                .ck-palette-head strong{font-size:12px}
                .ck-palette-head::after{content:"";flex:1;border-top:1.5px dashed color-mix(in srgb,var(--ck-border) 55%,transparent)}
                .ck-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:10px}
                .ck-theme-card{position:relative;display:flex;flex-direction:column;text-align:left;background:var(--ck-card);border:2px solid color-mix(in srgb,var(--ck-border) 55%,transparent);border-radius:14px;padding:7px;cursor:pointer;color:var(--ck-text);min-width:0;transition:transform .12s ease,border-color .15s ease}
                .ck-theme-card:active{transform:scale(.97)}
                .ck-theme-card.active{border-color:var(--ck-border);box-shadow:0 0 0 2px var(--ck-accent)}
                .ck-theme-check{display:none;position:absolute;top:11px;right:11px;width:18px;height:18px;border-radius:50%;background:var(--ck-border);color:#FFF;font-size:11px;font-weight:700;align-items:center;justify-content:center;z-index:2;box-shadow:0 1px 4px rgba(0,0,0,.2)}
                .ck-theme-card.active .ck-theme-check{display:flex}
                .ck-theme-thumb{width:100%;height:50px;border-radius:9px;overflow:hidden;border:1px solid rgba(120,120,140,.25);margin-bottom:6px;display:flex;flex-direction:column}
                .ck-theme-stripe{height:7px;width:100%;flex-shrink:0}
                .ck-theme-body{flex:1;padding:5px 6px;display:flex;flex-direction:column;justify-content:space-between}
                .ck-theme-toprow{display:flex;align-items:center;justify-content:space-between;gap:4px}
                .ck-theme-pill{height:7px;width:48%;border-radius:999px}
                .ck-theme-dot{width:7px;height:7px;border-radius:50%}
                .ck-theme-minicard{border-radius:6px;padding:4px 5px;display:flex;flex-direction:column;gap:3px}
                .ck-theme-line{height:3px;border-radius:3px}
                .ck-theme-title{font-size:11.5px;font-weight:700;line-height:1.25;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
                .ck-theme-meta{display:flex;align-items:center;gap:4px;margin-bottom:2px}
                .ck-theme-tag{font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:999px;background:var(--ck-sub);border:1px solid color-mix(in srgb,var(--ck-border) 50%,transparent)}
                .ck-theme-desc{font-size:10px;opacity:.78;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
                .ck-size-row{display:flex;align-items:center;gap:8px}
                .ck-size-row input[type="range"]{flex:1;accent-color:var(--ck-border)}
                .ck-size-badge{min-width:42px;text-align:center;font-size:11.5px;font-weight:700;padding:3px 6px;border-radius:999px;background:var(--ck-sub);border:1.5px solid var(--ck-border)}
                .ck-font-preview-box{background:var(--ck-note-bg);border:1.5px solid var(--ck-border);border-radius:16px;padding:12px;line-height:1.55;color:var(--ck-text)}
                .ck-prev-heading{font-family:var(--ck-heading-font)!important;font-size:calc(var(--ck-font-size) * 1.15);font-weight:700;margin-bottom:6px}
                .ck-prev-body{font-family:var(--ck-font)!important;font-size:var(--ck-font-size)}
                .ck-prev-strong{font-weight:700;background:linear-gradient(transparent 50%,var(--ck-hl-green) 50% 94%,transparent 94%);padding:0 3px;border-radius:3px}
                .ck-prev-em{font-style:italic;background:linear-gradient(transparent 50%,var(--ck-hl-purple) 50% 94%,transparent 94%);padding:0 3px;border-radius:3px}
                .ck-prev-code{display:inline-block;margin-top:6px;font-family:var(--ck-mono-font)!important;font-size:calc(var(--ck-font-size) * .88);background:var(--ck-sub);border:1px solid color-mix(in srgb,var(--ck-border) 50%,transparent);border-radius:8px;padding:2px 8px}
                .ck-color-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:8px;padding-top:8px;border-top:1.5px dashed var(--ck-border)}
                .ck-color-item{display:flex;align-items:center;justify-content:space-between;background:var(--ck-card);border:1.5px solid var(--ck-border);border-radius:10px;padding:4px 8px;font-size:12px;font-weight:600}
                .ck-color-item input[type="color"]{width:28px;height:24px;border:none;background:transparent;cursor:pointer;padding:0}
                #ck-ooc-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
                .ck-ooc-item{display:flex;align-items:center;background:var(--ck-card);border:1.5px solid var(--ck-border);border-radius:999px;overflow:hidden;min-width:0}
                .ck-ooc-send{flex:1;min-width:0;text-align:left;background:transparent;border:none;padding:5px 6px 5px 9px;font-size:11.5px;font-weight:700;color:var(--ck-text);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
                .ck-ooc-del{background:var(--ck-sub);border:none;border-left:1.5px solid var(--ck-border);padding:5px 8px;font-size:11px;font-weight:700;color:var(--ck-text);cursor:pointer;flex-shrink:0}
            `;
        }

        let cachedAssets = { iconImage: null, userAvt: null, aiAvt: null }, lastLoadedChatId = null;
        async function loadAllImages() {
            const chatId = getCurrentChatId();
            cachedAssets.iconImage = await getAsset('iconImage');
            cachedAssets.userAvt = await getAsset('userAvt');
            cachedAssets.aiAvt = (chatId === 'new_chat') ? newChatTempChar.aiAvt : await getAsset('aiAvt_' + chatId);
            lastLoadedChatId = chatId;
        }
        function syncAssetPreviews() {
            const bubbleInner = document.querySelector('#ck-circle-bubble .ck-bubble-inner');
            if (bubbleInner) bubbleInner.innerHTML = cachedAssets.iconImage ? `<img src="${cachedAssets.iconImage}" alt="icon">` : `<span style="font-size:22px;">🌸</span>`;
            const userPrev = document.getElementById('ck-user-avt-preview');
            if (userPrev) userPrev.innerHTML = cachedAssets.userAvt ? `<img src="${cachedAssets.userAvt}" alt="user avt">` : '🌷';
            const aiPrev = document.getElementById('ck-ai-avt-preview');
            if (aiPrev) aiPrev.innerHTML = cachedAssets.aiAvt ? `<img src="${cachedAssets.aiAvt}" alt="ai avt">` : '✨';
            const aiNameInp = document.getElementById('ck-ai-name');
            if (aiNameInp && document.activeElement !== aiNameInp) aiNameInp.value = getCurrentCharName();
        }

        const appliedVars = {};
        function setRootVar(name, val) { if (appliedVars[name] === val) return; appliedVars[name] = val; document.documentElement.style.setProperty(name, val); }
        function applyThemeVars() {
            ensureBaseStyles();
            const cfg = getConfig(), pal = getPalette(cfg);
            updateSafariThemeColor(pal.bg);
            const [cr, cg, cb] = hexToRgb(pal.card), [br, bgc, bb] = hexToRgb(pal.bg);
            const fontSizePx = Math.max(11, Math.min(22, Number(cfg.fontSize) || 14));
            setRootVar('--ck-font', cfg.font);
            setRootVar('--ck-heading-font', cfg.headingFont || cfg.font);
            setRootVar('--ck-mono-font', cfg.monoFont || "'Noto Sans Mono', monospace");
            setRootVar('--ck-font-size', `${fontSizePx}px`);
            setRootVar('--ck-bg', pal.bg); setRootVar('--ck-card', pal.card); setRootVar('--ck-sub', pal.subBg);
            setRootVar('--ck-border', pal.border); setRootVar('--ck-accent', pal.accent);
            setRootVar('--ck-text', pal.text); setRootVar('--ck-btn-text', pal.btnText);
            setRootVar('--ck-star', buildStarDataUrl(pal.isDark ? pal.accent : pal.subBg, pal.isDark ? '#FFFDF5' : pal.card, pal.accent, pal.border));
            setRootVar('--ck-note-bg', pal.isDark ? '#201F2A' : '#FFFDF8');
            setRootVar('--ck-note-line', pal.isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(170, 168, 146, 0.28)');
            setRootVar('--ck-note-tape', pal.isDark ? 'rgba(180, 160, 195, 0.42)' : 'color-mix(in srgb, var(--ck-border) 38%, #F4E7E4)');
            setRootVar('--ck-note-sh', pal.isDark ? 'rgba(0, 0, 0, 0.45)' : 'color-mix(in srgb, var(--ck-border) 36%, transparent)');
            setRootVar('--ck-hl-green', pal.isDark ? 'rgba(116, 212, 156, 0.36)' : 'rgba(154, 232, 184, 0.68)');
            setRootVar('--ck-hl-purple', pal.isDark ? 'rgba(184, 152, 240, 0.38)' : 'rgba(208, 178, 246, 0.68)');
            setRootVar('--ck-quote-bg', pal.isDark ? 'rgba(185, 180, 220, 0.14)' : 'color-mix(in srgb, var(--ck-border) 13%, transparent)');
            setRootVar('--ck-nav-glass', `rgba(${cr}, ${cg}, ${cb}, ${pal.isDark ? 0.82 : 0.88})`);
            setRootVar('--ck-nav-panel-bg', `rgba(${br}, ${bgc}, ${bb}, 0.92)`);
            setRootVar('--ck-sheen', `linear-gradient(158deg, rgba(255, 255, 255, ${pal.isDark ? '0.09' : '0.72'}), transparent 48%)`);
            setRootVar('--ck-rim', `inset 0 1px 0 rgba(255, 255, 255, ${pal.isDark ? '0.14' : '0.85'})`);
            setRootVar('--ck-shadow', `0 10px 22px -12px rgba(${pal.isDark ? '0, 0, 0, 0.5' : '40, 60, 90, 0.22'})`);
            if (document.body) {
                document.body.classList.toggle('ck-hide-deco', !cfg.showNoteDeco);
                document.body.classList.toggle('ck-hide-thinking', !!cfg.hideThinking);
                document.body.classList.toggle('ck-lock-bubble', !!cfg.lockBubble);
            }
        }
        async function applyTheme() { applyThemeVars(); await loadAllImages(); syncAssetPreviews(); }

        function isNonPromptPath() {
            return /\/(?:library|history|apps|gallery|dashboard|apikey|logs|usage)(?:\/|$)/i.test(location.pathname);
        }

        function syncBodyStateClasses() {
            if (!document.body) return;
            const noPrompt = isNonPromptPath() || !!document.querySelector('ms-history, ms-history-v2, ms-library') || !document.querySelector('ms-prompt-box');
            document.body.classList.toggle('ck-no-prompt', noPrompt);
            if (noPrompt) {
                const pop = document.getElementById('ck-quick-ooc-popover');
                if (pop) pop.classList.remove('open');
            }
            const pb = document.querySelector('ms-prompt-box');
            if (pb) {
                let cur = pb.parentElement;
                for (let i = 0; i < 3 && cur && cur !== document.body && !cur.matches('ms-playground, main, .mat-drawer-content'); i++) {
                    if (!cur.querySelector('ms-chat-turn') && !cur.classList.contains('ck-prompt-wrap')) cur.classList.add('ck-prompt-wrap');
                    cur = cur.parentElement;
                }
            }
            document.querySelectorAll('nav').forEach((navEl) => {
                if (!navEl.classList.contains('ck-main-nav') && navEl.querySelector('ms-nav-items-v2')) {
                    navEl.classList.add('ck-main-nav');
                    const drawer = navEl.closest('.mat-drawer'); if (drawer) drawer.classList.add('ck-has-v2-nav');
                }
            });
            document.querySelectorAll('.mat-drawer-content > div:first-child, ms-playground > div:first-child').forEach((el) => {
                if (!el.classList.contains('ck-top-bar') && el.querySelector('button')) el.classList.add('ck-top-bar');
            });
        }

        function isWhiteLikeBg(bgStr) {
            if (!bgStr || bgStr === 'transparent' || bgStr === 'rgba(0, 0, 0, 0)') return false;
            const m = bgStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
            if (!m) return false;
            const r = +m[1], g = +m[2], b = +m[3], a = m[4] !== undefined ? +m[4] : 1;
            return a > 0.55 && r >= 225 && g >= 225 && b >= 225 && (Math.max(r, g, b) - Math.min(r, g, b)) <= 26;
        }
        function isHistoryPage() { return isNonPromptPath() || !document.querySelector('ms-prompt-box, ms-chat-turn'); }

        function styleTokenUsagePopups() {
            document.querySelectorAll('.cdk-overlay-pane').forEach((pane) => {
                const txt = pane.textContent || '';
                if (txt.includes('Token Usage:') || (txt.includes('Input tokens:') && txt.includes('Total tokens:'))) {
                    (Array.from(pane.children).find((ch) => ch.getBoundingClientRect().height > 40) || pane).classList.add('ck-token-popover');
                }
            });
        }
        function styleSearchBars() {
            document.querySelectorAll('ms-history input, ms-history-v2 input, ms-library input, .ck-model-dialog input, main input').forEach((inp) => {
                if (inp.closest('ms-prompt-box, ms-chat-turn, #ck-modal')) return;
                if (!(inp.getAttribute('placeholder') || inp.getAttribute('aria-label') || '').toLowerCase().includes('search')) return;
                let cur = inp.parentElement;
                while (cur && cur !== document.body) {
                    const r = cur.getBoundingClientRect();
                    if (r.width > 160 && r.height >= 34 && r.height <= 64) { cur.classList.add('ck-search-light'); break; }
                    if (r.height > 70) break;
                    cur = cur.parentElement;
                }
            });
        }
        function wrapAllModelsInDialog() {
            document.querySelectorAll('.mdc-dialog__surface, [role="dialog"], ms-model-selection').forEach((dlg) => {
                const anchors = Array.from(dlg.querySelectorAll('button, span, mat-icon, div')).filter((el) => {
                    const t = el.textContent ? el.textContent.trim() : '';
                    return t === 'content_copy' || t === 'star' || t === 'star_border' || (el.tagName === 'DIV' && el.children.length === 0 && t.startsWith('Release date:'));
                });
                if (anchors.length > 0 || (dlg.textContent && dlg.textContent.includes('Model selection'))) {
                    (dlg.classList.contains('mdc-dialog__surface') ? dlg : (dlg.closest('.mdc-dialog__surface') || dlg.querySelector('.mdc-dialog__surface') || dlg)).classList.add('ck-model-dialog');
                }
                anchors.forEach((anchor) => {
                    let cur = anchor.parentElement;
                    while (cur && cur !== dlg) {
                        const parent = cur.parentElement; if (!parent) break;
                        const siblingsWithText = Array.from(parent.children).filter((ch) => {
                            const ct = ch.textContent || '';
                            return ct.includes('gemini-') || ct.includes('gemma-') || ct.includes('nano-banana') || ct.includes('Release date:') || ct.includes('content_copy') || ch.getBoundingClientRect().height > 85;
                        });
                        if (siblingsWithText.length >= 2 && cur.getBoundingClientRect().height > 85 && cur.getBoundingClientRect().height < 420) {
                            Array.from(parent.children).forEach((card) => { const r = card.getBoundingClientRect(); if (r.width > 200 && r.height > 85 && r.height < 420) card.classList.add('ck-model-card-wrap'); });
                            break;
                        }
                        cur = parent;
                    }
                });
            });
        }
        function styleRunSettingsPanel() {
            document.querySelectorAll('ms-run-settings, ms-right-panel, mat-drawer.mat-drawer-opened').forEach((panel) => {
                const txt = panel.textContent || '';
                if (!txt.includes('Run settings') && !txt.includes('System instructions') && !txt.includes('Thinking level')) return;
                panel.querySelectorAll('mat-slide-toggle, .mdc-switch, button[role="switch"]').forEach((sw) => {
                    let row = sw.parentElement;
                    while (row && row !== panel) {
                        const r = row.getBoundingClientRect(), swCount = row.querySelectorAll('mat-slide-toggle, .mdc-switch, button[role="switch"]').length;
                        if (swCount === 1 && r.width > 180 && r.height >= 28 && r.height <= 68) { row.classList.add('ck-tool-row-card'); break; }
                        if (swCount > 1) break;
                        row = row.parentElement;
                    }
                });
                panel.querySelectorAll('ms-model-selector, ms-system-instructions, mat-form-field, [class*="model-selector"], [class*="instructions"], [class*="card"]').forEach((c) => {
                    if (c.closest('.ck-single-border-card, .ck-tool-row-card')) return;
                    const r = c.getBoundingClientRect(); if (r.width > 180 && r.height >= 36 && r.height < 260) c.classList.add('ck-single-border-card');
                });
            });
        }
        function tintWhiteContainers() {
            const onHist = isHistoryPage();
            const hasOverlay = !!document.querySelector('.cdk-overlay-pane, [role="dialog"], .mat-drawer-opened');
            const hasSpecial = onHist || hasOverlay || !!document.querySelector('ms-history, ms-history-v2, ms-library');
            if (!hasSpecial) return;
            wrapAllModelsInDialog(); styleRunSettingsPanel(); styleTokenUsagePopups(); styleSearchBars();
            document.querySelectorAll('.mat-drawer-opened, ms-history, ms-history-v2, ms-library, .cdk-overlay-pane, [role="dialog"]' + (onHist ? ', main, .mat-sidenav-content, .mat-drawer-content' : '')).forEach((scope) => {
                if (scope.id && scope.id.startsWith('ck-')) return;
                const isHistoryScope = onHist || /^(MS-HISTORY|MS-HISTORY-V2|MS-LIBRARY)$/i.test(scope.tagName);
                const isLeftNav = /^(MS-NAV|MS-LEFT-NAV|MS-SIDENAV)$/i.test(scope.tagName) || (scope.textContent && scope.textContent.includes('Google AI Studio') && scope.textContent.includes('EXPLORE'));
                [scope, ...scope.querySelectorAll('*')].forEach((el) => {
                    if (el.id && el.id.startsWith('ck-')) return;
                    if (el.closest('.ck-main-nav, ms-thought-chunk, .ck-note-card, #ck-modal, .ck-model-card-wrap, .ck-single-border-card, .ck-tool-row-card, .ck-token-popover, .ck-search-light, ms-prompt-box, .ck-history-card')) return;
                    if (isHistoryScope && (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button' || el.closest('button'))) return;
                    if (el.classList.contains('mat-mdc-dialog-container') || el.classList.contains('mdc-dialog__surface') || el.classList.contains('mat-mdc-dialog-inner-container')) return;
                    if (el.closest('mat-slide-toggle, .mdc-switch') || el.tagName === 'SVG' || el.tagName === 'IMG') return;
                    if (el.classList.contains('ck-tinted-surface') || el.classList.contains('ck-tinted-card') || el.classList.contains('ck-tinted-card-light') || el.classList.contains('ck-model-card-wrap')) return;
                    if (isWhiteLikeBg(getComputedStyle(el).backgroundColor)) {
                        const rect = el.getBoundingClientRect();
                        if (el.closest('.ck-model-dialog') && (el.querySelector('.ck-model-card-wrap') || el.querySelectorAll('button').length >= 2 || (rect.width > 200 && el.textContent && el.textContent.includes('Model selection')))) { el.classList.add('ck-tinted-surface'); return; }
                        if (isLeftNav && (rect.top < 110 || (el.textContent && el.textContent.trim().startsWith('Google AI Studio')))) { el.classList.add('ck-tinted-surface'); return; }
                        if (rect.width > 200 && rect.height > 200) el.classList.add('ck-tinted-surface');
                        else if (rect.width >= 30 && rect.height >= 22) el.classList.add((isHistoryScope || rect.height >= 44) ? 'ck-tinted-card-light' : 'ck-tinted-card');
                    }
                });
            });
        }

        function checkOverlayOpen() {
            if (!document.body) return;
            let open = false;
            const openedDrawer = document.querySelector('.mat-drawer-opened');
            if (openedDrawer && getComputedStyle(openedDrawer).display !== 'none') open = true;
            if (!open && document.querySelector('.mat-drawer-backdrop.mat-drawer-shown')) open = true;
            if (!open) {
                const panes = document.querySelectorAll('.cdk-overlay-pane');
                for (let i = 0; i < panes.length; i++) {
                    const p = panes[i], st = getComputedStyle(p);
                    if (st.display === 'none' || st.visibility === 'hidden') continue;
                    const r = p.getBoundingClientRect();
                    if (r.width > 0 && r.height > 0) { open = true; break; }
                }
            }
            if (!open) {
                const backdrops = document.querySelectorAll('.mat-drawer-backdrop, .cdk-overlay-backdrop, [class*="backdrop"], [class*="scrim"]');
                for (let i = 0; i < backdrops.length; i++) {
                    const bd = backdrops[i];
                    if (bd.closest('#ck-modal, #ck-quick-ooc-popover')) continue;
                    const bst = getComputedStyle(bd);
                    if (bst.display === 'none' || bst.visibility === 'hidden' || bst.pointerEvents === 'none' || parseFloat(bst.opacity) <= 0) continue;
                    const r = bd.getBoundingClientRect();
                    if (r.width > window.innerWidth * 0.35 && r.height > window.innerHeight * 0.35) { open = true; break; }
                }
            }
            if (!open) {
                const panels = document.querySelectorAll('mat-drawer, mat-sidenav, ms-navbar, ms-nav, ms-left-nav, ms-sidenav, nav.ck-main-nav, ms-right-panel, ms-run-settings, [class*="run-settings"], [class*="right-panel"], [class*="left-nav"]');
                for (let i = 0; i < panels.length; i++) {
                    const el = panels[i];
                    if (el.closest('#ck-modal, #ck-quick-ooc-popover')) continue;
                    if (el.matches('mat-drawer:not(.mat-drawer-opened)') || el.closest('.mat-drawer:not(.mat-drawer-opened)')) continue;
                    const st = getComputedStyle(el);
                    if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) <= 0) continue;
                    if (window.innerWidth >= 960 && st.position !== 'fixed' && st.position !== 'absolute') continue;
                    let r = el.getBoundingClientRect();
                    if ((r.width === 0 || r.height === 0) && el.firstElementChild) r = el.firstElementChild.getBoundingClientRect();
                    if (r.width > 120 && r.height > 200 && r.right > 2 && r.left < window.innerWidth - 2) { open = true; break; }
                }
            }
            document.body.classList.toggle('ck-overlay-active', open);
            if (open) {
                const pop = document.getElementById('ck-quick-ooc-popover');
                if (pop) pop.classList.remove('open');
            }
        }

        function getChatScrollContainer() {
            const firstTurn = document.querySelector('ms-chat-turn');
            let el = firstTurn ? firstTurn.parentElement : null;
            while (el && el !== document.body) {
                const st = getComputedStyle(el);
                if ((st.overflowY === 'auto' || st.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 20) return el;
                el = el.parentElement;
            }
            return document.querySelector('ms-autoscroll-container, .chat-container, main') || document.scrollingElement;
        }
        function scrollToChatTop() { const c = getChatScrollContainer(); if (c) c.scrollTo({ top: 0, behavior: 'smooth' }); const f = document.querySelector('ms-chat-turn'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        function scrollToChatBottom() { const c = getChatScrollContainer(); if (c) c.scrollTo({ top: c.scrollHeight, behavior: 'smooth' }); const t = document.querySelectorAll('ms-chat-turn'); if (t.length > 0) t[t.length - 1].scrollIntoView({ behavior: 'smooth', block: 'end' }); }

        let isDecorating = false, decoTimer = null, decoIndex = 0, histDecoIndex = 0, extraVisibleOld = 0, activeLikeFooter = null;
        let lastPromptInputTs = 0, typingResumeTimer = null, postStreamTimer = null;

        function detectRole(turnEl) {
            const attr = (turnEl.getAttribute('data-turn-role') || turnEl.className || '').toLowerCase();
            if (attr.includes('user')) return 'user';
            if (attr.includes('model')) return 'model';
            const label = turnEl.querySelector('.author-label');
            if (label && label.textContent.trim().toLowerCase() === 'user') return 'user';
            return turnEl.querySelector('.user-prompt-container') ? 'user' : 'model';
        }
        function updateHeaderContent(card, role) {
            if (card.dataset.ckChrome !== '1') return;
            const cfg = getConfig(), header = card.querySelector('.ck-chat-header');
            if (!header) return;
            const name = role === 'user' ? (cfg.userName || 'User') : (getCurrentCharName() || 'Tên Char');
            const avtSrc = role === 'user' ? cachedAssets.userAvt : cachedAssets.aiAvt;
            const avtEl = header.querySelector('.ck-chat-avt'), nameEl = header.querySelector('.ck-chat-name');
            if (avtEl) {
                const curImg = avtEl.querySelector('img');
                if (avtSrc) { if (!curImg || curImg.getAttribute('src') !== avtSrc) avtEl.innerHTML = `<img src="${avtSrc}" alt="avt">`; }
                else { const fallback = role === 'user' ? '🌷' : '✨'; if (curImg || avtEl.textContent !== fallback) avtEl.textContent = fallback; }
            }
            if (nameEl && nameEl.textContent !== name) nameEl.textContent = name;
        }
        function ensureTurnChrome(turn) {
            if (!turn || turn.dataset.ckChrome === '1') return;
            turn.dataset.ckChrome = '1';
            const role = turn.dataset.ckRole || detectRole(turn); turn.dataset.ckRole = role;
            const header = document.createElement('div'); header.className = 'ck-chat-header';
            header.innerHTML = `<div class="ck-chat-avt"></div><div class="ck-chat-name"></div><div class="ck-turn-num" title="Số thứ tự đoạn chat">${NARUTO_BADGE_SVG}<span class="ck-turn-num-text">1</span></div>`;
            turn.prepend(header); updateHeaderContent(turn, role);
            const collapseBar = document.createElement('div'); collapseBar.className = 'ck-collapse-bar';
            collapseBar.textContent = '📜 Tin nhắn cũ đã thu gọn (Chạm để xem)';
            collapseBar.onclick = (e) => { e.stopPropagation(); expandTurnCard(turn, true); };
            header.after(collapseBar);
            const idxNum = Number(turn.dataset.ckDecoIdx || 0);
            const pair = DECO_PAIRS[idxNum % DECO_PAIRS.length], cornerEmote = CORNER_EMOTES[idxNum % CORNER_EMOTES.length];
            const dl = document.createElement('div'); dl.className = 'ck-note-deco-l'; dl.innerHTML = pair[0]; turn.appendChild(dl);
            const dr = document.createElement('div'); dr.className = 'ck-note-deco-r'; dr.innerHTML = pair[1]; turn.appendChild(dr);
            const cn = document.createElement('div'); cn.className = 'ck-note-heart'; cn.textContent = cornerEmote; turn.appendChild(cn);
        }
        function updateTurnNumbers() {
            const cards = document.querySelectorAll('ms-chat-turn.ck-note-card');
            for (let idx = 0; idx < cards.length; idx++) {
                const card = cards[idx];
                if (card.dataset.ckChrome !== '1') continue;
                const n = String(idx + 1);
                if (card.dataset.ckTurnNum === n) continue;
                card.dataset.ckTurnNum = n;
                const numText = card.querySelector('.ck-turn-num-text');
                if (numText) { numText.textContent = n; numText.style.fontSize = n.length >= 3 ? '9px' : '10.5px'; }
            }
        }
        function syncHideThinking(targetTurns) {
            const hide = !!getConfig().hideThinking;
            if (document.body) document.body.classList.toggle('ck-hide-thinking', hide);
            (targetTurns || [document]).forEach((root) => {
                root.querySelectorAll('ms-thought-chunk, [class*="thought-chunk"]').forEach((el) => el.classList.toggle('ck-thought-hidden', hide));
                (root === document ? document.querySelectorAll('.ck-note-card mat-expansion-panel') : root.querySelectorAll('mat-expansion-panel')).forEach((panel) => {
                    const header = panel.querySelector('mat-expansion-panel-header, .mat-expansion-panel-header'), txt = (header ? header.textContent : '').toLowerCase();
                    if (txt.includes('model thoughts') || txt.includes('thinking process') || txt.includes('thought for')) panel.classList.toggle('ck-thought-hidden', hide);
                });
            });
        }
        function getActiveVisibleTurns() {
            const keep = Number(getConfig().keepRecentCount) || 6;
            return Array.from(document.querySelectorAll('.ck-note-card:not(.ck-collapsed):not(.ck-ultra-hidden)')).slice(-Math.max(6, keep));
        }
        function highlightChatQuotes(targetTurns) {
            const quoteRegex = /([“"][^“”"\n]{1,600}[”"])/g;
            (targetTurns || getActiveVisibleTurns()).forEach((turn) => {
                if (turn.querySelector('textarea')) return;
                let pillCount = 0;
                const MAX_PILLS = 80;
                turn.querySelectorAll('.turn-content, .user-prompt-container').forEach((root) => {
                    if (pillCount >= MAX_PILLS) return;
                    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), targets = [];
                    let node;
                    while ((node = walker.nextNode())) {
                        if (!node.nodeValue || (!node.nodeValue.includes('"') && !node.nodeValue.includes('“'))) continue;
                        const parent = node.parentElement;
                        if (!parent || parent.closest('.ck-quote-pill, .ck-code-note, ms-code-block, pre, code, ms-thought-chunk, ms-katex, .katex, button, a, script, style, .ck-chat-header, .ck-collapse-bar, .turn-footer')) continue;
                        if (quoteRegex.test(node.nodeValue)) {
                            targets.push(node);
                            if (targets.length >= MAX_PILLS) break;
                        }
                        quoteRegex.lastIndex = 0;
                    }
                    for (let i = 0; i < targets.length && pillCount < MAX_PILLS; i++) {
                        const textNode = targets[i];
                        const val = textNode.nodeValue; quoteRegex.lastIndex = 0;
                        const frag = document.createDocumentFragment();
                        let lastIdx = 0, match;
                        while ((match = quoteRegex.exec(val)) !== null) {
                            if (match.index > lastIdx) frag.appendChild(document.createTextNode(val.slice(lastIdx, match.index)));
                            const span = document.createElement('span'); span.className = 'ck-quote-pill'; span.textContent = match[0]; frag.appendChild(span);
                            lastIdx = match.index + match[0].length;
                            pillCount++;
                            if (pillCount >= MAX_PILLS) break;
                        }
                        if (lastIdx < val.length) frag.appendChild(document.createTextNode(val.slice(lastIdx)));
                        const parentEl = textNode.parentElement;
                        if (textNode.parentNode) {
                            textNode.parentNode.replaceChild(frag, textNode);
                            if (parentEl && (parentEl.tagName === 'EM' || parentEl.tagName === 'I')) parentEl.classList.add('ck-em-quote-wrap');
                        }
                    }
                });
            });
        }
        function hideTurnTimers(targetTurns) {
            (targetTurns || getActiveVisibleTurns()).forEach((turn) => {
                turn.querySelectorAll('.turn-footer, .turn-footer span').forEach((el) => {
                    if (!el.classList.contains('ck-timer-hidden') && !el.querySelector('button, a, input, [role="button"]') && /^\d+(?:\.\d+)?\s*(?:s|ms|m)$/i.test((el.textContent || '').trim())) el.classList.add('ck-timer-hidden');
                });
                turn.querySelectorAll('.turn-footer:not([data-ck-footer-checked])').forEach((footer) => {
                    footer.dataset.ckFooterChecked = '1';
                    const btns = Array.from(footer.querySelectorAll('button, [role="button"]')), visibleBtns = btns.filter((b) => getComputedStyle(b).display !== 'none');
                    if (visibleBtns.length === 0) {
                        const txt = (footer.textContent || '').trim();
                        if (!txt || /^\d+(?:\.\d+)?\s*(?:s|ms|m)$/i.test(txt)) footer.classList.add('ck-timer-hidden');
                    } else if (btns.some(b => { const a = (b.getAttribute('aria-label') || b.getAttribute('mattooltip') || b.textContent || '').toLowerCase(); return a.includes('thumb') || a.includes('good') || a.includes('bad') || a.includes('like'); }) || btns.length >= 2) {
                        footer.classList.add('ck-like-footer');
                    }
                });
            });
        }
        function isRealCodeFence(block) {
            if (!block) return false;
            if (block.tagName === 'PRE' && block.closest('ms-code-block')) return false;
            if (block.closest('ms-katex, ms-math, .katex, .katex-html, .katex-mathml, .katex-display, mjx-container, math, [class*="katex"], [class*="math"], p, span, em, strong, b, i, a')) return false;
            if (block.querySelector('ms-katex, ms-math, .katex, .katex-html, .katex-mathml, .katex-display, mjx-container, math, [class*="katex"], [class*="math"]')) return false;
            if (block.tagName === 'PRE') {
                const disp = getComputedStyle(block).display;
                if (disp === 'inline' || disp === 'inline-block' || disp === 'inline-flex') return false;
                if (!block.querySelector('code')) {
                    const prev = block.previousSibling, next = block.nextSibling;
                    if ((prev && prev.nodeType === 3 && prev.nodeValue.trim()) || (next && next.nodeType === 3 && next.nodeValue.trim())) return false;
                }
            }
            return true;
        }
        function addCodeCopyButtons(targetTurns) {
            (targetTurns || getActiveVisibleTurns()).forEach((turn) => {
                if (!turn.querySelector('ms-code-block, pre')) return;
                turn.querySelectorAll('ms-code-block, pre').forEach((block) => {
                    if (!isRealCodeFence(block)) {
                        block.classList.remove('ck-code-note');
                        const oldBtn = block.querySelector(':scope > .ck-code-copy-btn');
                        if (oldBtn) oldBtn.remove();
                        return;
                    }
                    block.classList.add('ck-code-note');
                    if (block.querySelector(':scope > .ck-code-copy-btn')) return;
                    const hasNativeCopy = Array.from(block.querySelectorAll('button')).some((b) => {
                        const r = b.getBoundingClientRect(); if (r.width === 0 && r.height === 0) return false;
                        const info = ((b.getAttribute('aria-label') || '') + ' ' + (b.getAttribute('mattooltip') || '') + ' ' + (b.textContent || '')).toLowerCase();
                        return info.includes('copy') || info.includes('content_copy');
                    });
                    if (hasNativeCopy) return;
                    const btn = document.createElement('button');
                    btn.type = 'button'; btn.className = 'ck-code-copy-btn'; btn.title = 'Sao chép'; btn.innerHTML = COPY_ICON_SVG;
                    btn.onclick = async (e) => {
                        e.stopPropagation();
                        const target = block.querySelector('pre code') || block.querySelector('pre') || block.querySelector('code') || block;
                        const text = (target.innerText || target.textContent || '').replace(/\u200B/g, '');
                        try { await navigator.clipboard.writeText(text); } catch {
                            const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
                            document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
                        }
                        btn.textContent = '✓'; setTimeout(() => { btn.innerHTML = COPY_ICON_SVG; }, 1200);
                    };
                    block.appendChild(btn);
                });
            });
        }
        function isActivelyStreaming() {
            const box = document.querySelector('ms-prompt-box');
            if (!box) return false;
            return !!box.querySelector('button[aria-label*="Stop" i], button[mattooltip*="Stop" i], .stop-button');
        }
        function processTurnBody(turn, lightOnly = false) {
            if (!turn || turn.querySelector('textarea')) return;
            if (lightOnly) return;
            const lenStr = String(turn.textContent.length);
            if (turn.dataset.ckTextLen === lenStr) {
                if (turn.dataset.ckBtnsDone !== '1') { hideTurnTimers([turn]); replaceReloadStarIcons([turn]); turn.dataset.ckBtnsDone = '1'; }
                return;
            }
            turn.dataset.ckTextLen = lenStr;
            delete turn.dataset.ckBtnsDone;
            syncHideThinking([turn]); highlightChatQuotes([turn]); hideTurnTimers([turn]); addCodeCopyButtons([turn]); replaceReloadStarIcons([turn]);
        }
        const staggeredQueue = [];
        let staggeredScheduled = false;
        function scheduleStaggeredTurnBody(turn) {
            if (!turn || turn.dataset.ckTextLen) return;
            staggeredQueue.push(turn);
            if (staggeredScheduled) return;
            staggeredScheduled = true;
            const runNext = () => {
                if (!staggeredQueue.length) { staggeredScheduled = false; return; }
                const next = staggeredQueue.pop();
                if (next && next.isConnected && !next.classList.contains('ck-collapsed') && !next.classList.contains('ck-ultra-hidden')) {
                    isDecorating = true;
                    try { processTurnBody(next); } finally { isDecorating = false; }
                }
                requestAnimationFrame(runNext);
            };
            requestAnimationFrame(runNext);
        }

        const turnViewportObserver = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const turn = entry.target;
                turnViewportObserver.unobserve(turn);
                if (!turn.classList.contains('ck-ultra-hidden') && !turn.classList.contains('ck-collapsed')) {
                    requestAnimationFrame(() => {
                        if (!turn.isConnected || turn.classList.contains('ck-ultra-hidden') || turn.classList.contains('ck-collapsed')) return;
                        isDecorating = true;
                        try { ensureTurnChrome(turn); processTurnBody(turn); } finally { isDecorating = false; }
                    });
                }
            });
        }, { rootMargin: '500px 0px' }) : null;

        function findRightRailElement() {
            const direct = document.querySelector('ms-prompt-scrollbar');
            if (direct) return direct;
            const candidates = document.querySelectorAll('[class*="scrollbar"], [class*="minimap"]');
            for (let i = 0; i < candidates.length; i++) {
                const el = candidates[i];
                if (el.closest('#ck-modal, #ck-quick-ooc-popover, ms-chat-turn')) continue;
                const r = el.getBoundingClientRect();
                if (r.width > 4 && r.width <= 64 && r.height > 80 && r.left >= window.innerWidth - 64) return el;
            }
            return null;
        }
        function syncRightRailWithVisibleTurns(cardsList) {
            const rail = findRightRailElement();
            if (!rail) return;
            const raw = Array.from(rail.querySelectorAll('button, [role="button"], a'));
            if (!raw.length) return;
            const dots = raw.filter((el) => !raw.some((other) => other !== el && other.contains(el)));
            const allCards = cardsList || Array.from(document.querySelectorAll('ms-chat-turn.ck-note-card'));
            if (!dots.length || !allCards.length) return;

            const userCards = allCards.filter(c => c.dataset.ckRole === 'user');
            const modelCards = allCards.filter(c => c.dataset.ckRole === 'model');
            let mapped = null;
            if (dots.length === allCards.length) mapped = allCards;
            else if (userCards.length > 0 && Math.abs(dots.length - userCards.length) <= 1) mapped = userCards;
            else if (modelCards.length > 0 && Math.abs(dots.length - modelCards.length) <= 1) mapped = modelCards;

            let visibleDotCount = 0;
            dots.forEach((dot, i) => {
                let card = null;
                if (mapped) {
                    card = mapped[Math.min(i, mapped.length - 1)];
                } else {
                    const idx = Math.min(allCards.length - 1, Math.round((i / Math.max(1, dots.length - 1)) * (allCards.length - 1)));
                    card = allCards[idx];
                }
                const hide = !!(card && card.classList.contains('ck-ultra-hidden'));
                if (!hide) visibleDotCount++;
                dot.classList.toggle('ck-rail-dot-hidden', hide);
            });
            if (visibleDotCount === 0 && dots.length > 0) {
                dots[dots.length - 1].classList.remove('ck-rail-dot-hidden');
            }
        }

        function updateLoadOlderBarAfterUnhide() {
            const loadBar = document.getElementById('ck-load-older-bar');
            const remaining = document.querySelectorAll('ms-chat-turn.ck-note-card.ck-ultra-hidden').length;
            if (loadBar) {
                if (remaining <= 0) loadBar.remove();
                else {
                    const countEl = loadBar.querySelector('#ck-hidden-count');
                    if (countEl) countEl.textContent = String(remaining);
                }
            }
            syncRightRailWithVisibleTurns();
        }
        function expandTurnCard(turn, deferBody = false) {
            if (!turn) return;
            const wasHidden = turn.classList.contains('ck-ultra-hidden') || turn.classList.contains('ck-collapsed');
            turn.dataset.ckUserExpanded = '1'; turn.classList.remove('ck-ultra-hidden'); turn.classList.remove('ck-collapsed');
            if (turn.dataset.ckChrome !== '1') {
                isDecorating = true;
                try { ensureTurnChrome(turn); updateTurnNumbers(); } finally { isDecorating = false; }
            }
            if (wasHidden) {
                isDecorating = true;
                try { syncHideThinking([turn]); updateLoadOlderBarAfterUnhide(); } finally { isDecorating = false; }
                if (deferBody) {
                    requestAnimationFrame(() => {
                        if (!turn.isConnected || turn.classList.contains('ck-ultra-hidden') || turn.classList.contains('ck-collapsed')) return;
                        isDecorating = true;
                        try { processTurnBody(turn); } finally { isDecorating = false; }
                    });
                } else {
                    isDecorating = true;
                    try { processTurnBody(turn); } finally { isDecorating = false; }
                }
            }
        }

        const pageWin = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;
        const origScrollIntoView = pageWin.Element.prototype.scrollIntoView;
        pageWin.Element.prototype.scrollIntoView = function (arg) {
            const turn = this && this.closest ? this.closest('ms-chat-turn.ck-note-card') : null;
            if (turn && (turn.classList.contains('ck-ultra-hidden') || turn.classList.contains('ck-collapsed'))) {
                expandTurnCard(turn, true);
            }
            return origScrollIntoView.call(this, arg);
        };

        function decorateHistoryCards() {
            if (!isHistoryPage() && !document.querySelector('ms-history, ms-history-v2, ms-library')) return;
            const root = document.querySelector('ms-history, ms-history-v2, ms-library, main, .mat-sidenav-content, .mat-drawer-content') || document.body;
            const foundCards = new Set();
            const menuBtns = Array.from(root.querySelectorAll('button, [role="button"]')).filter((btn) => {
                if (btn.closest('header, ms-header, ms-toolbar, mat-drawer, nav, ms-chat-turn, ms-prompt-box, [role="dialog"], #ck-modal, .ck-history-card')) return false;
                const r = btn.getBoundingClientRect(); if (r.width <= 0 || r.height <= 0 || r.width > 64 || r.height > 64) return false;
                const txt = (btn.textContent || '').trim(), aria = (btn.getAttribute('aria-label') || btn.getAttribute('mattooltip') || btn.getAttribute('title') || '').toLowerCase();
                return txt === 'more_vert' || aria.includes('more') || aria.includes('option') || aria.includes('menu') || btn.getAttribute('aria-haspopup') === 'menu';
            });
            menuBtns.forEach((btn) => {
                let cur = btn.parentElement, best = null, bestStyled = null;
                while (cur && cur !== root && cur !== document.body) {
                    const r = cur.getBoundingClientRect(), txt = cur.textContent || '';
                    if (menuBtns.filter((mb) => cur.contains(mb)).length > 1 || r.height > 420) break;
                    if (r.width >= 200 && r.height >= 70 && (txt.includes('Updated') || txt.includes('Created') || txt.includes('ago'))) {
                        best = cur;
                        const st = getComputedStyle(cur);
                        if ((st.backgroundColor && st.backgroundColor !== 'rgba(0, 0, 0, 0)' && st.backgroundColor !== 'transparent') || parseFloat(st.borderRadius) >= 6) bestStyled = cur;
                    }
                    cur = cur.parentElement;
                }
                if (bestStyled || best) foundCards.add(bestStyled || best);
            });
            foundCards.forEach((card) => {
                if (card.dataset.ckHistDeco === '1' || card.closest('.ck-history-card')) return;
                card.dataset.ckHistDeco = '1'; card.classList.add('ck-history-card');
                card.querySelectorAll('.ck-tinted-card, .ck-tinted-card-light, .ck-tinted-surface').forEach((ch) => ch.classList.remove('ck-tinted-card', 'ck-tinted-card-light', 'ck-tinted-surface'));
                const pair = DECO_PAIRS[histDecoIndex % DECO_PAIRS.length], cornerEmote = CORNER_EMOTES[histDecoIndex % CORNER_EMOTES.length]; histDecoIndex++;
                const dl = document.createElement('div'); dl.className = 'ck-note-deco-l'; dl.innerHTML = pair[0]; card.appendChild(dl);
                const dr = document.createElement('div'); dr.className = 'ck-note-deco-r'; dr.innerHTML = pair[1]; card.appendChild(dr);
                const cn = document.createElement('div'); cn.className = 'ck-note-heart'; cn.textContent = cornerEmote; card.appendChild(cn);
            });
        }

        function replaceReloadStarIcons(targetTurns) {
            (targetTurns || getActiveVisibleTurns()).forEach((turn) => {
                turn.querySelectorAll('button:not([data-ck-star-done])').forEach((btn) => {
                    const aria = (btn.getAttribute('aria-label') || btn.getAttribute('mattooltip') || btn.title || '').toLowerCase();
                    const iconSpan = btn.querySelector('.material-symbols-outlined, mat-icon'), iconText = iconSpan ? iconSpan.textContent.trim().toLowerCase() : '';
                    const isMiddle = btn.querySelector('svg') && ((btn.previousElementSibling ? btn.previousElementSibling.textContent.toLowerCase() : '').includes('edit') || (btn.nextElementSibling ? btn.nextElementSibling.textContent.toLowerCase() : '').includes('more_vert'));
                    if (aria.includes('rerun') || aria.includes('regenerate') || aria.includes('retry') || aria.includes('refresh') || ['refresh','autorenew','spark','replay','sparkle'].includes(iconText) || isMiddle) {
                        btn.dataset.ckStarDone = '1';
                        Array.from(btn.children).forEach((ch) => { if (!ch.classList.contains('mat-mdc-button-touch-target') && !ch.classList.contains('mat-ripple')) ch.style.display = 'none'; });
                        const sw = document.createElement('span'); sw.className = 'ck-star-reload-wrap'; sw.innerHTML = STAR_RELOAD_SVG; btn.appendChild(sw);
                        if (btn.parentElement) btn.parentElement.classList.add('ck-actions-wrap');
                    }
                });
            });
        }

        function ensureLeftOOC() {
            if (isNonPromptPath() || document.body.classList.contains('ck-no-prompt')) return;
            const promptBox = document.querySelector('ms-prompt-box');
            if (!promptBox || document.getElementById('ck-ooc-side-wrap')) return;
            const wrap = document.createElement('div'); wrap.id = 'ck-ooc-side-wrap';
            const oocBtn = document.createElement('button'); oocBtn.id = 'ck-quick-ooc-trigger'; oocBtn.type = 'button'; oocBtn.textContent = '⚡ OOC';
            oocBtn.onclick = (e) => {
                e.stopPropagation();
                const pop = document.getElementById('ck-quick-ooc-popover');
                if (pop) { pop.style.bottom = Math.max(80, window.innerHeight - oocBtn.getBoundingClientRect().top + 6) + 'px'; pop.classList.toggle('open'); }
            };
            wrap.appendChild(oocBtn); promptBox.parentNode.insertBefore(wrap, promptBox);
        }

        function applyAntiLagCollapse(forceExpandAll = false) {
            const cfg = getConfig(), cards = Array.from(document.querySelectorAll('ms-chat-turn.ck-note-card'));
            const keep = Math.max(1, Number(cfg.keepRecentCount) || 6), collapseCutoff = cards.length - keep;
            const ultraKeepTotal = 50 + extraVisibleOld;
            const ultraCutoff = (cfg.ultraLightMode && !forceExpandAll) ? (cards.length - ultraKeepTotal) : -1;
            let ultraHiddenCount = 0, lastHiddenCard = null;
            cards.forEach((card, idx) => {
                if (idx < ultraCutoff && card.dataset.ckUserExpanded !== '1') {
                    if (!card.classList.contains('ck-ultra-hidden')) card.classList.add('ck-ultra-hidden');
                    if (card.classList.contains('ck-collapsed')) card.classList.remove('ck-collapsed');
                    ultraHiddenCount++;
                    lastHiddenCard = card;
                } else {
                    if (card.classList.contains('ck-ultra-hidden')) card.classList.remove('ck-ultra-hidden');
                    if (forceExpandAll) {
                        card.classList.remove('ck-collapsed');
                        if (card.dataset.ckChrome !== '1' || !card.dataset.ckTextLen) {
                            if (idx >= cards.length - 4) { ensureTurnChrome(card); processTurnBody(card); }
                            else if (turnViewportObserver) turnViewportObserver.observe(card);
                            else { ensureTurnChrome(card); scheduleStaggeredTurnBody(card); }
                        }
                    } else {
                        if (card.dataset.ckChrome !== '1') ensureTurnChrome(card);
                        if (!cfg.collapseOldTurns || idx >= collapseCutoff || card.dataset.ckUserExpanded === '1') {
                            card.classList.remove('ck-collapsed');
                            if (!card.dataset.ckTextLen) {
                                if (idx >= cards.length - 2) processTurnBody(card, isActivelyStreaming());
                                else if (turnViewportObserver) turnViewportObserver.observe(card);
                                else scheduleStaggeredTurnBody(card);
                            }
                        } else if (!card.classList.contains('ck-collapsed')) {
                            card.classList.add('ck-collapsed');
                        }
                    }
                }
            });
            updateTurnNumbers();
            let loadBar = document.getElementById('ck-load-older-bar');
            if (ultraHiddenCount > 0 && lastHiddenCard && lastHiddenCard.parentNode) {
                if (!loadBar) {
                    loadBar = document.createElement('div'); loadBar.id = 'ck-load-older-bar';
                    loadBar.innerHTML = `🚀 Đã ẩn <strong id="ck-hidden-count"></strong> tin nhắn rất cũ để chống lag ·<br>Chạm để hiện thêm 10 tin`;
                    loadBar.onclick = (e) => {
                        e.stopPropagation();
                        extraVisibleOld += 10;
                        applyAntiLagCollapse(false);
                    };
                }
                loadBar.querySelector('#ck-hidden-count').textContent = String(ultraHiddenCount);
                if (lastHiddenCard.nextSibling !== loadBar) lastHiddenCard.parentNode.insertBefore(loadBar, lastHiddenCard.nextSibling);
            } else if (loadBar) loadBar.remove();
            syncRightRailWithVisibleTurns(cards);
        }

        async function checkChatRouteChange() {
            const currentChatId = getCurrentChatId();
            if (lastLoadedChatId === currentChatId) return;
            const prevChatId = lastLoadedChatId;
            if (prevChatId === 'new_chat' && currentChatId !== 'new_chat' && document.querySelectorAll('ms-chat-turn').length > 0) {
                const cur = getConfig();
                if (!cur.chatProfiles[currentChatId] && (newChatTempChar.aiName || newChatTempChar.aiAvt)) {
                    cur.chatProfiles[currentChatId] = { aiName: newChatTempChar.aiName };
                    if (newChatTempChar.aiAvt) await saveAsset('aiAvt_' + currentChatId, newChatTempChar.aiAvt);
                    cachedCfg = cur; localStorage.setItem('chiikawa_cfg_v21', JSON.stringify(cur));
                }
            }
            if (currentChatId === 'new_chat') newChatTempChar = { aiName: '', aiAvt: null };
            extraVisibleOld = 0; await loadAllImages(); syncAssetPreviews(); refreshAllChatHeaders();
        }

        function decorateChatTurns() {
            if (isDecorating) return;
            isDecorating = true;
            try {
                if (lastLoadedChatId !== getCurrentChatId()) checkChatRouteChange();
                syncBodyStateClasses();
                const newTurns = Array.from(document.querySelectorAll('ms-chat-turn:not([data-ck-decorated])'));
                newTurns.forEach((turn) => {
                    turn.dataset.ckDecorated = '1'; turn.dataset.ckDecoIdx = String(decoIndex++); turn.dataset.ckRole = detectRole(turn);
                    turn.classList.add('ck-note-card');
                    turn.addEventListener('click', () => { if (turn.classList.contains('ck-collapsed')) expandTurnCard(turn, true); });
                });
                if (newTurns.length > 0) applyAntiLagCollapse();
                else syncRightRailWithVisibleTurns();
                ensureLeftOOC(); decorateHistoryCards(); tintWhiteContainers(); checkOverlayOpen();
            } finally { isDecorating = false; }
        }

        function refreshAllChatHeaders() { document.querySelectorAll('.ck-note-card[data-ck-chrome="1"]').forEach((card) => updateHeaderContent(card, card.dataset.ckRole || 'model')); }

        function insertToPrompt(text, inline = false) {
            const textarea = document.querySelector('ms-prompt-box textarea, textarea[aria-label*="prompt"], footer textarea, textarea');
            if (!textarea) { alert('Không tìm thấy ô nhập chat trên màn hình!'); return false; }
            const currentVal = textarea.value || '', sep = inline ? (currentVal && !/\s$/.test(currentVal) ? ' ' : '') : '\n\n';
            const newVal = currentVal.trim() ? (inline ? currentVal + sep + text : currentVal.trimEnd() + '\n\n' + text) : text;
            Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set.call(textarea, newVal);
            textarea.dispatchEvent(new Event('input', { bubbles: true }));
            textarea.dispatchEvent(new Event('change', { bubbles: true }));
            return true;
        }

        let renderOOCListModalFn = null;
        function renderQuickOOCBar() {
            const pop = document.getElementById('ck-quick-ooc-popover'); if (!pop) return;
            const list = getConfig().oocList || [];
            pop.innerHTML = `<div class="ck-pop-head"><span style="font-size:12.5px; font-weight:700;">⚡ Quick OOC</span><div class="ck-pop-head-actions"><button id="ck-pop-up" type="button" class="ck-btn-small" title="Lên đầu đoạn chat">↑</button><button id="ck-pop-down" type="button" class="ck-btn-small" title="Xuống đoạn đang chat">↓</button><button id="ck-pop-toggle-add" type="button" class="ck-btn-small">➕ Thêm</button></div></div><div id="ck-pop-add-form"><input type="text" id="ck-pop-new-label" placeholder="Tên ngắn (VD: 🌸 Ngọt ngào)" class="ck-input" style="margin-bottom:5px; padding:5px 8px; font-size:12px;"/><textarea id="ck-pop-new-text" rows="2" placeholder="Nội dung lệnh OOC..." class="ck-textarea" style="margin-bottom:5px; padding:5px 8px; font-size:12px;"></textarea><div style="display:flex; gap:6px;"><button id="ck-pop-save-btn" type="button" class="ck-btn-small" style="flex:1;">💾 Lưu</button><button id="ck-pop-cancel-btn" type="button" class="ck-btn-small">Hủy</button></div></div><div id="ck-pop-items"></div>`;
            document.getElementById('ck-pop-up').onclick = (e) => { e.stopPropagation(); scrollToChatTop(); pop.classList.remove('open'); };
            document.getElementById('ck-pop-down').onclick = (e) => { e.stopPropagation(); scrollToChatBottom(); pop.classList.remove('open'); };
            const form = document.getElementById('ck-pop-add-form');
            document.getElementById('ck-pop-toggle-add').onclick = (e) => { e.stopPropagation(); form.classList.toggle('open'); };
            document.getElementById('ck-pop-cancel-btn').onclick = (e) => { e.stopPropagation(); form.classList.remove('open'); };
            document.getElementById('ck-pop-save-btn').onclick = (e) => {
                e.stopPropagation();
                const label = document.getElementById('ck-pop-new-label').value.trim(), text = document.getElementById('ck-pop-new-text').value.trim();
                if (!label || !text) { alert('Hãy nhập đủ Tên nút và Nội dung OOC!'); return; }
                const current = getConfig(); current.oocList.push({ label, text }); setConfig(current, { ooc: true });
                if (renderOOCListModalFn) renderOOCListModalFn();
            };
            const itemsBox = document.getElementById('ck-pop-items');
            if (list.length === 0) itemsBox.innerHTML = '<div style="font-size:11.5px; opacity:0.7;">Chưa có lệnh nào. Bấm ➕ Thêm ở trên!</div>';
            else list.forEach((item) => {
                const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'ck-pop-ooc-btn'; btn.textContent = item.label;
                btn.onclick = () => { insertToPrompt(item.text); pop.classList.remove('open'); }; itemsBox.appendChild(btn);
            });
        }

        function onRouteChangeInstant() {
            syncBodyStateClasses();
            checkOverlayOpen();
            setTimeout(() => { checkChatRouteChange(); decorateChatTurns(); }, 120);
        }
        const origPushState = pageWin.history.pushState; pageWin.history.pushState = function () { const r = origPushState.apply(this, arguments); onRouteChangeInstant(); return r; };
        const origReplaceState = pageWin.history.replaceState; pageWin.history.replaceState = function () { const r = origReplaceState.apply(this, arguments); onRouteChangeInstant(); return r; };
        window.addEventListener('popstate', onRouteChangeInstant);

        let cachedPromptBox = null;
        document.addEventListener('input', (e) => {
            if (!cachedPromptBox || !cachedPromptBox.isConnected) cachedPromptBox = document.querySelector('ms-prompt-box');
            if (cachedPromptBox && cachedPromptBox.contains(e.target)) lastPromptInputTs = Date.now();
        }, true);

        let pendingDirtyTurns = new Set(), pendingNeedsOverlayCheck = false, pendingNeedsLayoutWork = false, pendingRailSync = false;
        function runIncrementalUpdate() {
            const dirty = Array.from(pendingDirtyTurns), doOverlay = pendingNeedsOverlayCheck, doLayout = pendingNeedsLayoutWork, doRail = pendingRailSync;
            pendingDirtyTurns.clear(); pendingNeedsOverlayCheck = false; pendingNeedsLayoutWork = false; pendingRailSync = false;
            if ((doLayout || dirty.length > 0) && document.querySelector('ms-chat-turn:not([data-ck-decorated])')) { decorateChatTurns(); return; }
            if (dirty.length > 0) {
                const streaming = isActivelyStreaming();
                isDecorating = true;
                try { dirty.forEach((t) => { if (!t.classList.contains('ck-collapsed') && !t.classList.contains('ck-ultra-hidden') && !t.querySelector('textarea')) processTurnBody(t, streaming); }); }
                finally { isDecorating = false; }
                if (streaming) {
                    dirty.forEach((t) => pendingDirtyTurns.add(t));
                    clearTimeout(postStreamTimer);
                    postStreamTimer = setTimeout(() => { if (!isActivelyStreaming() && pendingDirtyTurns.size > 0) runIncrementalUpdate(); }, 950);
                }
            }
            if (doLayout) { syncBodyStateClasses(); ensureLeftOOC(); decorateHistoryCards(); tintWhiteContainers(); syncRightRailWithVisibleTurns(); }
            else if (doRail) syncRightRailWithVisibleTurns();
            if (doOverlay || doLayout) checkOverlayOpen();
        }

        const OVERLAY_SELECTOR = 'mat-drawer, mat-sidenav, ms-navbar, ms-nav, ms-left-nav, ms-sidenav, nav.ck-main-nav, ms-right-panel, ms-run-settings, .mat-drawer-backdrop, .cdk-overlay-backdrop, .cdk-overlay-container, .cdk-overlay-pane, [class*="backdrop"], [class*="scrim"], [class*="drawer"], [class*="run-settings"], [class*="right-panel"], [class*="left-nav"]';
        const observer = new MutationObserver((mutations) => {
            if (isDecorating) return;
            if (!cachedPromptBox || !cachedPromptBox.isConnected) cachedPromptBox = document.querySelector('ms-prompt-box');
            const modalEl = document.getElementById('ck-modal');
            const oocPopEl = document.getElementById('ck-quick-ooc-popover');
            let relevant = false, instantOverlay = false;
            for (let i = 0; i < mutations.length; i++) {
                const m = mutations[i], t = m.target;
                if (!t || t.nodeType !== 1 || t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' || (t.id && t.id.startsWith('ck-'))) continue;
                if ((modalEl && modalEl.contains(t)) || (oocPopEl && oocPopEl.contains(t))) continue;
                if (m.type === 'attributes') {
                    if (t.closest && t.closest('ms-chat-turn, ms-prompt-box')) continue;
                    if ((t.matches && t.matches(OVERLAY_SELECTOR)) || (t.closest && t.closest(OVERLAY_SELECTOR))) {
                        instantOverlay = true;
                    }
                    continue;
                }
                if (cachedPromptBox && cachedPromptBox.contains(t)) continue;
                if (t.closest && t.closest('header, ms-header, ms-toolbar, .ck-top-bar')) continue;
                if (t.closest && t.closest('ms-prompt-scrollbar')) { pendingRailSync = true; relevant = true; continue; }
                const turn = t.closest ? t.closest('ms-chat-turn') : null;
                if (turn) { if (!turn.querySelector('textarea')) { pendingDirtyTurns.add(turn); relevant = true; } continue; }
                if (m.addedNodes && m.addedNodes.length > 0) {
                    let found = false;
                    for (let j = 0; j < m.addedNodes.length; j++) {
                        const n = m.addedNodes[j]; if (n.nodeType !== 1 || (n.id && n.id.startsWith('ck-'))) continue;
                        if (n.matches && n.matches('ms-chat-turn')) { pendingDirtyTurns.add(n); found = true; }
                        else if (n.matches && n.matches('ms-prompt-scrollbar')) { pendingRailSync = true; relevant = true; }
                        else if (n.querySelectorAll) {
                            const cts = n.querySelectorAll('ms-chat-turn');
                            if (cts.length) { cts.forEach(ct => pendingDirtyTurns.add(ct)); found = true; }
                        }
                        if (n.matches && (n.matches('.cdk-overlay-pane, [role="dialog"], ms-history, ms-history-v2, ms-library, ms-prompt-box') || n.matches(OVERLAY_SELECTOR))) { found = true; instantOverlay = true; }
                    }
                    if (found) { pendingNeedsLayoutWork = true; pendingNeedsOverlayCheck = true; relevant = true; }
                } else if ((m.removedNodes && m.removedNodes.length > 0 && ((t.matches && t.matches(OVERLAY_SELECTOR)) || (t.closest && t.closest(OVERLAY_SELECTOR)))) || (t.closest && t.closest('mat-drawer, mat-sidenav, .mat-drawer-backdrop, .cdk-overlay-container, .cdk-overlay-pane'))) {
                    pendingNeedsOverlayCheck = true; pendingNeedsLayoutWork = true; relevant = true; instantOverlay = true;
                }
            }
            if (instantOverlay) {
                syncBodyStateClasses();
                checkOverlayOpen();
                requestAnimationFrame(() => { syncBodyStateClasses(); checkOverlayOpen(); });
            }
            if (!relevant) return;
            if (Date.now() - lastPromptInputTs < 1200) {
                clearTimeout(typingResumeTimer);
                typingResumeTimer = setTimeout(() => {
                    if (pendingDirtyTurns.size > 0 || pendingNeedsLayoutWork || pendingNeedsOverlayCheck || pendingRailSync) runIncrementalUpdate();
                }, 1250);
                return;
            }
            clearTimeout(decoTimer);
            const delay = document.getElementById('ck-dino-loader') ? 80 : (isActivelyStreaming() ? 800 : 320);
            decoTimer = setTimeout(runIncrementalUpdate, delay);
        });
        observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'aria-hidden', 'hidden'] });

        const onTransitionOverlay = (e) => {
            const t = e.target;
            if (t && t.nodeType === 1 && ((t.matches && t.matches(OVERLAY_SELECTOR)) || (t.closest && t.closest(OVERLAY_SELECTOR)))) {
                checkOverlayOpen();
            }
        };
        document.addEventListener('transitionstart', onTransitionOverlay, true);
        document.addEventListener('transitionend', onTransitionOverlay, true);

        let scrollTintTimer = null;
        document.addEventListener('scroll', (e) => {
            if (e.target && e.target.closest && (e.target.closest('.mdc-dialog__surface, [role="dialog"]') || isHistoryPage())) {
                clearTimeout(scrollTintTimer); scrollTintTimer = setTimeout(() => { decorateHistoryCards(); tintWhiteContainers(); }, 120);
            }
        }, true);

        let lastTokenTrigger = null;
        document.addEventListener('click', (e) => {
            const target = e.target;
            if (target && target.closest && target.closest('ms-prompt-box')) return;
            const headerBar = target && target.closest ? target.closest('header, ms-header, ms-toolbar, mat-toolbar, .toolbar') : null;
            if (headerBar && (target.textContent || '').toLowerCase().includes('token')) {
                lastTokenTrigger = target;
                document.querySelectorAll('.cdk-overlay-pane').forEach((p) => { if (p.dataset.ckTokenHidden === '1') { p.style.display = ''; delete p.dataset.ckTokenHidden; } });
            }
            if (document.body.classList.contains('ck-overlay-active')) {
                const tokenPop = document.querySelector('.ck-token-popover');
                if (tokenPop && !tokenPop.contains(target) && !(lastTokenTrigger && lastTokenTrigger.contains(target))) {
                    const pane = tokenPop.closest('.cdk-overlay-pane');
                    if (lastTokenTrigger) { lastTokenTrigger.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true })); lastTokenTrigger.dispatchEvent(new MouseEvent('mouseout', { bubbles: true })); lastTokenTrigger.blur && lastTokenTrigger.blur(); }
                    const backdrop = document.querySelector('.cdk-overlay-backdrop'); if (backdrop) backdrop.click();
                    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }));
                    setTimeout(() => { if (pane && pane.isConnected && getComputedStyle(pane).display !== 'none') { pane.style.display = 'none'; pane.dataset.ckTokenHidden = '1'; } checkOverlayOpen(); }, 50);
                }
            }
            const footer = target && target.closest ? target.closest('.ck-like-footer') : null;
            if (footer && !footer.classList.contains('ck-footer-open')) {
                e.preventDefault(); e.stopPropagation();
                if (activeLikeFooter && activeLikeFooter !== footer) activeLikeFooter.classList.remove('ck-footer-open');
                footer.classList.add('ck-footer-open'); activeLikeFooter = footer; return;
            }
            if (!footer && activeLikeFooter) { activeLikeFooter.classList.remove('ck-footer-open'); activeLikeFooter = null; }
        }, true);

        document.addEventListener('click', (e) => {
            const t = e.target;
            if (t && t.closest && t.closest('ms-prompt-box, #ck-modal, #ck-quick-ooc-popover')) return;
            if (t && t.closest && t.closest('.ck-note-card') && !t.closest('button, [role="button"]')) return;
            syncBodyStateClasses();
            checkOverlayOpen();
            requestAnimationFrame(() => { syncBodyStateClasses(); checkOverlayOpen(); });
            setTimeout(() => { syncBodyStateClasses(); checkOverlayOpen(); }, 16);
            setTimeout(() => {
                syncBodyStateClasses();
                checkOverlayOpen();
                if (isHistoryPage() || document.querySelector('.cdk-overlay-pane, [role="dialog"], .mat-drawer-opened')) { decorateHistoryCards(); tintWhiteContainers(); }
            }, 50);
        });

        function createUI() {
            if (document.getElementById('ck-circle-bubble')) return;
            const cfg = getConfig();
            const mediaPlayer = document.createElement('video'); mediaPlayer.id = 'ck-audio-player'; mediaPlayer.loop = true; mediaPlayer.playsInline = true; mediaPlayer.setAttribute('playsinline', ''); mediaPlayer.setAttribute('webkit-playsinline', ''); mediaPlayer.preload = 'auto'; mediaPlayer.volume = cfg.musicVolume ?? 0.7; mediaPlayer.style.cssText = 'position:fixed;left:-20px;top:-20px;width:2px;height:2px;opacity:0.001;pointer-events:none;z-index:-1;'; document.body.appendChild(mediaPlayer);
            const ytHost = document.createElement('div'); ytHost.id = 'ck-yt-host'; document.body.appendChild(ytHost);
            const oocPopover = document.createElement('div'); oocPopover.id = 'ck-quick-ooc-popover'; document.body.appendChild(oocPopover);
            document.addEventListener('click', (e) => { if (!oocPopover.contains(e.target) && e.target.id !== 'ck-quick-ooc-trigger') oocPopover.classList.remove('open'); });
            const bubble = document.createElement('div'); bubble.id = 'ck-circle-bubble'; bubble.innerHTML = `<div class="ck-bubble-inner"></div>`; document.body.appendChild(bubble);
            const badge = document.createElement('div'); badge.id = 'ck-music-badge'; badge.textContent = '🎵'; document.body.appendChild(badge);

            const initX = cfg.bubbleX !== null ? cfg.bubbleX : (window.innerWidth - 62), initY = cfg.bubbleY !== null ? cfg.bubbleY : (window.innerHeight - 185);
            function setBubblePos(x, y) { const cx = Math.max(8, Math.min(x, window.innerWidth - 56)), cy = Math.max(8, Math.min(y, window.innerHeight - 56)); bubble.style.left = cx + 'px'; bubble.style.top = cy + 'px'; badge.style.left = (cx + 32) + 'px'; badge.style.top = (cy - 4) + 'px'; }
            setBubblePos(initX, initY);

            let isDragging = false, hasMoved = false, startX = 0, startY = 0, origX = 0, origY = 0;
            function onTouchMoveBubble(e) { if (!isDragging || getConfig().lockBubble) return; e.preventDefault(); onDragMove(e.touches[0].clientX, e.touches[0].clientY); }
            function onDragStart(cx, cy, isTouch = false) { isDragging = true; hasMoved = false; startX = cx; startY = cy; const rect = bubble.getBoundingClientRect(); origX = rect.left; origY = rect.top; if (isTouch) window.addEventListener('touchmove', onTouchMoveBubble, { passive: false }); }
            function onDragMove(cx, cy) { if (!isDragging || getConfig().lockBubble) return; const dx = cx - startX, dy = cy - startY; if (Math.abs(dx) > 10 || Math.abs(dy) > 10) hasMoved = true; if (hasMoved) setBubblePos(origX + dx, origY + dy); }
            function openModal() { document.getElementById('ck-ai-name').value = getCurrentCharName(); modal.classList.add('open'); syncYtSlotPos(); }
            function closeModal() { modal.classList.remove('open'); syncYtSlotPos(); }
            function onDragEnd() {
                window.removeEventListener('touchmove', onTouchMoveBubble);
                if (!isDragging) return;
                isDragging = false;
                if (hasMoved) { const rect = bubble.getBoundingClientRect(); setConfig({ ...getConfig(), bubbleX: rect.left, bubbleY: rect.top }, {}); }
                else openModal();
            }
            bubble.addEventListener('touchstart', (e) => { e.preventDefault(); onDragStart(e.touches[0].clientX, e.touches[0].clientY, true); }, { passive: false });
            window.addEventListener('touchend', onDragEnd, { passive: true });
            window.addEventListener('touchcancel', () => { window.removeEventListener('touchmove', onTouchMoveBubble); isDragging = false; }, { passive: true });
            bubble.addEventListener('mousedown', (e) => onDragStart(e.clientX, e.clientY, false));
            window.addEventListener('mousemove', (e) => onDragMove(e.clientX, e.clientY), { passive: true });
            window.addEventListener('mouseup', onDragEnd, { passive: true });

            const modal = document.createElement('div'); modal.id = 'ck-modal';
            modal.innerHTML = `<div id="ck-modal-box"><div class="ck-modal-head"><div style="display:flex; justify-content:space-between; align-items:center;"><h3 style="margin:0; font-size:16px;">🌸 Cài đặt</h3><button id="ck-close-modal" class="ck-btn-small">Đóng ✕</button></div><div class="ck-tabs"><button class="ck-tab-btn active" data-tab="tab-profile">👤 Hồ sơ</button><button class="ck-tab-btn" data-tab="tab-style">🎨 Theme</button><button class="ck-tab-btn" data-tab="tab-ooc">⚡ Tối ưu</button><button class="ck-tab-btn" data-tab="tab-feedback">💌 Góp ý</button></div></div><div class="ck-modal-body" id="ck-modal-body">
                <div id="tab-profile" class="ck-tab-panel active"><div class="ck-section"><div class="ck-profile-grid"><div class="ck-profile-col"><div class="ck-profile-role-tag">🌷 User</div><div id="ck-user-avt-preview" class="ck-avt-circle-preview" title="Chạm để đổi ảnh">🌷</div><div class="ck-profile-avt-actions"><button id="ck-user-avt-btn" class="ck-btn-small">📷 Ảnh</button><button id="ck-user-avt-clear" class="ck-btn-small">✕</button></div><input type="text" id="ck-user-name" placeholder="Tên User..." class="ck-input ck-profile-name-input"/><input type="file" id="ck-user-avt" accept="image/*" style="display:none;"/></div><div class="ck-profile-col"><div class="ck-profile-role-tag">✨ Char</div><div id="ck-ai-avt-preview" class="ck-avt-circle-preview" title="Chạm để đổi ảnh">✨</div><div class="ck-profile-avt-actions"><button id="ck-ai-avt-btn" class="ck-btn-small">📷 Ảnh</button><button id="ck-ai-avt-clear" class="ck-btn-small">✕</button></div><input type="text" id="ck-ai-name" placeholder="Tên Char" class="ck-input ck-profile-name-input"/><input type="file" id="ck-ai-avt" accept="image/*" style="display:none;"/></div></div></div><div class="ck-section"><div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;"><span style="font-weight:700; font-size:13px;">🎵 Nhạc nền</span><div style="display:flex; gap:5px; align-items:center;"><button id="ck-music-toggle" class="ck-btn-small">▶ Phát nhạc</button><button id="ck-music-clear" class="ck-btn-small" title="Tắt & xóa nhạc nền">✕</button></div></div><div style="font-size:12px; margin-bottom:6px;">Bài: <strong id="ck-music-label"></strong></div><input type="range" id="ck-volume-range" min="0" max="1" step="0.05" value="${cfg.musicVolume ?? 0.7}" style="width:100%; margin-bottom:8px;"><input type="file" id="ck-music-file" accept="audio/*,video/*,.mp3,.m4a,.wav,.aac,.ogg,.mov,.mp4" class="ck-input" style="padding:4px; margin-bottom:6px;"/><div style="display:flex; gap:6px;"><input type="text" id="ck-music-url" placeholder="Dán link YouTube hoặc .mp3..." class="ck-input"/><button id="ck-music-save-url" class="ck-btn-small">Lưu</button></div><div id="ck-yt-slot" style="display:none; width:100%; height:150px; margin-top:8px; border-radius:12px;"></div><div id="ck-yt-hint" style="display:none; font-size:11px; opacity:0.78; margin-top:4px;">💡 Nếu iOS chặn tự phát, chạm 1 lần vào khung YouTube ở trên rồi đóng cài đặt vẫn nghe bình thường.</div></div></div>
                <div id="tab-style" class="ck-tab-panel"><div class="ck-subtab-bar"><button type="button" class="ck-subtab-btn active" data-subtab="subtab-colors">màu sắc</button><button type="button" class="ck-subtab-btn" data-subtab="subtab-fonts">kiểu chữ</button></div><div id="subtab-colors" class="ck-subtab-panel active"><div class="ck-palette-head"><strong>bảng màu</strong><span>14 lựa chọn · sáng | tối</span></div><div id="ck-theme-grid" class="ck-theme-grid"></div><div id="ck-custom-color-box" class="ck-section" style="display:${cfg.themePreset === 'custom' ? 'block' : 'none'};"><div style="font-weight:700; font-size:12.5px; margin-bottom:4px;">🎨 Tùy chỉnh màu riêng</div><div class="ck-color-grid"><div class="ck-color-item"><span>Nền ngoài</span><input type="color" id="ck-c-bg" value="${cfg.customColors.bg}"/></div><div class="ck-color-item"><span>Trong viền</span><input type="color" id="ck-c-card" value="${cfg.customColors.card}"/></div><div class="ck-color-item"><span>Viền khung</span><input type="color" id="ck-c-border" value="${cfg.customColors.border}"/></div><div class="ck-color-item"><span>Màu nút & Sao</span><input type="color" id="ck-c-accent" value="${cfg.customColors.accent}"/></div><div class="ck-color-item" style="grid-column:span 2;"><span>Màu chữ</span><input type="color" id="ck-c-text" value="${cfg.customColors.text}"/></div></div></div><div class="ck-section"><div class="ck-row"><label>🫧 Ảnh Icon cho nút tròn</label><div style="display:flex; gap:6px;"><input type="file" id="ck-icon-file" accept="image/*" class="ck-input" style="padding:4px;"/><button id="ck-icon-clear" class="ck-btn-small">Mặc định</button></div></div><div class="ck-row" style="display:flex; flex-direction:column; gap:8px; margin-top:10px;"><label style="margin:0; display:flex; align-items:center; gap:6px;"><input type="checkbox" id="ck-toggle-note-deco" ${cfg.showNoteDeco ? 'checked' : ''}/> Hiện sticker trên góc khung (Hoa, Bánh, Sao, Cá, Gậy, Hạt dẻ)</label><label style="margin:0; display:flex; align-items:center; gap:6px;"><input type="checkbox" id="ck-lock-bubble" ${cfg.lockBubble ? 'checked' : ''}/> 🔒 Khóa cố định vị trí nút tròn</label></div></div></div>
                <div id="subtab-fonts" class="ck-subtab-panel"><div class="ck-section"><div class="ck-palette-head" style="margin-bottom:10px;"><strong>font chữ</strong></div><div class="ck-row"><label>nội dung (body)</label><select id="ck-font-select" class="ck-select"></select></div><div class="ck-row"><label>tiêu đề (heading)</label><select id="ck-heading-font-select" class="ck-select"></select></div><div class="ck-row"><label>code / monospace</label><select id="ck-mono-font-select" class="ck-select"></select></div><div class="ck-row"><label>cỡ chữ</label><div class="ck-size-row"><button type="button" id="ck-font-size-dec" class="ck-btn-small">−</button><input type="range" id="ck-font-size-range" min="11" max="22" step="1" value="${cfg.fontSize || 14}"/><button type="button" id="ck-font-size-inc" class="ck-btn-small">+</button><span id="ck-font-size-val" class="ck-size-badge">${cfg.fontSize || 14}px</span></div></div></div><div class="ck-palette-head"><strong>xem trước</strong></div><div id="ck-font-preview" class="ck-font-preview-box"><div class="ck-prev-heading">Test tiêu đề</div><div class="ck-prev-body">“Alo” <span class="ck-prev-strong">thank you</span> <span class="ck-prev-em">good bye</span><div style="margin-top:6px;">Tiếng Việt đủ dấu: ắ ằ ẳ ẵ ặ ơ ư đ ·</div></div><div class="ck-prev-code">code = "alo";</div></div></div></div>
                <div id="tab-ooc" class="ck-tab-panel"><div class="ck-section"><div style="font-weight:700; font-size:13px; margin-bottom:8px;">🚀 Tối ưu chống lag (Khi nhiều Token)</div><div class="ck-row" style="display:flex; flex-direction:column; gap:8px;"><label style="margin:0; display:flex; align-items:center; gap:6px;"><input type="checkbox" id="ck-ultra-light" ${cfg.ultraLightMode ? 'checked' : ''}/> 🚀 Chế độ Siêu mượt (Ẩn hẳn tin quá cũ)</label><label style="margin:0; display:flex; align-items:center; gap:6px;"><input type="checkbox" id="ck-collapse-old" ${cfg.collapseOldTurns ? 'checked' : ''}/> Tự động thu gọn tin nhắn cũ</label><div style="display:flex; align-items:center; justify-content:space-between; gap:8px;"><span style="font-size:12px; font-weight:700;">Số tin mới giữ mở:</span><select id="ck-keep-count" class="ck-select" style="width:96px; padding:4px 8px;"><option value="2">2 tin</option><option value="3">3 tin</option><option value="4">4 tin</option><option value="5">5 tin</option><option value="6">6 tin</option><option value="7">7 tin</option><option value="8">8 tin</option><option value="9">9 tin</option><option value="10">10 tin</option></select></div><label style="margin:0; display:flex; align-items:center; gap:6px;"><input type="checkbox" id="ck-hide-thinking" ${cfg.hideThinking ? 'checked' : ''}/> Tự động ẩn mọi khối Thinking</label></div><div style="display:flex; gap:6px; margin-top:8px;"><button id="ck-collapse-now" class="ck-btn-small" style="flex:1;">Thu gọn bớt</button><button id="ck-expand-all" class="ck-btn-small" style="flex:1;">Mở tất cả</button></div></div><div class="ck-section"><div style="font-weight:700; font-size:13px; margin-bottom:8px;">⚡ Danh sách Quick OOC</div><div id="ck-ooc-list"></div><hr style="border:none; border-top:1.5px dashed var(--ck-border); margin:10px 0; opacity:0.5;"/><div style="font-weight:700; font-size:12.5px; margin-bottom:6px;">➕ Thêm lệnh mới</div><div class="ck-row"><input type="text" id="ck-new-ooc-label" placeholder="Tên nút ngắn (VD: 🌸 Đổi góc nhìn)" class="ck-input" style="margin-bottom:6px;"/><textarea id="ck-new-ooc-text" rows="2" placeholder="Nội dung lệnh OOC muốn chèn..." class="ck-textarea"></textarea></div><button id="ck-add-ooc-btn" class="ck-btn-small" style="width:100%; padding:8px;">+ Lưu lệnh mới</button></div></div>
                <div id="tab-feedback" class="ck-tab-panel"><div class="ck-section"><div style="font-weight:700; font-size:14px; margin-bottom:4px;">💌 Hòm thư góp ý</div><div style="font-size:11.5px; opacity:0.82; line-height:1.45; margin-bottom:10px;">Mọi góp ý sẽ được lưu lại và gửi cho Lang Suong dưới hình thức ẩn danh.</div><div id="ck-fb-fields"><div style="font-size:12px; opacity:0.8;">Đang chuẩn bị...</div></div><div id="ck-fb-status" style="font-size:12px; font-weight:700; margin:6px 0 8px; min-height:16px;"></div><div id="ck-fb-actions" style="display:none; gap:6px;"><button type="button" id="ck-fb-copy" class="ck-btn-small">chép</button><button type="button" id="ck-fb-clear" class="ck-btn-small" style="margin-left:auto;">xóa</button><button type="button" id="ck-fb-send" class="ck-btn-small" style="background:var(--ck-accent); color:var(--ck-btn-text); padding:6px 14px;">gửi 💌</button></div></div></div>
            </div></div>`;
            document.body.appendChild(modal);

            const fillOpts = (id, list, val) => { const s = document.getElementById(id); s.innerHTML = list.map(([v, l]) => `<option value="${v}">${l}</option>`).join(''); s.value = val; };
            fillOpts('ck-font-select', [["'Lexend', sans-serif",'Lexend (Tròn thoáng, dễ đọc)'],["'Be Vietnam Pro', sans-serif",'Be Vietnam Pro (Hiện đại rõ nét)'],["'Plus Jakarta Sans', sans-serif",'Plus Jakarta Sans (Mềm mại)'],["'Readex Pro', sans-serif",'Readex Pro (Bo tròn nhẹ)'],["'Quicksand', sans-serif",'Quicksand (Gọn gàng)'],["'Nunito', sans-serif",'Nunito (Dịu mắt)'],["'Montserrat', sans-serif",'Montserrat (Cân đối sắc nét)'],["'Comfortaa', sans-serif",'Comfortaa (Bầu bĩnh cute)'],["'Baloo 2', cursive",'Baloo 2 (Tròn mập đáng yêu)'],["'Itim', cursive",'Itim (Viết tay tròn cute)'],["'Mali', cursive",'Mali (Bo tròn nhẹ nhàng)'],["'Pangolin', cursive",'Pangolin (Chữ viết tay vui nhộn)'],["'Sriracha', cursive",'Sriracha (Nét bút lông mềm)'],["'Patrick Hand', cursive",'Patrick Hand (Nét bút chì)'],["'Lora', serif",'Lora (Tiểu thuyết nhẹ nhàng)']], cfg.font);
            fillOpts('ck-heading-font-select', [["'Lexend', sans-serif",'Lexend'],["'Be Vietnam Pro', sans-serif",'Be Vietnam Pro'],["'Vollkorn', serif",'Vollkorn (Cổ điển thanh lịch)'],["'Playfair Display', serif",'Playfair Display (Sang trọng)'],["'Cormorant Garamond', serif",'Cormorant Garamond (Thư viện cổ)'],["'Fraunces', serif",'Fraunces (Mềm mại nghệ thuật)'],["'Merriweather', serif",'Merriweather (Trang sách)'],["'Lora', serif",'Lora (Truyện chữ)'],["'Comfortaa', sans-serif",'Comfortaa (Bầu bĩnh)'],["'Baloo 2', cursive",'Baloo 2 (Bông tròn)'],["'Mali', cursive",'Mali (Đáng yêu)'],["'Itim', cursive",'Itim (Viết tay)'],["'Dancing Script', cursive",'Dancing Script (Lãng mạn)'],["'Pacifico', cursive",'Pacifico (Nét cọ mềm)']], cfg.headingFont || cfg.font);
            fillOpts('ck-mono-font-select', [["'Noto Sans Mono', monospace",'Noto Sans Mono'],["'JetBrains Mono', monospace",'JetBrains Mono'],["'Fira Code', monospace",'Fira Code'],["'IBM Plex Mono', monospace",'IBM Plex Mono'],["'Roboto Mono', monospace",'Roboto Mono'],["'Source Code Pro', monospace",'Source Code Pro'],["'Space Mono', monospace",'Space Mono'],["'Inconsolata', monospace",'Inconsolata'],['monospace','Mặc định hệ thống']], cfg.monoFont || "'Noto Sans Mono', monospace");

            document.getElementById('ck-user-name').value = cfg.userName;
            document.getElementById('ck-ai-name').value = getCurrentCharName();
            document.getElementById('ck-music-label').textContent = cfg.musicName;
            document.getElementById('ck-keep-count').value = String(cfg.keepRecentCount || 6);

            modal.querySelectorAll('.ck-tab-btn').forEach((btn) => { btn.onclick = () => { modal.querySelectorAll('.ck-tab-btn').forEach(b => b.classList.remove('active')); modal.querySelectorAll('.ck-tab-panel').forEach(p => p.classList.remove('active')); btn.classList.add('active'); document.getElementById(btn.dataset.tab).classList.add('active'); syncYtSlotPos(); }; });
            modal.querySelectorAll('.ck-subtab-btn').forEach((btn) => { btn.onclick = () => { modal.querySelectorAll('.ck-subtab-btn').forEach(b => b.classList.remove('active')); modal.querySelectorAll('.ck-subtab-panel').forEach(p => p.classList.remove('active')); btn.classList.add('active'); document.getElementById(btn.dataset.subtab).classList.add('active'); }; });

            function updateActiveThemeCard(activeKey) { const grid = document.getElementById('ck-theme-grid'); if (grid) grid.querySelectorAll('.ck-theme-card').forEach((c) => c.classList.toggle('active', c.dataset.key === activeKey)); }
            function renderThemeCards() {
                const grid = document.getElementById('ck-theme-grid'); if (!grid) return;
                const current = getConfig();
                const entries = [...Object.entries(presets).map(([key, pal]) => ({ key, name: pal.name, tag: pal.isDark ? 'tối' : 'sáng', desc: pal.desc, pal })), { key: 'custom', name: 'Tự chọn màu riêng', tag: 'tùy chỉnh', desc: 'Tự phối 5 màu theo ý', pal: { ...current.customColors, isDark: isDarkHex(current.customColors.card) } }];
                grid.innerHTML = '';
                entries.forEach((item) => {
                    const card = document.createElement('button'); card.type = 'button'; card.dataset.key = item.key;
                    card.className = 'ck-theme-card' + (current.themePreset === item.key ? ' active' : '');
                    const p = item.pal, stripeBg = `repeating-linear-gradient(-45deg, ${p.accent}, ${p.accent} 6px, ${p.border} 6px, ${p.border} 10px)`;
                    card.innerHTML = `<span class="ck-theme-check">✓</span><div class="ck-theme-thumb" style="background:${p.bg};"><div class="ck-theme-stripe" style="background:${stripeBg};"></div><div class="ck-theme-body"><div class="ck-theme-toprow"><span class="ck-theme-pill" style="background:${p.accent};"></span><span class="ck-theme-dot" style="background:${p.border};"></span></div><div class="ck-theme-minicard" style="background:${p.card}; border:1px solid ${p.border};"><span class="ck-theme-line" style="width:72%; background:${p.text}; opacity:0.85;"></span><span class="ck-theme-line" style="width:46%; background:${p.text}; opacity:0.45;"></span></div></div></div><div class="ck-theme-title">${item.name}</div><div class="ck-theme-meta"><span class="ck-theme-tag">${item.tag}</span></div><div class="ck-theme-desc">${item.desc}</div>`;
                    card.onclick = () => { document.getElementById('ck-custom-color-box').style.display = (item.key === 'custom') ? 'block' : 'none'; setConfig({ ...getConfig(), themePreset: item.key }, {}); updateActiveThemeCard(item.key); };
                    grid.appendChild(card);
                });
            }
            renderThemeCards();

            document.getElementById('ck-close-modal').onclick = closeModal;
            modal.onclick = (e) => { if (e.target === modal) closeModal(); };
            document.getElementById('ck-user-name').oninput = (e) => setConfig({ ...getConfig(), userName: e.target.value || 'Tôi' }, { headers: true });
            document.getElementById('ck-ai-name').oninput = (e) => setCurrentCharName(e.target.value);
            document.getElementById('ck-user-avt-btn').onclick = () => document.getElementById('ck-user-avt').click();
            document.getElementById('ck-user-avt-preview').onclick = () => document.getElementById('ck-user-avt').click();
            document.getElementById('ck-ai-avt-btn').onclick = () => document.getElementById('ck-ai-avt').click();
            document.getElementById('ck-ai-avt-preview').onclick = () => document.getElementById('ck-ai-avt').click();
            ['bg', 'card', 'border', 'accent', 'text'].forEach((key) => {
                const inp = document.getElementById(`ck-c-${key}`);
                inp.oninput = (e) => { const cur = getConfig(); cur.themePreset = 'custom'; cur.customColors[key] = e.target.value; setConfig(cur, {}); updateActiveThemeCard('custom'); };
                inp.onchange = () => renderThemeCards();
            });
            document.getElementById('ck-font-select').onchange = (e) => setConfig({ ...getConfig(), font: e.target.value }, {});
            document.getElementById('ck-heading-font-select').onchange = (e) => setConfig({ ...getConfig(), headingFont: e.target.value }, {});
            document.getElementById('ck-mono-font-select').onchange = (e) => setConfig({ ...getConfig(), monoFont: e.target.value }, {});
            const fontSizeRange = document.getElementById('ck-font-size-range'), fontSizeBadge = document.getElementById('ck-font-size-val');
            function updateFontSizeVal(newVal) { const clamped = Math.max(11, Math.min(22, Number(newVal) || 14)); fontSizeRange.value = clamped; fontSizeBadge.textContent = clamped + 'px'; setConfig({ ...getConfig(), fontSize: clamped }, {}); }
            fontSizeRange.oninput = (e) => updateFontSizeVal(e.target.value);
            document.getElementById('ck-font-size-dec').onclick = () => updateFontSizeVal((Number(fontSizeRange.value) || 14) - 1);
            document.getElementById('ck-font-size-inc').onclick = () => updateFontSizeVal((Number(fontSizeRange.value) || 14) + 1);
            document.getElementById('ck-toggle-note-deco').onchange = (e) => setConfig({ ...getConfig(), showNoteDeco: e.target.checked }, {});
            document.getElementById('ck-lock-bubble').onchange = (e) => setConfig({ ...getConfig(), lockBubble: e.target.checked }, {});

            function bindFileInput(inputId, clearId, assetKey, isPerChatChar = false) {
                document.getElementById(inputId).onchange = (e) => {
                    const file = e.target.files[0]; if (!file) return;
                    const reader = new FileReader();
                    reader.onload = async () => {
                        if (isPerChatChar) {
                            const chatId = getCurrentChatId();
                            if (chatId === 'new_chat') { newChatTempChar.aiAvt = reader.result; cachedAssets.aiAvt = reader.result; syncAssetPreviews(); }
                            else { await saveAsset('aiAvt_' + chatId, reader.result); await applyTheme(); }
                        } else { await saveAsset(assetKey, reader.result); await applyTheme(); }
                        refreshAllChatHeaders();
                    };
                    reader.readAsDataURL(file);
                };
                document.getElementById(clearId).onclick = async () => {
                    document.getElementById(inputId).value = '';
                    if (isPerChatChar) {
                        const chatId = getCurrentChatId();
                        if (chatId === 'new_chat') { newChatTempChar.aiAvt = null; cachedAssets.aiAvt = null; syncAssetPreviews(); }
                        else { await saveAsset('aiAvt_' + chatId, null); await applyTheme(); }
                    } else { await saveAsset(assetKey, null); await applyTheme(); }
                    refreshAllChatHeaders();
                };
            }
            bindFileInput('ck-user-avt', 'ck-user-avt-clear', 'userAvt', false);
            bindFileInput('ck-ai-avt', 'ck-ai-avt-clear', 'aiAvt', true);
            bindFileInput('ck-icon-file', 'ck-icon-clear', 'iconImage', false);

            let currentObjectUrl = null, ytPlaying = false;
            const musicBtn = document.getElementById('ck-music-toggle'), musicClearBtn = document.getElementById('ck-music-clear'), ytSlot = document.getElementById('ck-yt-slot'), ytHint = document.getElementById('ck-yt-hint');
            function updateMusicUI(isPlaying) { musicBtn.textContent = isPlaying ? '⏸ Tạm dừng' : '▶ Phát nhạc'; bubble.classList.toggle('playing', isPlaying); badge.style.display = isPlaying ? 'flex' : 'none'; }
            function sendYtCmd(func, args = []) { const iframe = ytHost.querySelector('iframe'); if (iframe && iframe.contentWindow) iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*'); }
            function syncYtSlotPos() {
                const cur = getConfig(), isYt = cur.musicType === 'yt' && !!cur.musicYtId;
                ytSlot.style.display = isYt ? 'block' : 'none'; ytHint.style.display = isYt ? 'block' : 'none';
                if (isYt && modal.classList.contains('open') && document.getElementById('tab-profile').classList.contains('active')) {
                    const r = ytSlot.getBoundingClientRect(), bodyR = document.getElementById('ck-modal-body').getBoundingClientRect();
                    if (r.width > 40 && r.bottom > bodyR.top + 10 && r.top < bodyR.bottom - 10) {
                        ytHost.classList.add('ck-yt-visible'); ytHost.style.left = r.left + 'px'; ytHost.style.top = r.top + 'px'; ytHost.style.width = r.width + 'px'; ytHost.style.height = r.height + 'px'; return;
                    }
                }
                ytHost.classList.remove('ck-yt-visible'); ytHost.style.left = '-30px'; ytHost.style.top = '-30px'; ytHost.style.width = '4px'; ytHost.style.height = '4px';
            }
            document.getElementById('ck-modal-body').addEventListener('scroll', syncYtSlotPos, { passive: true });
            window.addEventListener('resize', syncYtSlotPos, { passive: true });
            function loadYouTubePlayer(videoId) {
                if (!videoId) { ytHost.innerHTML = ''; syncYtSlotPos(); return; }
                ytHost.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?enablejsapi=1&playsinline=1&loop=1&playlist=${videoId}&rel=0&origin=${encodeURIComponent(location.origin)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
                ytHost.querySelector('iframe').onload = () => setTimeout(() => sendYtCmd('setVolume', [Math.round((getConfig().musicVolume ?? 0.7) * 100)]), 300);
                syncYtSlotPos();
            }
            window.addEventListener('message', (ev) => {
                if (!ev.origin || !ev.origin.includes('youtube.com')) return;
                try {
                    const data = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
                    if (data && data.event === 'infoDelivery' && data.info && typeof data.info.playerState === 'number') {
                        ytPlaying = (data.info.playerState === 1);
                        if (data.info.playerState === 1 || data.info.playerState === 2 || data.info.playerState === 0) updateMusicUI(ytPlaying);
                    }
                } catch {}
            });
            function setMediaSourceFromStored(stored) {
                if (currentObjectUrl) { URL.revokeObjectURL(currentObjectUrl); currentObjectUrl = null; }
                if (!stored) { mediaPlayer.removeAttribute('src'); mediaPlayer.load(); return; }
                if (typeof stored === 'string') mediaPlayer.src = stored;
                else if (stored && stored.buf) { currentObjectUrl = URL.createObjectURL(new Blob([stored.buf], { type: stored.type || 'audio/mpeg' })); mediaPlayer.src = currentObjectUrl; }
                mediaPlayer.load();
            }
            (async () => { const cur = getConfig(); if (cur.musicType === 'yt' && cur.musicYtId) loadYouTubePlayer(cur.musicYtId); else { const m = await getAsset('musicData'); if (m) setMediaSourceFromStored(m); } })();
            document.getElementById('ck-volume-range').oninput = (e) => { const vol = parseFloat(e.target.value); mediaPlayer.volume = vol; sendYtCmd('setVolume', [Math.round(vol * 100)]); setConfig({ ...getConfig(), musicVolume: vol }, {}); };
            document.getElementById('ck-music-file').onchange = async (e) => {
                const file = e.target.files[0]; if (!file) return;
                try {
                    const buf = await file.arrayBuffer(), mime = file.type || (file.name.toLowerCase().endsWith('.mov') ? 'video/quicktime' : 'audio/mpeg');
                    await saveAsset('musicData', { buf, type: mime }); ytPlaying = false; loadYouTubePlayer(''); setMediaSourceFromStored({ buf, type: mime });
                    setConfig({ ...getConfig(), musicType: 'local', musicYtId: '', musicName: file.name }, {});
                    document.getElementById('ck-music-label').textContent = file.name; updateMusicUI(false); syncYtSlotPos();
                } catch { alert('Không đọc được tệp này! Hãy thử tệp khác hoặc dán link YouTube / .mp3.'); }
            };
            document.getElementById('ck-music-save-url').onclick = async () => {
                const url = document.getElementById('ck-music-url').value.trim(); if (!url) return;
                const ytId = extractYouTubeId(url);
                if (ytId) {
                    mediaPlayer.pause(); setMediaSourceFromStored(null); await saveAsset('musicData', null); ytPlaying = false;
                    setConfig({ ...getConfig(), musicType: 'yt', musicYtId: ytId, musicName: `YouTube (${ytId})` }, {});
                    document.getElementById('ck-music-label').textContent = `YouTube (${ytId})`; loadYouTubePlayer(ytId); updateMusicUI(false);
                } else {
                    ytPlaying = false; loadYouTubePlayer(''); await saveAsset('musicData', url); setMediaSourceFromStored(url);
                    setConfig({ ...getConfig(), musicType: 'local', musicYtId: '', musicName: 'Link MP3' }, {});
                    document.getElementById('ck-music-label').textContent = 'Link MP3'; updateMusicUI(false); syncYtSlotPos();
                }
            };
            musicBtn.onclick = () => {
                const cur = getConfig();
                if (cur.musicType === 'yt' && cur.musicYtId) {
                    if (!ytPlaying) { sendYtCmd('playVideo'); sendYtCmd('setVolume', [Math.round((cur.musicVolume ?? 0.7) * 100)]); ytPlaying = true; updateMusicUI(true); }
                    else { sendYtCmd('pauseVideo'); ytPlaying = false; updateMusicUI(false); }
                    return;
                }
                if (!mediaPlayer.src) { alert('Hãy chọn tệp nhạc/video hoặc dán link YouTube / .mp3 trước nhé!'); return; }
                if (mediaPlayer.paused) { mediaPlayer.volume = cur.musicVolume ?? 0.7; mediaPlayer.play().then(() => updateMusicUI(true)).catch(() => alert('Trình duyệt không phát được định dạng tệp này! Bạn thử dùng file .mp3/.m4a hoặc dán link YouTube nhé.')); }
                else { mediaPlayer.pause(); updateMusicUI(false); }
            };
            musicClearBtn.onclick = async () => {
                mediaPlayer.pause(); setMediaSourceFromStored(null); ytPlaying = false; loadYouTubePlayer(''); await saveAsset('musicData', null);
                const fi = document.getElementById('ck-music-file'), ui = document.getElementById('ck-music-url'); if (fi) fi.value = ''; if (ui) ui.value = '';
                setConfig({ ...getConfig(), musicType: 'local', musicYtId: '', musicName: 'Chưa chọn nhạc' }, {});
                document.getElementById('ck-music-label').textContent = 'Chưa chọn nhạc'; updateMusicUI(false); syncYtSlotPos();
            };

            document.getElementById('ck-ultra-light').onchange = (e) => { extraVisibleOld = 0; setConfig({ ...getConfig(), ultraLightMode: e.target.checked }, { collapse: true }); };
            document.getElementById('ck-collapse-old').onchange = (e) => setConfig({ ...getConfig(), collapseOldTurns: e.target.checked }, { collapse: true });
            document.getElementById('ck-keep-count').onchange = (e) => {
                const keepVal = Number(e.target.value) || 6; extraVisibleOld = 0;
                document.querySelectorAll('.ck-note-card').forEach(c => delete c.dataset.ckUserExpanded);
                document.getElementById('ck-collapse-old').checked = true;
                setConfig({ ...getConfig(), keepRecentCount: keepVal, collapseOldTurns: true }, { collapse: true });
            };
            document.getElementById('ck-collapse-now').onclick = () => { extraVisibleOld = 0; document.querySelectorAll('.ck-note-card').forEach(c => delete c.dataset.ckUserExpanded); setConfig({ ...getConfig(), collapseOldTurns: true }, { collapse: true }); document.getElementById('ck-collapse-old').checked = true; closeModal(); };
            document.getElementById('ck-expand-all').onclick = () => { setConfig({ ...getConfig(), collapseOldTurns: false, ultraLightMode: false }, { collapse: true }); document.getElementById('ck-collapse-old').checked = false; document.getElementById('ck-ultra-light').checked = false; applyAntiLagCollapse(true); closeModal(); };
            document.getElementById('ck-hide-thinking').onchange = (e) => setConfig({ ...getConfig(), hideThinking: e.target.checked }, { thinking: true });

            function renderOOCList() {
                const listEl = document.getElementById('ck-ooc-list'), list = getConfig().oocList || [];
                listEl.innerHTML = '';
                if (list.length === 0) { listEl.innerHTML = '<div style="font-size:12px; opacity:0.7;">Chưa có lệnh nào.</div>'; return; }
                list.forEach((item, idx) => {
                    const row = document.createElement('div'); row.className = 'ck-ooc-item';
                    const sendBtn = document.createElement('button'); sendBtn.className = 'ck-ooc-send'; sendBtn.textContent = item.label;
                    sendBtn.onclick = () => { if (insertToPrompt(item.text)) closeModal(); };
                    const delBtn = document.createElement('button'); delBtn.className = 'ck-ooc-del'; delBtn.textContent = '✕';
                    delBtn.onclick = () => { const current = getConfig(); current.oocList.splice(idx, 1); setConfig(current, { ooc: true }); renderOOCList(); };
                    row.appendChild(sendBtn); row.appendChild(delBtn); listEl.appendChild(row);
                });
            }
            renderOOCListModalFn = renderOOCList; renderOOCList(); renderQuickOOCBar();

            document.getElementById('ck-add-ooc-btn').onclick = () => {
                const label = document.getElementById('ck-new-ooc-label').value.trim(), text = document.getElementById('ck-new-ooc-text').value.trim();
                if (!label || !text) { alert('Bạn hãy nhập đủ Tên nút và Nội dung lệnh OOC nhé!'); return; }
                const current = getConfig(); current.oocList.push({ label, text }); setConfig(current, { ooc: true });
                document.getElementById('ck-new-ooc-label').value = ''; document.getElementById('ck-new-ooc-text').value = ''; renderOOCList();
            };

            const FB_FORM_ID = '1FAIpQLSeFlzVhPDfTOetouvhM3M1HTnQJ6--P9pRiliZlqj-vq3Qu7A';
            const FB_VIEW_URL = `https://docs.google.com/forms/d/e/${FB_FORM_ID}/viewform`;
            const FB_POST_URL = `https://docs.google.com/forms/d/e/${FB_FORM_ID}/formResponse`;
            const FB_MAX_LEN = 1500, FB_COOLDOWN = 30000, FB_MAX_DAY = 5;
            let fbFields = null, fbFbzx = '', fbLoading = false;
            const fbFieldsBox = document.getElementById('ck-fb-fields');
            const fbStatus = document.getElementById('ck-fb-status');
            const fbActions = document.getElementById('ck-fb-actions');

            function getFbMeta() {
                const c = getConfig();
                return `v4.2 · ${window.innerWidth}x${window.innerHeight} · ${c.themePreset} · ${c.fontSize || 14}px`;
            }
            function checkFbRateLimit() {
                const now = Date.now();
                let sent = [];
                try { sent = JSON.parse(localStorage.getItem('ck_fb_sent') || '[]'); } catch {}
                if (!Array.isArray(sent)) sent = [];
                sent = sent.filter(t => typeof t === 'number' && (now - t) < 86400000);
                if (sent.length && (now - sent[sent.length - 1]) < FB_COOLDOWN) {
                    const wait = Math.ceil((FB_COOLDOWN - (now - sent[sent.length - 1])) / 1000);
                    return { ok: false, why: `Vừa gửi xong — đợi ${wait} giây rồi gửi tiếp nhé.` };
                }
                if (sent.length >= FB_MAX_DAY) {
                    return { ok: false, why: `Hôm nay bạn đã gửi ${FB_MAX_DAY} lần rồi — mai gửi tiếp nhé.` };
                }
                return { ok: true, list: sent };
            }
            function postFeedbackData(params) {
                return new Promise((resolve) => {
                    const fallbackFetch = () => {
                        try {
                            fetch(FB_POST_URL, { method: 'POST', mode: 'no-cors', credentials: 'omit', body: params })
                                .then(() => resolve({ ok: true, how: 'fetch' }), () => resolve({ ok: false, why: 'không kết nối được' }));
                        } catch { resolve({ ok: false, why: 'không kết nối được' }); }
                    };
                    if (typeof GM_xmlhttpRequest !== 'function') { fallbackFetch(); return; }
                    try {
                        GM_xmlhttpRequest({
                            method: 'POST',
                            url: FB_POST_URL,
                            data: params.toString(),
                            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                            timeout: 15000,
                            anonymous: true,
                            onload: (r) => resolve((r.status === 0 || (r.status >= 200 && r.status < 400)) ? { ok: true, how: 'gm' } : { ok: false, why: `biểu mẫu từ chối (mã ${r.status}) — kiểm tra lại Form` }),
                            onerror: () => resolve({ ok: false, why: 'không kết nối được' }),
                            ontimeout: () => resolve({ ok: false, why: 'quá thời gian chờ' })
                        });
                    } catch { fallbackFetch(); }
                });
            }
            function renderFeedbackFields() {
                if (!fbFields || !fbFields.length) {
                    fbFieldsBox.innerHTML = `<div style="font-size:12px; opacity:0.8;">Không tìm thấy câu hỏi nào. <a href="${FB_VIEW_URL}" target="_blank" style="text-decoration:underline; font-weight:700;">Mở Form trực tiếp ↗</a></div>`;
                    fbActions.style.display = 'none';
                    return;
                }
                fbFieldsBox.innerHTML = '';
                fbFields.forEach((f) => {
                    const row = document.createElement('div');
                    row.className = 'ck-row';
                    const lbl = document.createElement('label');
                    lbl.textContent = f.title + (f.required ? ' ' : '');
                    if (f.required) {
                        const star = document.createElement('span');
                        star.style.color = '#e57399';
                        star.textContent = '*';
                        lbl.appendChild(star);
                    }
                    row.appendChild(lbl);
                    if (f.help) {
                        const help = document.createElement('div');
                        help.style.cssText = 'font-size:11px; opacity:0.75; margin:-2px 0 5px;';
                        help.textContent = f.help;
                        row.appendChild(help);
                    }
                    if ((f.type === 2 || f.type === 3 || f.type === 4 || f.type === 5) && f.options.length > 0) {
                        const chips = document.createElement('div');
                        chips.className = 'ck-fb-chips';
                        f._el = chips;
                        f.options.forEach((opt) => {
                            const btn = document.createElement('button');
                            btn.type = 'button';
                            btn.className = 'ck-fb-chip';
                            btn.textContent = opt;
                            const isActive = Array.isArray(f.value) ? f.value.includes(opt) : f.value === opt;
                            if (isActive) btn.classList.add('active');
                            btn.onclick = () => {
                                chips.classList.remove('ck-fb-invalid');
                                fbStatus.textContent = '';
                                if (f.type === 4) {
                                    btn.classList.toggle('active');
                                    f.value = Array.from(chips.querySelectorAll('.ck-fb-chip.active')).map(b => b.textContent);
                                } else {
                                    chips.querySelectorAll('.ck-fb-chip').forEach(b => b.classList.remove('active'));
                                    btn.classList.add('active');
                                    f.value = opt;
                                }
                            };
                            chips.appendChild(btn);
                        });
                        row.appendChild(chips);
                    } else if (f.type === 0) {
                        const inp = document.createElement('input');
                        inp.type = 'text';
                        inp.maxLength = FB_MAX_LEN;
                        inp.className = 'ck-input';
                        inp.placeholder = 'Nhập câu trả lời...';
                        inp.value = String(f.value || '');
                        inp.oninput = () => { f.value = inp.value; inp.classList.remove('ck-fb-invalid'); inp.removeAttribute('aria-invalid'); };
                        f._el = inp;
                        row.appendChild(inp);
                    } else {
                        const ta = document.createElement('textarea');
                        ta.rows = f.required ? 2 : 3;
                        ta.maxLength = FB_MAX_LEN;
                        ta.className = 'ck-textarea';
                        ta.placeholder = f.required ? 'Nhập nội dung góp ý...' : 'ý tưởng, tính năng muốn có... (không bắt buộc)';
                        ta.value = String(f.value || '');
                        ta.oninput = () => { f.value = ta.value; ta.classList.remove('ck-fb-invalid'); ta.removeAttribute('aria-invalid'); };
                        f._el = ta;
                        row.appendChild(ta);
                    }
                    fbFieldsBox.appendChild(row);
                });
                fbActions.style.display = 'flex';
            }

            function loadFeedbackForm() {
                if (fbFields || fbLoading) return;
                const showLoadErr = (msg) => {
                    fbFieldsBox.innerHTML = `<div style="font-size:12px; line-height:1.5;">${msg}<br><div style="display:flex; gap:8px; align-items:center; margin-top:6px;"><button type="button" id="ck-fb-retry" class="ck-btn-small">↻ Thử tải lại</button><a href="${FB_VIEW_URL}" target="_blank" style="text-decoration:underline; font-weight:700;">Mở Form trực tiếp ↗</a></div></div>`;
                    const rBtn = document.getElementById('ck-fb-retry');
                    if (rBtn) rBtn.onclick = () => loadFeedbackForm();
                };
                if (typeof GM_xmlhttpRequest !== 'function') {
                    showLoadErr('Cần bật quyền <code>GM_xmlhttpRequest</code> trong header để tải biểu mẫu.');
                    return;
                }
                fbLoading = true;
                fbFieldsBox.innerHTML = '<div style="font-size:12px; opacity:0.8;">⏳ Đang tải biểu mẫu góp ý...</div>';
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: FB_VIEW_URL,
                    timeout: 15000,
                    anonymous: true,
                    onload: (res) => {
                        fbLoading = false;
                        try {
                            const html = res.responseText || '';
                            const m = html.match(/FB_PUBLIC_LOAD_DATA_\s*=\s*(\[[\s\S]*?\]);\s*<\/script>/);
                            if (!m) throw new Error('no_data');
                            const data = JSON.parse(m[1]);
                            const fbzxM = html.match(/name="fbzx"\s+value="([^"]+)"/i);
                            if (fbzxM) fbFbzx = fbzxM[1];
                            const rawItems = (data && data[1] && Array.isArray(data[1][1])) ? data[1][1] : [];
                            fbFields = [];
                            rawItems.forEach((q) => {
                                if (!q || !q[4] || !q[4][0] || !q[4][0][0]) return;
                                const meta = q[4][0];
                                const opts = Array.isArray(meta[1]) ? meta[1].map(o => o && o[0]).filter(v => typeof v === 'string' && v.length > 0) : [];
                                fbFields.push({
                                    entry: 'entry.' + meta[0],
                                    title: String(q[1] || 'Câu hỏi'),
                                    help: q[2] ? String(q[2]) : '',
                                    type: Number(q[3] || 0),
                                    required: meta[2] === 1,
                                    options: opts,
                                    value: (Number(q[3]) === 4) ? [] : ''
                                });
                            });
                            renderFeedbackFields();
                        } catch {
                            showLoadErr('Chưa tải được biểu mẫu (kiểm tra Form đã bấm Xuất bản và không bắt đăng nhập).');
                        }
                    },
                    onerror: () => { fbLoading = false; showLoadErr('Lỗi mạng khi tải biểu mẫu.'); },
                    ontimeout: () => { fbLoading = false; showLoadErr('Quá thời gian chờ khi tải biểu mẫu.'); }
                });
            }

            const fbTabBtn = modal.querySelector('.ck-tab-btn[data-tab="tab-feedback"]');
            if (fbTabBtn) fbTabBtn.addEventListener('click', loadFeedbackForm);

            document.getElementById('ck-fb-clear').onclick = () => {
                if (!fbFields) return;
                fbFields.forEach(f => { f.value = (f.type === 4) ? [] : ''; });
                fbStatus.textContent = '';
                renderFeedbackFields();
            };

            document.getElementById('ck-fb-copy').onclick = async () => {
                if (!fbFields) return;
                const txt = fbFields.map(f => {
                    const v = Array.isArray(f.value) ? f.value.join(', ') : String(f.value || '').trim();
                    return `${f.title}: ${v || '—'}`;
                }).join('\n') + `\n(${getFbMeta()})`;
                try { await navigator.clipboard.writeText(txt); } catch {
                    const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
                    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
                }
                fbStatus.textContent = '✓ Đã chép nội dung góp ý!';
            };

            document.getElementById('ck-fb-send').onclick = async () => {
                if (!fbFields || !fbFields.length) return;
                for (let i = 0; i < fbFields.length; i++) {
                    const f = fbFields[i];
                    const empty = Array.isArray(f.value) ? f.value.length === 0 : !String(f.value || '').trim();
                    if (f.required && empty) {
                        if (f._el) {
                            f._el.classList.add('ck-fb-invalid');
                            f._el.setAttribute('aria-invalid', 'true');
                            try { f._el.focus({ preventScroll: false }); } catch {}
                        }
                        fbStatus.textContent = `Còn thiếu ô bắt buộc: “${f.title}”.`;
                        return;
                    }
                }
                const lim = checkFbRateLimit();
                if (!lim.ok) { fbStatus.textContent = lim.why; return; }

                const sendBtn = document.getElementById('ck-fb-send');
                sendBtn.disabled = true; sendBtn.textContent = 'đang gửi…'; fbStatus.textContent = '';

                let noteIdx = -1;
                for (let i = fbFields.length - 1; i >= 0; i--) {
                    if (fbFields[i].options.length === 0) { noteIdx = i; break; }
                }
                const params = new URLSearchParams();
                const metaStr = `(${getFbMeta()})`;
                fbFields.forEach((f, idx) => {
                    if (Array.isArray(f.value)) {
                        f.value.forEach(v => params.append(f.entry, v));
                    } else {
                        let val = String(f.value || '').trim();
                        if (idx === noteIdx) val = val ? `${val}\n\n${metaStr}` : metaStr;
                        if (val) params.set(f.entry, val);
                    }
                });
                if (fbFbzx) params.set('fbzx', fbFbzx);

                const res = await postFeedbackData(params);
                sendBtn.disabled = false; sendBtn.textContent = 'gửi 💌';
                if (!res.ok) {
                    fbStatus.textContent = `Chưa gửi được: ${res.why}. Nội dung vẫn còn — thử lại hoặc bấm “chép”.`;
                    return;
                }
                try { localStorage.setItem('ck_fb_sent', JSON.stringify(lim.list.concat(Date.now()))); } catch {}
                fbFields.forEach(f => { f.value = (f.type === 4) ? [] : ''; });
                renderFeedbackFields();
                fbStatus.textContent = 'Đã gửi góp ý — cảm ơn bạn nhiều ♥';
            };
        }

        createUI();
        applyTheme().then(() => decorateChatTurns());
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootApp, { once: true });
    else bootApp();
})();

