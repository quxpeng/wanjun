/* ============================================================
   浪漫网站 V4 - 婉君专属 - 翻页交互模式
   ============================================================ */

// ============================================================
// 0. 全局配置
// ============================================================
const CONFIG = {
    girlfriendName: '婉君',
    anniversary: '2026-05-20' // 喜欢你的日期
    , musicUrl: '' // 替换为音乐路径
};

// ============================================================
// 1. 加载动画
// ============================================================
(function initLoading() {
    const loading = document.getElementById('loading-screen');
    if (!loading) return;
    setTimeout(() => loading.classList.add('hidden'), 1500);
})();

// ============================================================
// 2. 首屏粒子 + 结尾粒子
// ============================================================
(function initParticles() {
    function createParticles(containerId, count = 25) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const emojis = ['🌸', '💕', '✨', '🌷', '💖', '🩷', '🌺', '💗'];
        for (let i = 0; i < count; i++) {
            const p = document.createElement('span');
            p.classList.add('particle');
            p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            p.style.left = Math.random() * 100 + '%';
            p.style.fontSize = (Math.random() * 1.2 + 0.8) + 'rem';
            p.style.animationDuration = (Math.random() * 8 + 8) + 's';
            p.style.animationDelay = (Math.random() * 10) + 's';
            container.appendChild(p);
        }
    }
    createParticles('particles', 25);
    createParticles('ending-particles', 25);
})();

// ============================================================
// 3. 喜欢天数
// ============================================================
(function initLoveDays() {
    const el = document.getElementById('love-days');
    if (!el) return;
    function update() {
        const diff = Math.floor((new Date() - new Date(CONFIG.anniversary)) / (1000 * 60 * 60 * 24));
        el.textContent = diff;
    }
    update();
    setInterval(update, 1000 * 60 * 60);
})();

// ============================================================
// 4. 喜好卡片爱心
// ============================================================
(function initAboutHearts() {
    document.querySelectorAll('.about-heart').forEach(heart => {
        heart.addEventListener('click', (e) => {
            e.stopPropagation();
            const liked = heart.classList.toggle('liked');
            heart.textContent = liked ? '♥ +1 我已收到' : '♡';
        });
    });
})();

// ============================================================
// 5. 灯箱
// ============================================================
function initLightbox(lightboxId, gallerySelector) {
    const lightbox = document.getElementById(lightboxId);
    if (!lightbox) return;
    const lightboxImg = lightbox.querySelector('.lightbox-content');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const gallery = document.getElementById(gallerySelector);
    if (!gallery) return;

    gallery.querySelectorAll('.chat-card').forEach(card => {
        card.addEventListener('click', () => {
            const img = card.querySelector('.chat-img');
            const caption = card.querySelector('.chat-caption p');
            if (img) { lightboxImg.src = img.src; lightboxImg.alt = img.alt; }
            if (caption) { lightboxCaption.textContent = caption.textContent; }
            lightbox.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeLightbox() { lightbox.classList.remove('show'); document.body.style.overflow = ''; }
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox.classList.contains('show')) closeLightbox(); });
}
initLightbox('selfie-lightbox', 'selfies-gallery');
initLightbox('chatrecords-lightbox', 'chat-records-gallery');

// ============================================================
// 6. 情书惊喜
// ============================================================
(function initSurpriseBtn() {
    const btn = document.getElementById('surprise-btn');
    if (!btn) return;
    const surprises = [
        { title: '💖', text: '我爱你，比昨天多一点，比明天少一点。' },
        { title: '🌸', text: '你是我见过最特别的女孩。' },
        { title: '✨', text: '遇见你之后，所有星星都亮了。' },
        { title: '💕', text: '今天也很想你，比昨天多一点。' },
        { title: '🌙', text: '你是我不想跟别人分享的快乐。' }
    ];
    btn.addEventListener('click', () => {
        const s = surprises[Math.floor(Math.random() * surprises.length)];
        if (typeof Swal !== 'undefined') {
            Swal.fire({ title: s.title, text: s.text, confirmButtonText: '我也爱你 ❤️', background: '#fff5f5', color: '#4a3040', confirmButtonColor: '#FFB6C1' });
        } else { alert(s.text); }
        triggerConfetti();
    });
})();

// ============================================================
// 7. 暧昧互动卡片
// ============================================================
(function initInteractions() {
    const actions = {
        whisper: { title: '�', text: '告诉你一个秘密：我每天都在等你的消息。', emoji: '💌' },
        hug: { title: '🤍', text: '如果此刻我在你身边，一定会给你一个温暖的拥抱。', emoji: '🤍' },
        star: { title: '✨', text: '这颗星星代表我的心，只为你闪烁。', emoji: '✨' },
        moon: { title: '🌙', text: '今晚月色真美——这句话的下一句是"风也温柔"。', emoji: '🌙' },
        blush: { title: '🌸', text: '你脸红的样子，是我见过最可爱的风景。', emoji: '🌸' },
        promise: { title: '💍', text: '我承诺：真诚、专一、事事有回应、尊重你的节奏。', emoji: '💍' },
        miss: { title: '🌧️', text: '想你了，不只是偶尔，是每时每刻。', emoji: '🌧️' }
    };

    document.querySelectorAll('.interaction-card').forEach(card => {
        card.addEventListener('click', () => {
            const action = card.dataset.action;
            card.classList.remove('clicked');
            void card.offsetWidth;
            card.classList.add('clicked');

            const data = actions[action];
            triggerConfetti(500);
            setTimeout(() => {
                if (typeof Swal !== 'undefined') {
                    Swal.fire({ title: data.title, text: data.text, confirmButtonText: '收到啦 💕', background: '#fff5f5', color: '#4a3040', confirmButtonColor: '#FFB6C1' });
                }
            }, 200);
        });
    });
})();

// ============================================================
// 8. 博士祝福按钮
// ============================================================
(function initWishBtn() {
    const btn = document.getElementById('wish-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                title: '🎓',
                text: '婉君，博士之路一定精彩。我在未来等你，带着花和拥抱。',
                confirmButtonText: '谢谢你的祝福 🌸',
                background: '#fff5f5', color: '#4a3040', confirmButtonColor: '#FFB6C1'
            });
        }
        triggerConfetti();
    });
})();

// ============================================================
// 9. 愿望清单
// ============================================================
(function initBucketList() {
    const items = document.querySelectorAll('.bucket-item');
    if (!items.length) return;
    const STORAGE_KEY = 'love_bucket_v3';
    let saved = {};
    try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) saved = JSON.parse(raw); } catch (e) {}

    items.forEach((item, i) => {
        const cb = item.querySelector('.bucket-checkbox');
        const key = 'item-' + i;
        if (saved[key]) { item.classList.add('done'); cb.textContent = '✓'; }

        item.addEventListener('click', () => {
            const done = item.classList.toggle('done');
            cb.textContent = done ? '✓' : '';
            saved[key] = done;
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch (e) {}
        });
    });
})();

// ============================================================
// 10. 留言板
// ============================================================
(function initMessages() {
    const input = document.getElementById('message-input');
    const submitBtn = document.getElementById('submit-message-btn');
    const clearBtn = document.getElementById('clear-messages-btn');
    const listEl = document.getElementById('message-list');
    const countEl = document.getElementById('char-count');
    if (!input || !submitBtn || !listEl) return;
    const STORAGE_KEY = 'love_messages_v3';
    const MAX = 10;

    function load() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch (e) { return []; } }
    function save(msgs) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(msgs)); } catch (e) {} }
    function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
    function now() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`; }

    function render() {
        const msgs = load();
        listEl.innerHTML = '';
        if (!msgs.length) { listEl.innerHTML = '<p class="empty-message">还没有留言，快来写下第一句话吧～ 💌</p>'; return; }
        msgs.forEach(m => {
            const div = document.createElement('div');
            div.classList.add('message-list-item');
            div.innerHTML = `<div class="msg-header"><span class="msg-nickname">${esc(m.nickname)}</span><span class="msg-time">${esc(m.time)}</span></div><p class="msg-content">${esc(m.content)}</p>`;
            listEl.appendChild(div);
        });
    }

    input.addEventListener('input', () => { countEl.textContent = input.value.length; });
    submitBtn.addEventListener('click', () => {
        const content = input.value.trim();
        if (!content) return;
        const msgs = load();
        msgs.unshift({ nickname: '宝贝', content, time: now() });
        if (msgs.length > MAX) msgs.length = MAX;
        save(msgs); render();
        input.value = ''; countEl.textContent = '0';
    });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submitBtn.click(); } });
    clearBtn.addEventListener('click', () => {
        if (typeof Swal !== 'undefined') {
            Swal.fire({ title: '确认清空？', text: '所有留言将被删除', icon: 'warning', showCancelButton: true, confirmButtonText: '确认清空', cancelButtonText: '再想想', confirmButtonColor: '#f44336', cancelButtonColor: '#aaa' }).then(r => { if (r.isConfirmed) { localStorage.removeItem(STORAGE_KEY); render(); } });
        } else {
            if (confirm('确认清空所有留言？')) { localStorage.removeItem(STORAGE_KEY); render(); }
        }
    });
    render();
})();

// ============================================================
// 11. 背景音乐
// ============================================================
(function initMusic() {
    const btn = document.getElementById('music-btn');
    const audio = document.getElementById('bg-music');
    const icon = btn ? btn.querySelector('.music-icon') : null;
    if (!btn || !audio) return;
    let playing = false;
    btn.addEventListener('click', () => {
        if (!CONFIG.musicUrl) {
            if (typeof Swal !== 'undefined') Swal.fire({ title: '💡', text: '请设置音乐文件路径！\nscript.js → CONFIG.musicUrl', confirmButtonText: '好的', confirmButtonColor: '#FFB6C1' });
            else alert('请设置音乐路径：script.js → CONFIG.musicUrl');
            return;
        }
        if (playing) { audio.pause(); btn.classList.remove('playing'); icon.textContent = '🎵'; playing = false; }
        else { audio.play().then(() => { btn.classList.add('playing'); icon.textContent = '🎶'; playing = true; }).catch(() => {}); }
    });
})();

// ============================================================
// 12. 实时日期时间
// ============================================================
(function initDateTime() {
    const heroEl = document.getElementById('hero-live-date');
    const endingEl = document.getElementById('live-datetime');
    function update() {
        const d = new Date();
        const wd = ['日','一','二','三','四','五','六'];
        const s = `${d.getFullYear()}年${String(d.getMonth()+1).padStart(2,'0')}月${String(d.getDate()).padStart(2,'0')}日 星期${wd[d.getDay()]} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}:${String(d.getSeconds()).padStart(2,'0')}`;
        if (heroEl) heroEl.textContent = s;
        if (endingEl) endingEl.textContent = s;
    }
    update(); setInterval(update, 1000);
})();

// ============================================================
// 13. 随机情话按钮 (30+ 条)
// ============================================================
(function initLoveWords() {
    const btn = document.getElementById('love-words-btn');
    if (!btn) return;

    const words = [
        '今天的你，也让我心动了一下 💕',
        '看到你笑，我的世界就亮了 ✨',
        '你是我每天最期待的消息 🌸',
        '想和你一起浪费每一个黄昏 🌅',
        '你的名字，是我听过最短的情诗 💌',
        '遇见你之后，所有星星都亮了 🌟',
        '你是我不想跟别人分享的快乐 💖',
        '和你在一起的每一秒，都是甜的 🍬',
        '我备忘录里记满了关于你的事 📝',
        '晚风和你，都是我想要的温柔 🌿',
        '你无意间说的话，我都能记很久 💭',
        '今天也很想你，比昨天多一点 🌙',
        '谢谢你出现在我的世界里 💗',
        '你的声音，是我最喜欢的频率 🎵',
        '想和你一起，慢慢变老 ☀️',
        '每次看你照片，嘴角都会不自觉上扬 😊',
        '你发"哈哈哈"的时候，我也在屏幕这边笑 😄',
        '想把世界上最好的一切都给你 🎁',
        '你是我不想分享给任何人的宝藏 💎',
        '和你聊天，是每天最治愈的时刻 💊',
        '你的一句"晚安"，能让我整晚好梦 🌜',
        '我喜欢你，像风走了八千里不问归期 🍃',
        '你是我手机里最想置顶的对话 📱',
        '每次你主动找我，我都会开心好久 🥰',
        '你的笑容，比今天的晚霞还美 🌇',
        '想成为你疲惫时，第一个想到的人 🤍',
        '如果思念有声音，你一定天天耳鸣 🔊',
        '你今天，有想我吗？🌸',
        '你是我写过最好的故事 📖',
        '想和你一起，从春天走到冬天 🍂',
        '你不用多好，我喜欢就好 💕',
        '全世界我最在意的人，是你 💖',
        '想听你讲你的故事，讲一辈子 🎧'
    ];

    btn.addEventListener('click', () => {
        btn.classList.remove('popping');
        void btn.offsetWidth;
        btn.classList.add('popping');
        const word = words[Math.floor(Math.random() * words.length)];
        if (typeof Swal !== 'undefined') {
            Swal.fire({ title: '💭', text: word, timer: 2500, showConfirmButton: false, toast: true, position: 'top-end', background: '#fff5f5', color: '#4a3040' });
        }
    });
})();

// ============================================================
// 14. 暗色模式
// ============================================================
(function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const icon = btn ? btn.querySelector('.theme-icon') : null;
    if (!btn || !icon) return;
    const STORAGE_KEY = 'love_theme_v3';
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark') { document.body.classList.add('dark-mode'); icon.textContent = '☀️'; }
    btn.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-mode');
        icon.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
    });
})();

// ============================================================
// 14.5. 每页专属特效
// ============================================================
function createPageEffect(pageIndex, pageEl) {
    const container = document.createElement('div');
    container.className = 'page-particles';
    container.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;overflow:hidden;';
    pageEl.insertBefore(container, pageEl.firstChild);

    const effects = {
        // 第2页：时光胶囊 - 星光闪烁
        1: function() {
            for (let i = 0; i < 20; i++) {
                const star = document.createElement('div');
                star.textContent = '✨';
                star.style.cssText = `
                    position:absolute; font-size:${12+Math.random()*16}px;
                    left:${Math.random()*100}%; top:${Math.random()*100}%;
                    opacity:0; animation: twinkle ${2+Math.random()*3}s ease-in-out ${Math.random()*2}s infinite;
                `;
                container.appendChild(star);
            }
        },
        // 第3页：关于你 - 飘落玫瑰花瓣
        2: function() {
            for (let i = 0; i < 12; i++) {
                const petal = document.createElement('div');
                petal.textContent = ['🌸','🌷','🪷','💮'][Math.floor(Math.random()*4)];
                petal.style.cssText = `
                    position:absolute; font-size:${14+Math.random()*18}px;
                    left:${Math.random()*100}%; top:-30px;
                    animation: petalFall ${6+Math.random()*8}s linear ${Math.random()*5}s infinite;
                    opacity:0.6;
                `;
                container.appendChild(petal);
            }
        },
        // 第4页：自拍 - 飘落玫瑰花
        3: function() {
            for (let i = 0; i < 15; i++) {
                const rose = document.createElement('div');
                rose.textContent = ['🌹','🥀','💐','🌺'][Math.floor(Math.random()*4)];
                rose.style.cssText = `
                    position:absolute; font-size:${14+Math.random()*18}px;
                    left:${Math.random()*100}%; top:-30px;
                    animation: petalFall ${7+Math.random()*8}s linear ${Math.random()*5}s infinite;
                    opacity:0.6;
                `;
                container.appendChild(rose);
            }
        },
        // 第5页：聊天记录 - 飘浮气泡
        4: function() {
            for (let i = 0; i < 10; i++) {
                const bubble = document.createElement('div');
                bubble.textContent = ['💬','💌','📱','🫧'][Math.floor(Math.random()*4)];
                bubble.style.cssText = `
                    position:absolute; font-size:${16+Math.random()*16}px;
                    left:${Math.random()*100}%; bottom:-20px;
                    animation: floatUp ${8+Math.random()*6}s ease-out ${Math.random()*4}s infinite;
                    opacity:0.4;
                `;
                container.appendChild(bubble);
            }
        },
        // 第6页：情书 - 飘落的信纸羽毛
        5: function() {
            for (let i = 0; i < 10; i++) {
                const feather = document.createElement('div');
                feather.textContent = '🪶';
                feather.style.cssText = `
                    position:absolute; font-size:${16+Math.random()*12}px;
                    left:${Math.random()*100}%; top:-20px;
                    animation: featherFall ${8+Math.random()*6}s ease-in-out ${Math.random()*4}s infinite;
                    opacity:0.5;
                `;
                container.appendChild(feather);
            }
        },
        // 第7页：暧昧互动 - 爱心粒子
        6: function() {
            for (let i = 0; i < 16; i++) {
                const heart = document.createElement('div');
                heart.textContent = ['💕','💗','💓','🩷'][Math.floor(Math.random()*4)];
                heart.style.cssText = `
                    position:absolute; font-size:${12+Math.random()*16}px;
                    left:${Math.random()*100}%; bottom:-20px;
                    animation: floatUp ${6+Math.random()*5}s ease-out ${Math.random()*3}s infinite;
                    opacity:0.4;
                `;
                container.appendChild(heart);
            }
        },
        // 第8页：博士祝福 - 毕业星星
        7: function() {
            for (let i = 0; i < 12; i++) {
                const star = document.createElement('div');
                star.textContent = ['🎓','🌟','✨','📚'][Math.floor(Math.random()*4)];
                star.style.cssText = `
                    position:absolute; font-size:${14+Math.random()*18}px;
                    left:${Math.random()*100}%; top:${Math.random()*100}%;
                    opacity:0; animation: twinkle ${2+Math.random()*3}s ease-in-out ${Math.random()*2}s infinite;
                `;
                container.appendChild(star);
            }
        },
        // 第9页：愿望清单 - 流星划过
        8: function() {
            for (let i = 0; i < 6; i++) {
                const meteor = document.createElement('div');
                meteor.textContent = '🌠';
                meteor.style.cssText = `
                    position:absolute; font-size:${20+Math.random()*10}px;
                    left:${Math.random()*80}%; top:${Math.random()*40}%;
                    opacity:0; animation: meteorShower ${4+Math.random()*4}s ease-in-out ${i*2}s infinite;
                `;
                container.appendChild(meteor);
            }
        },
        // 第10页：留言板 - 安静月光
        9: function() {
            for (let i = 0; i < 8; i++) {
                const moon = document.createElement('div');
                moon.textContent = ['🌙','⭐','🌛','✨'][Math.floor(Math.random()*4)];
                moon.style.cssText = `
                    position:absolute; font-size:${12+Math.random()*14}px;
                    left:${Math.random()*100}%; top:${Math.random()*100}%;
                    opacity:0; animation: twinkle ${3+Math.random()*3}s ease-in-out ${Math.random()*2}s infinite;
                `;
                container.appendChild(moon);
            }
        }
    };

    if (effects[pageIndex]) effects[pageIndex]();
}

// ============================================================
// 15. 翻页系统
// ============================================================
(function initPages() {
    const pages = document.querySelectorAll('.page');
    const totalPages = pages.length;
    let currentPage = 0;
    let isTransitioning = false;

    const dotsContainer = document.getElementById('page-dots');
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');

    // 生成小圆点
    for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('div');
        dot.classList.add('page-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToPage(i));
        dotsContainer.appendChild(dot);
    }

    function updateDots() {
        dotsContainer.querySelectorAll('.page-dot').forEach((d, i) => {
            d.classList.toggle('active', i === currentPage);
        });
        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = currentPage === totalPages - 1;
    }

    function goToPage(index) {
        if (index < 0 || index >= totalPages || isTransitioning || index === currentPage) return;
        isTransitioning = true;

        const direction = index > currentPage ? 1 : -1;
        const currentEl = pages[currentPage];
        const nextEl = pages[index];

        // 清除上一页的特效粒子
        const oldParticles = document.querySelectorAll('.page-particles');
        oldParticles.forEach(p => p.remove());

        // 当前页退出
        currentEl.classList.remove('active');
        currentEl.classList.add('exit');

        // 下一页进入
        nextEl.style.animationDirection = direction > 0 ? 'normal' : 'reverse';
        nextEl.classList.add('active');

        // 给新的一页加专属特效
        createPageEffect(index, nextEl);

        currentPage = index;
        updateDots();

        // 重置上一页的滚动位置
        currentEl.scrollTop = 0;

        setTimeout(() => {
            currentEl.classList.remove('exit');
            isTransitioning = false;
        }, 400);
    }

    prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
    nextBtn.addEventListener('click', () => goToPage(currentPage + 1));

    // 所有子页：左半页点击向上翻页，右半页点击向下翻页（排除按钮、卡片等交互元素）
    const interactiveSelectors = '#nav-arrows, .theme-toggle, .music-btn, .love-words-btn, .chat-card, .about-card, .about-heart, .interaction-card, .bucket-item, .btn-surprise, .btn-wish, .btn-restart, .btn-submit, .btn-clear, .message-input, .chat-lightbox, .wish-card, .letter-card';
    document.addEventListener('click', (e) => {
        // 如果点击的是弹出框（SweetAlert等）内或弹出框本身，不翻页
        if (e.target.closest('.swal2-container') || e.target.closest('.swal2-popup') || e.target.closest('.swal2-modal') || e.target.closest('.confetti-canvas')) return;
        if (e.target.closest(interactiveSelectors) || lightboxOpen()) return;
        if (currentPage === 0) {
            goToPage(1);
        } else if (currentPage < totalPages - 1) {
            const x = e.clientX;
            const halfWidth = window.innerWidth / 2;
            if (x < halfWidth) {
                // 左半页 - 向上翻页
                goToPage(currentPage - 1);
            } else {
                // 右半页 - 向下翻页
                goToPage(currentPage + 1);
            }
        } else if (currentPage > 0) {
            // 最后一页只支持向上翻页
            goToPage(currentPage - 1);
        }
    });

    function lightboxOpen() {
        return document.querySelector('.chat-lightbox.show');
    }

    // 键盘翻页
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); goToPage(currentPage + 1); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); goToPage(currentPage - 1); }
    });

    // 结尾页"从头再看"按钮
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            goToPage(0);
        });
    }

    updateDots();
})();

// ============================================================
// 撒花函数
// ============================================================
function triggerConfetti(duration = 1500) {
    if (typeof confetti !== 'undefined') {
        const end = Date.now() + duration;
        (function frame() {
            confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#FFB6C1', '#FFA07A', '#FF69B4', '#FFD700'] });
            confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#FFB6C1', '#FFA07A', '#FF69B4', '#FFD700'] });
            if (Date.now() < end) requestAnimationFrame(frame);
        })();
    }
}

// 控制台彩蛋
console.log('%c💖 欢迎来到我们的浪漫网站 %c💖\n%c—— 爱你的 [你的名字]',
    'font-size: 1.4em; color: #FFB6C1;', '', 'font-size: 1em; color: #4a3040;');