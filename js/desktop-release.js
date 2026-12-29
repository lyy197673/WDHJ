// ===== 桌面版宣传页 =====

const DesktopRelease = {
    _repo: 'liuyuying666/yytgjx',
    _cacheKey: 'yy_desktop_release_cache',
    _cacheTTL: 30 * 60 * 1000,

    // 兜底信息：接口不可用时显示这一份，接口正常时会自动被最新发行版覆盖
    _fallback: {
        version: '2.1.6',
        date: '2026-12-29',
        size: '47.8 MB',
        notes: [
            '水印新增方向设置：倾斜（默认）/ 横向 / 纵向，PDF 和图片水印都支持',
            '图片水印加入图片后不再显示上传框，和其它图片工具保持一致'
        ],
        downloadUrl: 'https://gitee.com/liuyuying666/yytgjx/releases/download/v2.1.6/YY%E5%B7%A5%E5%85%B7%E7%AE%B1_2.1.6_%E5%AE%89%E8%A3%85%E7%A8%8B%E5%BA%8F.exe'
    },

    // 核心卖点
    _points: [
        { icon: '🔒', title: '全本地处理', desc: '图片、PDF、视频都在本机算，不上传云端，隐私文件不出电脑' },
        { icon: '🧭', title: '一个界面统一交互', desc: '添加文件 → 调设置 → 看预览 → 开始 → 导出，学一次就够' },
        { icon: '📚', title: '批量处理', desc: '一次拖进几十上百个文件，逐条显示原大小、状态和输出大小' },
        { icon: '🔔', title: '处理完有提示音', desc: '长任务不用一直守着，提示音可开关、可换音色' },
        { icon: '🎨', title: '深浅两套主题', desc: '同一套布局换肤，小屏、矮窗口也能正常排版' },
        { icon: '🔄', title: '内置自动检查更新', desc: '下个版本直接覆盖安装，不用重新下载整个安装包' },
        { icon: '📱', title: '电脑手机互传文件', desc: '局域网直连、扫码即传，还带一个局域网聊天窗口' },
        { icon: '🪶', title: '不预装笨重组件', desc: '视频功能首次使用按需装 FFmpeg，安装包只有 47.8 MB' }
    ],

    // 功能板块
    _groups: [
        {
            icon: '📄', title: '文档工具',
            items: [
                ['PDF 转换', '把 PDF 每一页导出成图片'],
                ['PDF 拆分', '一个 PDF 拆成多个小 PDF'],
                ['PDF 合并', '多个 PDF 合成一个'],
                ['PDF 压缩', '压小体积，方便发送'],
                ['PDF 水印', '文字或图片水印，铺满、居中、拖动定位，大小、颜色、浓淡、密度、方向可调，每页实时预览可翻页'],
                ['文档扫描件', '拍歪的照片自动拉正，输出清晰扫描件']
            ]
        },
        {
            icon: '🖼️', title: '图片工具',
            items: [
                ['图片压缩', '观感基本不变的前提下减小体积'],
                ['格式转换', 'JPG、PNG、WebP、BMP、TIFF 批量互转'],
                ['像素调整', '按宽度、高度、百分比或固定尺寸批量缩放'],
                ['拼图', '多张图片合成宫格图或长图'],
                ['图片水印', '文字或图片水印，铺满、居中、拖动自定义位置，所见即所得预览']
            ]
        },
        {
            icon: '🎬', title: '视频工具',
            items: [
                ['视频轻压缩', '保持清晰度的同时大幅降低体积'],
                ['长度裁剪', '截取指定时间段的片段'],
                ['画面比例裁剪', '按 16:9、9:16、1:1 等比例裁掉画面边缘'],
                ['音频提取', '把视频里的声音单独导出为 MP3、M4A、WAV'],
                ['格式转换', 'MP4、MKV、MOV、AVI、WebM 批量互转']
            ]
        },
        {
            icon: '🧰', title: '系统工具',
            items: [
                ['文件互传', '局域网自动发现设备，电脑↔手机扫码互传；带聊天窗口，可发文字、图片、文件，支持拖拽和粘贴图片'],
                ['批量重命名', '多规则叠加改名，实时预览新名字，改错可一键撤销'],
                ['C盘清理', '安全清理临时文件、缓存与系统更新残留'],
                ['运行依赖', '按需安装 FFmpeg 等外部组件'],
                ['应用设置', '深浅主题切换、提示音开关与音色、手动检查更新']
            ]
        }
    ],

    _soon: [
        ['图片', '去水印修复 · 智能抠图 · 证件照 · 图片裁剪'],
        ['视频', '视频添加水印'],
        ['文档', 'Word 工具 · PPT 工具']
    ],

    _audience: [
        { icon: '💼', title: '天天发文件的办公人', desc: '经常要发 PDF、压图片、剪视频片段，手边没个顺手的工具很耽误事' },
        { icon: '📑', title: '要出正式材料的行政 / 财务 / 老师', desc: '把照片改成扫描件、加水印再外发，几步就能弄好' },
        { icon: '📲', title: '电脑手机来回扔文件的人', desc: '不想登微信、不想传网盘，同一个 WiFi 下扫个码就传过去' }
    ],

    _steps: [
        ['下载安装包', '点上面的「立即下载安装包」，等 exe 文件下载完成'],
        ['双击运行', '如果提示未知发布者，点「更多信息 → 仍要运行」'],
        ['完成安装', '桌面和开始菜单出现 YY工具箱，双击打开就能用']
    ],

    _formatDate(str) {
        const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(str || '');
        if (!m) return str || '';
        return `${m[1]}年${parseInt(m[2], 10)}月${parseInt(m[3], 10)}日`;
    },

    _readCache() {
        try {
            const raw = localStorage.getItem(this._cacheKey);
            if (!raw) return null;
            const cache = JSON.parse(raw);
            if (!cache || !cache.time || Date.now() - cache.time > this._cacheTTL) return null;
            if (!cache.data || !cache.data.version) return null;
            return cache.data;
        } catch (e) { return null; }
    },

    _writeCache(data) {
        try {
            localStorage.setItem(this._cacheKey, JSON.stringify({ time: Date.now(), data }));
        } catch (e) { /* 隐私模式下写不进去，忽略 */ }
    },

    _parseRelease(raw) {
        const version = String(raw.tag_name || '').replace(/^v/i, '') || this._fallback.version;
        const body = String(raw.body || '').replace(/\r/g, '');
        const exe = (raw.assets || []).find(a => /\.exe$/i.test(a.name || ''));

        // 更新说明：按行拆开，去掉安装包那一行
        const notes = body.split('\n')
            .map(line => line.trim())
            .filter(line => line && !/^安装包[:：]/.test(line) && !/\.exe/i.test(line))
            .map(line => line.replace(/^[-*·]\s*/, ''));

        // 文件大小优先从更新说明里取，取不到用兜底值
        const sizeMatch = body.match(/([\d.]+\s*MB)/i);

        return {
            version,
            date: String(raw.created_at || '').slice(0, 10) || this._fallback.date,
            size: sizeMatch ? sizeMatch[1].replace(/\s+/, ' ') : this._fallback.size,
            notes: notes.length ? notes : this._fallback.notes,
            downloadUrl: exe ? exe.browser_download_url : this._fallback.downloadUrl
        };
    },

    async _fetchLatest() {
        const cached = this._readCache();
        if (cached) return cached;

        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        try {
            const res = await fetch(`https://gitee.com/api/v5/repos/${this._repo}/releases/latest`, {
                signal: controller.signal,
                headers: { Accept: 'application/json' }
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const data = await res.json();
            const info = this._parseRelease(data);
            this._writeCache(info);
            return info;
        } catch (e) {
            console.warn('[DesktopRelease] 获取发行版失败，使用本地兜底数据：', e.message);
            return null;
        } finally {
            clearTimeout(timer);
        }
    },

    _heroHtml(info) {
        const chips = [
            `<span class="dp-chip dp-chip-ver">v<span id="dp-chip-ver">${info.version}</span></span>`,
            `<span class="dp-chip">Windows 10 / 11（64 位）</span>`,
            `<span class="dp-chip">安装包 <b id="dp-chip-size">${info.size}</b></span>`,
            `<span class="dp-chip">安装后约 143 MB</span>`,
            `<span class="dp-chip dp-chip-ok">免费使用 · 自动更新</span>`
        ].join('');

        return `
            <section class="dp-hero">
                <span class="dp-eyebrow">🖥️ Windows 桌面客户端</span>
                <h1 class="dp-title">YY工具箱</h1>
                <p class="dp-subtitle">图片、视频、PDF、文件互传，一个窗口搞定</p>
                <p class="dp-desc">不用上传、不用注册。拖进文件，调好参数，右侧就能看到效果，点一下处理完直接导出。</p>
                <div class="dp-chips">${chips}</div>
                <div class="dp-actions">
                    <a class="dp-btn-download" id="dp-download" href="${info.downloadUrl}" target="_blank" rel="noopener noreferrer">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>
                        <span>立即下载安装包</span>
                    </a>
                    <button class="dp-btn-ghost" id="dp-scroll-log">查看更新日志</button>
                </div>
                <p class="dp-tip" id="dp-tip">安装包来自 Gitee 官方发行版 · 安装时如提示「未知发布者」，点「仍要运行」即可</p>
            </section>
        `;
    },

    _pointsHtml() {
        return `
            <section class="dp-section">
                <div class="dp-section-head">
                    <h2 class="dp-section-title">为什么用它</h2>
                    <span class="dp-section-sub">本地跑、批量干、界面只有一套</span>
                </div>
                <div class="dp-points">
                    ${this._points.map(p => `
                        <div class="dp-point">
                            <span class="dp-point-icon">${p.icon}</span>
                            <h3>${p.title}</h3>
                            <p>${p.desc}</p>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    },

    _groupsHtml() {
        return `
            <section class="dp-section">
                <div class="dp-section-head">
                    <h2 class="dp-section-title">已经装好的功能</h2>
                    <span class="dp-section-sub">四大板块，打开就能用</span>
                </div>
                <div class="dp-groups">
                    ${this._groups.map(g => `
                        <div class="dp-group">
                            <h3 class="dp-group-title"><span>${g.icon}</span>${g.title}</h3>
                            <ul class="dp-group-list">
                                ${g.items.map(it => `
                                    <li><strong>${it[0]}</strong><span>${it[1]}</span></li>
                                `).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    },

    _extraHtml() {
        return `
            <section class="dp-section">
                <div class="dp-section-head">
                    <h2 class="dp-section-title">即将上线</h2>
                    <span class="dp-section-sub">敬请期待</span>
                </div>
                <div class="dp-soon">
                    ${this._soon.map(s => `
                        <div class="dp-soon-item"><span class="dp-soon-tag">${s[0]}</span><span>${s[1]}</span></div>
                    `).join('')}
                </div>
            </section>

            <section class="dp-section">
                <div class="dp-section-head">
                    <h2 class="dp-section-title">适合谁用</h2>
                </div>
                <div class="dp-audience">
                    ${this._audience.map(a => `
                        <div class="dp-audience-item">
                            <span class="dp-audience-icon">${a.icon}</span>
                            <h3>${a.title}</h3>
                            <p>${a.desc}</p>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    },

    _logHtml(info) {
        return `
            <section class="dp-section" id="dp-log">
                <div class="dp-section-head">
                    <h2 class="dp-section-title">最新版本更新日志</h2>
                    <span class="dp-section-sub" id="dp-log-status">正在同步 Gitee 发行版…</span>
                </div>
                <div class="dp-log-card">
                    <div class="dp-log-head">
                        <span class="dp-log-tag">最新</span>
                        <span class="dp-log-ver" id="dp-log-ver">v${info.version}</span>
                        <span class="dp-log-date" id="dp-log-date">${this._formatDate(info.date)}</span>
                    </div>
                    <ul class="dp-log-notes" id="dp-log-notes">
                        ${info.notes.map(n => `<li>${n}</li>`).join('')}
                    </ul>
                </div>
            </section>
        `;
    },

    _stepsHtml() {
        return `
            <section class="dp-section">
                <div class="dp-section-head">
                    <h2 class="dp-section-title">怎么安装</h2>
                    <span class="dp-section-sub">三步，装完就能用</span>
                </div>
                <div class="dp-steps">
                    ${this._steps.map((s, i) => `
                        <div class="dp-step">
                            <span class="dp-step-num">${i + 1}</span>
                            <h3>${s[0]}</h3>
                            <p>${s[1]}</p>
                        </div>
                    `).join('')}
                </div>
                <p class="dp-foot-note">装完遇到问题，可以发邮件给站长：<a href="mailto:3070646019@qq.com?subject=YY工具箱-反馈">3070646019@qq.com</a></p>
            </section>
        `;
    },

    _applyLatest(info) {
        const setText = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };

        setText('dp-chip-ver', info.version);
        setText('dp-chip-size', info.size);
        setText('dp-log-ver', 'v' + info.version);
        setText('dp-log-date', this._formatDate(info.date));

        const download = document.getElementById('dp-download');
        if (download && info.downloadUrl) download.href = info.downloadUrl;

        const notes = document.getElementById('dp-log-notes');
        if (notes && info.notes.length) {
            notes.innerHTML = '';
            info.notes.forEach(n => {
                const li = document.createElement('li');
                li.textContent = n;
                notes.appendChild(li);
            });
        }

        setText('dp-log-status', '已同步 Gitee 最新发行版');
    },

    render(container) {
        const info = Object.assign({}, this._fallback);

        container.innerHTML = `
            <div class="desktop-page">
                ${this._heroHtml(info)}
                ${this._pointsHtml()}
                ${this._groupsHtml()}
                ${this._extraHtml()}
                ${this._logHtml(info)}
                ${this._stepsHtml()}
            </div>
        `;

        // 版本号滚动定位到更新日志
        const scrollBtn = document.getElementById('dp-scroll-log');
        if (scrollBtn) {
            scrollBtn.addEventListener('click', () => {
                const log = document.getElementById('dp-log');
                if (log) log.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }

        // 异步拉取最新发行版，拿到后原地更新
        this._fetchLatest().then(latest => {
            if (!latest) {
                const status = document.getElementById('dp-log-status');
                if (status) status.textContent = '网络不稳定，当前显示最近一次版本';
                return;
            }
            this._applyLatest(latest);
        });
    }
};
