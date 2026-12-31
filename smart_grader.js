// ============================================================================
// VSTEP SMART GRADER — Tier 1 (Offline Smart Match) + Tier 2 (Gemini AI Proxy)
// ============================================================================
(function (global) {
    'use strict';

    // URL Web App Google Apps Script proxy gọi Gemini API
    const DEFAULT_AI_PROXY_URL = 'https://script.google.com/macros/s/AKfycbxh_rVRy5cUkKEPXO2v_NJbnH5WW9ossysHgqQBk6KCh7RtNhZhJtIYkHk_hW1xtwN6Kg/exec';
    const CACHE_KEY = 'vstep_ai_grade_cache_v1';
    const MAX_CACHE_ENTRIES = 200;

    const UK_TO_US = {
        favourite: 'favorite', favourites: 'favorites',
        colour: 'color', colours: 'colors', colourful: 'colorful',
        programme: 'program', programmes: 'programs',
        centre: 'center', centres: 'centers',
        practise: 'practice', practised: 'practiced', practising: 'practicing',
        travelling: 'traveling', travelled: 'traveled', traveller: 'traveler', travellers: 'travelers',
        organise: 'organize', organised: 'organized', organising: 'organizing', organisation: 'organization',
        realise: 'realize', realised: 'realized', realising: 'realizing',
        behaviour: 'behavior', behaviours: 'behaviors',
        neighbour: 'neighbor', neighbours: 'neighbors', neighbourhood: 'neighborhood',
        recognise: 'recognize', recognised: 'recognized', recognising: 'recognizing',
        analyse: 'analyze', analysed: 'analyzed', analysing: 'analyzing',
        apologise: 'apologize', apologised: 'apologized',
        flavour: 'flavor', humour: 'humor', labour: 'labor', honour: 'honor',
        metre: 'meter', metres: 'meters', theatre: 'theater',
        grey: 'gray', cancelled: 'canceled', cancelling: 'canceling',
        learnt: 'learned', dreamt: 'dreamed', spelt: 'spelled',
        towards: 'toward', amongst: 'among', whilst: 'while',
        defence: 'defense', licence: 'license', offence: 'offense',
        catalogues: 'catalogs', catalogue: 'catalog', dialogue: 'dialog',
        cheque: 'check', jewellery: 'jewelry', skilful: 'skillful', fulfil: 'fulfill',
        prioritise: 'prioritize', emphasise: 'emphasize', criticise: 'criticize',
        specialise: 'specialize', specialises: 'specializes', specialised: 'specialized',
        utilize: 'use', utilise: 'use',
        cooperate: 'cooperate', 'co-operate': 'cooperate'
    };

    const NUM_WORDS = {
        zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5',
        six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
        eleven: '11', twelve: '12', thirteen: '13', fourteen: '14', fifteen: '15',
        sixteen: '16', seventeen: '17', eighteen: '18', nineteen: '19', twenty: '20'
    };

    const CONTRACTION_RE = /\b(?:can't|won't|shan't|don't|doesn't|didn't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|wouldn't|shouldn't|couldn't|mustn't|needn't|i'm|you're|we're|they're|i've|you've|we've|they've|i'll|you'll|he'll|she'll|it'll|we'll|they'll|let's|there's|that's|what's|where's|who's|he's|she's|it's|i'd|you'd|he'd|she'd|it'd|we'd|they'd)\b/gi;

    // Chỉ dùng để chuẩn hóa đáp án mẫu cũ trên web (nếu có) sang dạng viết đầy đủ,
    // KHÔNG dùng để chấp nhận dạng viết tắt của học viên (vì hướng tới văn viết luận).
    const REF_CONTRACTION_EXPANSIONS = [
        [/\bcan't\b/g, 'can not'],
        [/\bwon't\b/g, 'will not'],
        [/\bshan't\b/g, 'shall not'],
        [/\bdon't\b/g, 'do not'],
        [/\bdoesn't\b/g, 'does not'],
        [/\bdidn't\b/g, 'did not'],
        [/\bisn't\b/g, 'is not'],
        [/\baren't\b/g, 'are not'],
        [/\bwasn't\b/g, 'was not'],
        [/\bweren't\b/g, 'were not'],
        [/\bhaven't\b/g, 'have not'],
        [/\bhasn't\b/g, 'has not'],
        [/\bhadn't\b/g, 'had not'],
        [/\bwouldn't\b/g, 'would not'],
        [/\bshouldn't\b/g, 'should not'],
        [/\bcouldn't\b/g, 'could not'],
        [/\bmustn't\b/g, 'must not'],
        [/\bneedn't\b/g, 'need not'],
        [/\bi'm\b/g, 'i am'],
        [/\byou're\b/g, 'you are'],
        [/\bwe're\b/g, 'we are'],
        [/\bthey're\b/g, 'they are'],
        [/\bi've\b/g, 'i have'],
        [/\byou've\b/g, 'you have'],
        [/\bwe've\b/g, 'we have'],
        [/\bthey've\b/g, 'they have'],
        [/\bi'll\b/g, 'i will'],
        [/\byou'll\b/g, 'you will'],
        [/\bhe'll\b/g, 'he will'],
        [/\bshe'll\b/g, 'she will'],
        [/\bit'll\b/g, 'it will'],
        [/\bwe'll\b/g, 'we will'],
        [/\bthey'll\b/g, 'they will'],
        [/\blet's\b/g, 'let us'],
        [/\bthere's\b/g, 'there is'],
        [/\bthat's\b/g, 'that is'],
        [/\bwhat's\b/g, 'what is'],
        [/\bwhere's\b/g, 'where is'],
        [/\bwho's\b/g, 'who is']
    ];

    function findContractions(text) {
        if (!text) return [];
        const normalized = String(text).replace(/[\u2018\u2019\u02BC`]/g, "'");
        const matches = normalized.match(CONTRACTION_RE) || [];
        return Array.from(new Set(matches));
    }

    const OPTIONAL_THAT_RE = /\b(think|thinks|thought|believe|believes|believed|know|knows|knew|say|says|said|hope|hopes|hoped|feel|feels|felt|find|finds|found|see|sees|saw|agree|agrees|agreed|understand|understands|understood|show|shows|showed|ensure|ensures|ensured|make sure|realize|realizes|realized|suggest|suggests|suggested|remember|remembers|remembered|hear|hears|heard|sure|glad|happy|afraid|sorry)\s+that\b/g;

    function loadCache() {
        try {
            const raw = sessionStorage.getItem(CACHE_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch (_) {
            return {};
        }
    }

    function saveCache(cacheObj) {
        try {
            const keys = Object.keys(cacheObj);
            if (keys.length > MAX_CACHE_ENTRIES) {
                keys.slice(0, keys.length - MAX_CACHE_ENTRIES).forEach(k => delete cacheObj[k]);
            }
            sessionStorage.setItem(CACHE_KEY, JSON.stringify(cacheObj));
        } catch (_) {}
    }

    const memCache = loadCache();

    function getProxyUrl() {
        try {
            const override = localStorage.getItem('vstep_ai_proxy_url');
            if (override && override.trim()) return override.trim();
        } catch (_) {}
        return CONFIG.aiProxyUrl || DEFAULT_AI_PROXY_URL;
    }

    function baseNormalize(text, expandRefContractions) {
        if (!text) return '';
        let s = String(text)
            .replace(/[\u2018\u2019\u02BC`]/g, "'")
            .replace(/[\u201C\u201D]/g, '"')
            .replace(/[\u2013\u2014]/g, '-')
            .toLowerCase()
            .trim();

        // Time formats: 9:00 / 9 o'clock -> 9 oclock
        s = s.replace(/\b(\d{1,2})\s*:\s*00\b/g, '$1 oclock');
        s = s.replace(/\b(\d{1,2})\s+o'?\s*clock\b/g, '$1 oclock');

        // Formal full-form equivalence
        s = s.replace(/\bcannot\b/g, 'can not');

        if (expandRefContractions) {
            for (const [re, rep] of REF_CONTRACTION_EXPANSIONS) {
                s = s.replace(re, rep);
            }
        }

        // Safe phrase equivalents
        s = s.replace(/\bin order to\b/g, 'to');
        s = s.replace(/\bso as to\b/g, 'to');
        s = s.replace(/\blots of\b/g, 'a lot of');
        s = s.replace(/\bhave got\b/g, 'have');
        s = s.replace(/\bhas got\b/g, 'has');
        s = s.replace(OPTIONAL_THAT_RE, '$1');

        // Strip punctuation except apostrophes inside words and hyphens
        s = s.replace(/[.,!?;:"()[\]{}]/g, ' ');
        s = s.replace(/-/g, ' ');
        s = s.replace(/\s+/g, ' ').trim();

        // UK -> US spelling & small number words
        const words = s.split(' ').map(w => {
            if (UK_TO_US[w]) return UK_TO_US[w];
            if (NUM_WORDS[w]) return NUM_WORDS[w];
            return w;
        });
        return words.join(' ');
    }

    function canonicalVariants(text, expandRefContractions) {
        const base = baseNormalize(text, expandRefContractions);
        if (!base) return [];
        const set = new Set([base]);

        if (expandRefContractions) {
            if (/\b(he|she|it)'s\b/g.test(base)) {
                set.add(base.replace(/\b(he|she|it)'s\b/g, '$1 is'));
                set.add(base.replace(/\b(he|she|it)'s\b/g, '$1 has'));
            }
            if (/\b(i|you|he|she|it|we|they)'d\b/g.test(base)) {
                set.add(base.replace(/\b(i|you|he|she|it|we|they)'d\b/g, '$1 would'));
                set.add(base.replace(/\b(i|you|he|she|it|we|they)'d\b/g, '$1 had'));
            }
        }

        // Handle comma-fronted adverbial swap (e.g., "Recently, I am busy" <-> "I am busy recently")
        const raw = String(text || '').trim().replace(/[.?!]+$/, '');
        const commaIdx = raw.indexOf(',');
        if (commaIdx > 0 && commaIdx < raw.length - 1) {
            const first = raw.slice(0, commaIdx).trim();
            const rest = raw.slice(commaIdx + 1).trim();
            if (first.split(/\s+/).length <= 5 && rest.split(/\s+/).length >= 3) {
                set.add(baseNormalize(rest + ' ' + first, expandRefContractions));
            }
        }

        return Array.from(set);
    }

    function matchOffline(userRaw, validAnswers, options) {
        const opts = options || {};
        if (findContractions(userRaw).length > 0) return false;
        const userVariants = canonicalVariants(userRaw, false);
        if (!userVariants.length) return false;
        const answers = Array.isArray(validAnswers) ? validAnswers : (validAnswers ? [validAnswers] : []);
        const userSet = new Set(userVariants);

        for (const ans of answers) {
            const ansVariants = canonicalVariants(ans, true);
            for (const av of ansVariants) {
                if (userSet.has(av)) return true;
                if (opts.isClauseCompletion) {
                    for (const uv of userVariants) {
                        if (uv.endsWith(av) && av.length >= 4) return true;
                    }
                    if (opts.prompt) {
                        const combined = canonicalVariants(opts.prompt + ' ' + ans, true);
                        if (combined.some(cv => userSet.has(cv))) return true;
                    }
                }
            }
        }
        return false;
    }

    function checkForm(rawVal, isContentCorrect, validAnswers) {
        if (!isContentCorrect) {
            return { valid: false, isNear: false, message: '', missingCap: false, missingDot: false };
        }
        const trimmed = String(rawVal || '').trim();
        if (!trimmed) {
            return { valid: false, isNear: false, message: 'empty', missingCap: false, missingDot: false };
        }
        const firstChar = trimmed.charAt(0);
        const isFirstCharLetter = /[a-zA-Z]/.test(firstChar);
        const isCapitalized = isFirstCharLetter ? (firstChar === firstChar.toUpperCase()) : true;

        const answers = Array.isArray(validAnswers) ? validAnswers : [];
        const expectsQuestion = answers.length > 0 && answers.every(a => String(a || '').trim().endsWith('?'));
        const hasEndPunct = expectsQuestion
            ? trimmed.endsWith('?')
            : (trimmed.endsWith('.') || trimmed.endsWith('?') || trimmed.endsWith('!'));

        if (isCapitalized && hasEndPunct) {
            return { valid: true, isNear: false, message: 'perfect', missingCap: false, missingDot: false };
        }
        const punctLabel = expectsQuestion ? 'dấu hỏi chấm (?)' : 'dấu chấm (.)';
        if (!isCapitalized && !hasEndPunct) {
            return {
                valid: false, isNear: true, missingCap: true, missingDot: true,
                message: `⚠️ <b>Gần đúng!</b> Bạn cần viết hoa chữ cái đầu câu và có ${punctLabel} ở cuối câu nhé!`
            };
        }
        if (!isCapitalized) {
            return {
                valid: false, isNear: true, missingCap: true, missingDot: false,
                message: '⚠️ <b>Gần đúng!</b> Bạn cần viết hoa chữ cái đầu câu nhé!'
            };
        }
        return {
            valid: false, isNear: true, missingCap: false, missingDot: true,
            message: `⚠️ <b>Gần đúng!</b> Cuối câu bắt buộc phải có ${punctLabel} nhé!`
        };
    }

    function buildCacheKey(item) {
        const mode = item.requireSentenceForm ? 'S' : (item.isClauseCompletion ? 'C' : 'P');
        const promptKey = baseNormalize(item.prompt || (item.validAnswers && item.validAnswers[0]) || '');
        const userKey = baseNormalize(item.userRaw || '');
        return `${mode}|${promptKey}|${userKey}`;
    }

    function finalizeResult(item, isContentCorrect, source, aiFeedback, aiCorrected) {
        const requireForm = !!item.requireSentenceForm;
        const formCheck = requireForm
            ? checkForm(item.userRaw, isContentCorrect, item.validAnswers)
            : { valid: isContentCorrect, isNear: false, message: isContentCorrect ? 'perfect' : '', missingCap: false, missingDot: false };

        let status = 'wrong';
        if (formCheck.valid) status = 'perfect';
        else if (formCheck.isNear) status = 'near';

        return {
            status,
            isContentCorrect,
            isFullyValid: formCheck.valid,
            source,
            formCheck,
            aiFeedback: aiFeedback || '',
            aiCorrected: aiCorrected || ''
        };
    }

    function isAiEnabled() {
        return !!getProxyUrl();
    }

    async function callAiProxy(payload) {
        const url = getProxyUrl();
        if (!url) return null;

        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), CONFIG.timeoutMs) : null;

        try {
            // Use text/plain to avoid CORS preflight with Google Apps Script Web App
            const resp = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload),
                signal: controller ? controller.signal : undefined
            });
            if (!resp.ok) return null;
            const data = await resp.json();
            if (!data || data.ok === false) return null;
            return data;
        } catch (_) {
            return null;
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    function isWorthCallingAi(userRaw) {
        const trimmed = String(userRaw || '').trim();
        // Skip empty or 1-char nonsense
        return trimmed.length >= 2 && /[a-zA-Z]/.test(trimmed);
    }

    async function gradeOne(item) {
        const userRaw = String(item.userRaw || '');
        const trimmed = userRaw.trim();
        if (!trimmed) {
            return {
                status: 'empty',
                isContentCorrect: false,
                isFullyValid: false,
                source: 'offline',
                formCheck: { valid: false, isNear: false, message: 'empty', missingCap: false, missingDot: false },
                aiFeedback: '',
                aiCorrected: ''
            };
        }

        const contractions = findContractions(userRaw);
        if (contractions.length > 0) {
            return {
                status: 'wrong',
                isContentCorrect: false,
                isFullyValid: false,
                source: 'offline',
                contractionFound: contractions,
                formCheck: { valid: false, isNear: false, message: '', missingCap: false, missingDot: false },
                aiFeedback: '',
                aiCorrected: ''
            };
        }

        // Tier 1: Fast offline smart match
        if (matchOffline(userRaw, item.validAnswers, { isClauseCompletion: item.isClauseCompletion, prompt: item.prompt })) {
            return finalizeResult(item, true, 'offline');
        }

        // Check AI cache
        const cKey = buildCacheKey(item);
        if (Object.prototype.hasOwnProperty.call(memCache, cKey)) {
            const cached = memCache[cKey];
            return finalizeResult(item, !!cached.isCorrect, 'ai', cached.feedback, cached.corrected);
        }

        // Tier 2: Gemini AI proxy
        if (getProxyUrl() && isWorthCallingAi(userRaw)) {
            const mode = item.requireSentenceForm ? 'sentence' : (item.isClauseCompletion ? 'clause' : 'phrase');
            const data = await callAiProxy({
                action: 'grade_writing',
                prompt: item.prompt || '',
                userAnswer: trimmed,
                referenceAnswers: (item.validAnswers || []).slice(0, 5),
                mode,
                topic: item.topicHint || ''
            });
            if (data && typeof data.isCorrect === 'boolean') {
                memCache[cKey] = {
                    isCorrect: data.isCorrect,
                    feedback: data.feedback || '',
                    corrected: data.corrected || ''
                };
                saveCache(memCache);
                return finalizeResult(item, data.isCorrect, 'ai', data.feedback, data.corrected);
            }
        }

        return finalizeResult(item, false, 'fallback');
    }

    async function gradeBatch(items) {
        const results = new Array(items.length);
        const pendingAi = [];

        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const trimmed = String(item.userRaw || '').trim();
            if (!trimmed) {
                results[i] = {
                    status: 'empty',
                    isContentCorrect: false,
                    isFullyValid: false,
                    source: 'offline',
                    formCheck: { valid: false, isNear: false, message: 'empty', missingCap: false, missingDot: false },
                    aiFeedback: '',
                    aiCorrected: ''
                };
                continue;
            }
            const contractions = findContractions(item.userRaw);
            if (contractions.length > 0) {
                results[i] = {
                    status: 'wrong',
                    isContentCorrect: false,
                    isFullyValid: false,
                    source: 'offline',
                    contractionFound: contractions,
                    formCheck: { valid: false, isNear: false, message: '', missingCap: false, missingDot: false },
                    aiFeedback: '',
                    aiCorrected: ''
                };
                continue;
            }
            if (matchOffline(item.userRaw, item.validAnswers, { isClauseCompletion: item.isClauseCompletion, prompt: item.prompt })) {
                results[i] = finalizeResult(item, true, 'offline');
                continue;
            }
            const cKey = buildCacheKey(item);
            if (Object.prototype.hasOwnProperty.call(memCache, cKey)) {
                const cached = memCache[cKey];
                results[i] = finalizeResult(item, !!cached.isCorrect, 'ai', cached.feedback, cached.corrected);
                continue;
            }
            if (getProxyUrl() && isWorthCallingAi(item.userRaw)) {
                pendingAi.push({ index: i, item, cKey });
            } else {
                results[i] = finalizeResult(item, false, 'fallback');
            }
        }

        if (pendingAi.length > 0) {
            const batchPayload = {
                action: 'grade_writing_batch',
                items: pendingAi.map(p => ({
                    id: p.index,
                    prompt: p.item.prompt || '',
                    userAnswer: String(p.item.userRaw || '').trim(),
                    referenceAnswers: (p.item.validAnswers || []).slice(0, 5),
                    mode: p.item.requireSentenceForm ? 'sentence' : (p.item.isClauseCompletion ? 'clause' : 'phrase'),
                    topic: p.item.topicHint || ''
                }))
            };
            const data = await callAiProxy(batchPayload);
            if (data && Array.isArray(data.results)) {
                const byId = {};
                data.results.forEach(r => { if (r && typeof r.id !== 'undefined') byId[r.id] = r; });
                for (const p of pendingAi) {
                    const r = byId[p.index];
                    if (r && typeof r.isCorrect === 'boolean') {
                        memCache[p.cKey] = {
                            isCorrect: r.isCorrect,
                            feedback: r.feedback || '',
                            corrected: r.corrected || ''
                        };
                        results[p.index] = finalizeResult(p.item, r.isCorrect, 'ai', r.feedback, r.corrected);
                    } else {
                        results[p.index] = finalizeResult(p.item, false, 'fallback');
                    }
                }
                saveCache(memCache);
            } else {
                for (const p of pendingAi) {
                    results[p.index] = finalizeResult(p.item, false, 'fallback');
                }
            }
        }

        return results;
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function setCheckingState(expEl) {
        if (!expEl) return;
        expEl.style.display = 'block';
        expEl.style.background = '#eff6ff';
        expEl.style.color = '#1d4ed8';
        expEl.style.border = '1px solid #bfdbfe';
        expEl.innerHTML = '⏳ <b>Đang kiểm tra câu trả lời của bạn bằng AI...</b>';
    }

    function formatAiNote(result) {
        if (result.source !== 'ai') return '';
        const parts = [];
        if (result.isContentCorrect) {
            parts.push('<span style="display:inline-block; background:#dbeafe; color:#1e40af; padding:2px 8px; border-radius:999px; font-size:0.8rem; font-weight:700; margin-left:6px;">✨ AI xác nhận cách diễn đạt khác vẫn đúng</span>');
        }
        if (result.aiFeedback) {
            parts.push(`<div style="margin-top:6px; font-size:0.93rem;">💬 <b>Nhận xét AI:</b> ${escapeHtml(result.aiFeedback)}</div>`);
        }
        if (!result.isContentCorrect && result.aiCorrected) {
            parts.push(`<div style="margin-top:4px; font-size:0.93rem;">✏️ <b>Gợi ý sửa:</b> <i>${escapeHtml(result.aiCorrected)}</i></div>`);
        }
        return parts.join('');
    }

    function renderFeedback(expEl, result, opts) {
        if (!expEl) return;
        const o = opts || {};
        const refs = Array.isArray(o.validAnswers) ? o.validAnswers : [];
        const inputEl = o.inputEl || null;
        const expHtml = o.expHtml ? `<div style="margin-top:8px; font-size:0.95rem;">📝 <b>Giải thích:</b> ${o.expHtml}</div>` : '';

        expEl.style.display = 'block';

        if (result.status === 'empty') {
            expEl.style.background = '#fffbeb';
            expEl.style.color = '#b45309';
            expEl.style.border = '1px solid #fde68a';
            expEl.innerHTML = '⚠️ <b>Bạn chưa nhập câu trả lời!</b> Vui lòng nhập đáp án của bạn.';
            if (inputEl) inputEl.style.borderColor = '#f59e0b';
            return;
        }

        if (result.status === 'perfect') {
            expEl.style.background = '#f0fdf4';
            expEl.style.color = '#166534';
            expEl.style.border = '1px solid #bbf7d0';
            const okTitle = o.okMessage || '✅ <b>Chính xác!</b>';
            const aiNote = formatAiNote(result);
            const extraRefs = o.extraRefsHtml || '';
            const sampleIfAi = (result.source === 'ai' && refs[0] && !extraRefs)
                ? `<div style="margin-top:6px; font-size:0.9rem; color:#15803d;">💡 <b>Đáp án mẫu web:</b> ${escapeHtml(refs[0])}</div>`
                : '';
            expEl.innerHTML = `${okTitle}${aiNote}${sampleIfAi}${extraRefs}${expHtml}`;
            if (inputEl) inputEl.style.borderColor = '#16a34a';
            return;
        }

        if (result.status === 'near') {
            expEl.style.background = '#fffbeb';
            expEl.style.color = '#b45309';
            expEl.style.border = '1px solid #fde68a';
            const aiNote = formatAiNote(result);
            expEl.innerHTML = `${result.formCheck.message}${aiNote}${expHtml}`;
            if (inputEl) inputEl.style.borderColor = '#f59e0b';
            return;
        }

        // wrong
        expEl.style.background = '#fef2f2';
        expEl.style.color = '#991b1b';
        expEl.style.border = '1px solid #fecaca';
        if (result.contractionFound && result.contractionFound.length) {
            const foundList = result.contractionFound.map(escapeHtml).join(', ');
            expEl.innerHTML = `❌ <b>Không dùng dạng viết tắt (<i>${foundList}</i>)!</b> Trong văn viết luận (Academic Writing), bạn cần viết đầy đủ (ví dụ: <i>do not, cannot, will not, is not, I am...</i>) rồi kiểm tra lại nhé.${expHtml}`;
            if (inputEl) inputEl.style.borderColor = '#ef4444';
            return;
        }
        const aiNote = formatAiNote(result);
        const refBlock = o.extraRefsHtml
            ? o.extraRefsHtml
            : (refs.length
                ? `<div style="margin-top:8px;"><b>💡 Gợi ý đáp án tham khảo:</b><br>- ${refs.slice(0, 3).map(escapeHtml).join('<br>- ')}</div>`
                : '');
        expEl.innerHTML = `❌ <b>Chưa chính xác.</b>${aiNote}${refBlock}${expHtml}`;
        if (inputEl) inputEl.style.borderColor = '#ef4444';
    }

    async function gradeAndRenderSingle(cfg) {
        const expEl = cfg.expEl;
        const item = cfg.item;
        const trimmed = String(item.userRaw || '').trim();
        if (!trimmed) {
            const emptyRes = await gradeOne(item);
            renderFeedback(expEl, emptyRes, cfg);
            return emptyRes;
        }
        const willCallAi = findContractions(item.userRaw).length === 0
            && !matchOffline(item.userRaw, item.validAnswers, { isClauseCompletion: item.isClauseCompletion, prompt: item.prompt })
            && !Object.prototype.hasOwnProperty.call(memCache, buildCacheKey(item))
            && isAiEnabled()
            && isWorthCallingAi(item.userRaw);
        if (willCallAi) setCheckingState(expEl);

        const res = await gradeOne(item);
        renderFeedback(expEl, res, cfg);
        return res;
    }

    async function gradeAndSubmitBatch(cfg) {
        const items = cfg.items || [];
        const requireAll = cfg.requireAll !== false;
        if (requireAll) {
            let firstEmptyEl = null;
            const hasEmpty = items.some(it => !String(it.userRaw || '').trim());
            if (hasEmpty) {
                items.forEach((it, i) => {
                    if (!String(it.userRaw || '').trim()) {
                        const expEl = cfg.getExpEl ? cfg.getExpEl(i) : null;
                        const inputEl = cfg.getInputEl ? cfg.getInputEl(i) : null;
                        renderFeedback(expEl, { status: 'empty' }, { inputEl });
                        if (!firstEmptyEl) firstEmptyEl = inputEl || expEl;
                    }
                });
                if (firstEmptyEl && typeof firstEmptyEl.scrollIntoView === 'function') {
                    firstEmptyEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                alert(cfg.incompleteMsg || 'Vui lòng điền hết tất cả các câu trước khi nộp bài!');
                return;
            }
        }

        // Show checking state only on questions that actually need AI
        let anyNeedsAi = false;
        items.forEach((it, i) => {
            const trimmed = String(it.userRaw || '').trim();
            if (!trimmed) return;
            const needsAi = findContractions(it.userRaw).length === 0
                && !matchOffline(it.userRaw, it.validAnswers, { isClauseCompletion: it.isClauseCompletion, prompt: it.prompt })
                && !Object.prototype.hasOwnProperty.call(memCache, buildCacheKey(it))
                && isAiEnabled()
                && isWorthCallingAi(it.userRaw);
            if (needsAi) {
                anyNeedsAi = true;
                const expEl = cfg.getExpEl ? cfg.getExpEl(i) : null;
                setCheckingState(expEl);
            }
        });

        const btn = cfg.btnEl || ((typeof document !== 'undefined' && document.activeElement && document.activeElement.tagName === 'BUTTON')
            ? document.activeElement : null);
        const origBtnHtml = btn ? btn.innerHTML : '';
        if (btn && anyNeedsAi) {
            btn.disabled = true;
            btn.style.opacity = '0.75';
            btn.innerHTML = '⏳ ĐANG CHẤM BÀI...';
        }

        let results;
        try {
            results = await gradeBatch(items);
        } catch (err) {
            alert('⚠️ Có lỗi khi chấm bài. Vui lòng thử bấm Nộp bài lại!');
            throw err;
        } finally {
            if (btn && anyNeedsAi) {
                btn.disabled = false;
                btn.style.opacity = '';
                btn.innerHTML = origBtnHtml;
            }
        }
        let correctCount = 0;
        results.forEach((res, i) => {
            if (res && res.isFullyValid) correctCount++;
            const expEl = cfg.getExpEl ? cfg.getExpEl(i) : null;
            const inputEl = cfg.getInputEl ? cfg.getInputEl(i) : null;
            const opts = cfg.getOpts ? cfg.getOpts(i, items[i]) : {};
            renderFeedback(expEl, res, Object.assign({ validAnswers: items[i].validAnswers, inputEl }, opts));
        });

        if (typeof global.saveProgress === 'function') global.saveProgress(true);
        if (typeof global.showExerciseResult === 'function' && cfg.title) {
            global.showExerciseResult(correctCount, items.length, cfg.title);
        }
        return { correctCount, total: items.length, results };
    }

    const CONFIG = {
        aiProxyUrl: DEFAULT_AI_PROXY_URL,
        timeoutMs: 25000
    };

    const api = {
        CONFIG,
        getProxyUrl,
        findContractions,
        baseNormalize,
        canonicalVariants,
        matchOffline,
        checkForm,
        gradeOne,
        gradeBatch,
        gradeAndRenderSingle,
        gradeAndSubmitBatch,
        setCheckingState,
        renderFeedback,
        formatAiNote,
        isAiEnabled,
        clearCache: function () {
            Object.keys(memCache).forEach(k => delete memCache[k]);
            try { sessionStorage.removeItem(CACHE_KEY); } catch (_) {}
        }
    };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }
    if (global) {
        global.VstepSmartGrader = api;
    }
})(typeof window !== 'undefined' ? window : globalThis);
