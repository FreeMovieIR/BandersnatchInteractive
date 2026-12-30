/* Bandersnatch Interactive Player — Core Engine (FreeMovie Edition) */
(function () {
	'use strict';

	// Safe localStorage wrapper
	const storage = (function () {
		const memory = Object.create(null);
		let native = null;
		try {
			const testKey = '__bs_test__';
			window.localStorage.setItem(testKey, '1');
			window.localStorage.removeItem(testKey);
			native = window.localStorage;
		} catch (_) {
			native = null;
		}
		return {
			getItem(key) {
				return native ? native.getItem(key) : (key in memory ? memory[key] : null);
			},
			setItem(key, val) {
				if (native) native.setItem(key, val);
				else memory[key] = String(val);
			},
			removeItem(key) {
				if (native) native.removeItem(key);
				else delete memory[key];
			},
			clear() {
				if (native) native.clear();
				else Object.keys(memory).forEach((k) => delete memory[k]);
			},
			has(key) {
				return this.getItem(key) !== null;
			}
		};
	})();

	// Translations for UI chrome
	const I18N = {
		en: {
			brandSub: 'Interactive Player by FreeMovie',
			resetBtn: 'Reset progress',
			heroTitle: 'Black Mirror: Bandersnatch',
			heroDesc: 'Play the full 5:12:14 interactive film directly in your browser. Your choices, branch memory, and subtitles stay local on your device.',
			dropTitle: 'Drop your Bandersnatch video file here',
			dropMeta: 'Expected duration: 5:12:14 (MKV / MP4 / WebM)',
			chooseFile: 'Browse local file',
			dlTitle: "Don't have the video file yet?",
			dlDesc: 'Download Black Mirror: Bandersnatch (5:12:14 interactive cut) from FreeMovie, then drop it above.',
			dlBtn: 'Download on FreeMovie',
			dlShort: 'FreeMovie',
			resumeTitle: 'Saved progress found',
			resumeHint: 'Load the video to continue where you left off.',
			prefsTitle: 'Playback preferences',
			choiceLangLabel: 'Choice buttons language',
			subLangLabel: 'Subtitle language',
			guideTitle: 'Quick notes',
			noteBrowser: 'Best supported on Google Chrome, Edge, or Chromium browsers (codec support varies in Firefox).',
			noteSubs: 'Switch subtitles anytime from the built-in player control bar. No right-click workaround needed.',
			noteReleases: 'Tested releases: Black.Mirror.Bandersnatch.2018.720p.WEB-DL.x264.DUAL.mkv, MULTi.1080p.NF.WEB-DL.x264-NSP.mkv, MULTi.720p.NF.WEB-DL.x264-NSP.mkv.',
			keysTitle: 'Keyboard shortcuts',
			keyPlay: 'Play / Pause',
			keyFull: 'Fullscreen',
			keyMute: 'Mute audio',
			keyRestart: 'Restart film',
			keyJump: 'Prev / next choice',
			keySpeed: 'Playback speed',
			keyHelp: 'Shortcuts panel',
			keyPhone: 'Phone keypad scene',
			keyEsc: 'Close panel',
			footerFreeMovie: 'Bandersnatch on FreeMovie',
			creditsLabel: 'Credits:',
			errTitle: 'Unable to play this video file',
			errDesc: "Your browser may not support this file's video or audio codec. Try opening this player in Google Chrome, Edge, or Chromium, or select a different file.",
			changeFileBtn: 'Choose another file',
			historyBtn: 'History',
			historyTitle: 'Branch history',
			historyDesc: 'Jump back to any visited chapter or explore an alternate choice.',
			historyEmpty: 'No chapters visited yet.',
			restartBtn: 'Restart film',
			resetModalTitle: 'Reset watch history?',
			resetModalDesc: 'This clears all saved choices, visited chapters, and branch memory stored in your browser.',
			cancelBtn: 'Cancel',
			confirmResetBtn: 'Reset all',
			invalidFile: 'Please select a valid video file (.mkv, .mp4, or .webm).',
			durationMismatch: (actual) => `Notice: This video is ${actual} long. Bandersnatch interactive timing expects 5:12:14, so choices may not line up.`
		},
		fa: {
			brandSub: 'پخش‌کننده تعاملی توسط فیری مووی',
			resetBtn: 'پاک کردن پیشرفت',
			heroTitle: 'Black Mirror: Bandersnatch',
			heroDesc: 'نسخه کامل تعاملی (۵:۱۲:۱۴) را مستقیماً در مرورگر پخش کنید. انتخاب‌ها، تاریخچه شاخه‌ها و زیرنویس‌ها به‌صورت محلی روی دستگاه شما ذخیره می‌شوند.',
			dropTitle: 'فایل ویدیویی بندرسنچ را اینجا رها کنید',
			dropMeta: 'مدت زمان استاندارد: 5:12:14 (فرمت MKV / MP4 / WebM)',
			chooseFile: 'انتخاب فایل از سیستم',
			dlTitle: 'هنوز فایل فیلم را ندارید؟',
			dlDesc: 'نسخه تعاملی Black Mirror: Bandersnatch (مدت ۵:۱۲:۱۴) را از سایت فیری مووی دانلود کرده و اینجا رها کنید.',
			dlBtn: 'دانلود از فیری مووی',
			dlShort: 'فیری مووی',
			resumeTitle: 'پیشرفت ذخیره‌شده یافت شد',
			resumeHint: 'برای ادامه از همان صحنه، فایل ویدیو را انتخاب کنید.',
			prefsTitle: 'تنظیمات پخش',
			choiceLangLabel: 'زبان دکمه‌های انتخاب',
			subLangLabel: 'زبان زیرنویس',
			guideTitle: 'نکات مهم',
			noteBrowser: 'بهترین پشتیبانی در مرورگرهای Google Chrome، Edge و Chromium است (در Firefox ممکن است کدک صوتی/تصویری پخش نشود).',
			noteSubs: 'تغییر زیرنویس در هر لحظه از نوار کنترل پایین پلیر ممکن است. دیگر نیازی به کلیک راست نیست.',
			noteReleases: 'نسخه‌های تست‌شده: Black.Mirror.Bandersnatch.2018.720p.WEB-DL.x264.DUAL.mkv، MULTi.1080p.NF.WEB-DL.x264-NSP.mkv، MULTi.720p.NF.WEB-DL.x264-NSP.mkv.',
			keysTitle: 'میانبرهای صفحه‌کلید',
			keyPlay: 'پخش / توقف',
			keyFull: 'تمام‌صفحه',
			keyMute: 'قطع / وصل صدا',
			keyRestart: 'شروع مجدد فیلم',
			keyJump: 'انتخاب قبلی / بعدی',
			keySpeed: 'تغییر سرعت پخش',
			keyHelp: 'پنل میانبرها',
			keyPhone: 'وارد کردن کد در صحنه تلفن',
			keyEsc: 'بستن پنل',
			footerFreeMovie: 'بندرسنچ در فیری مووی',
			creditsLabel: 'منابع:',
			errTitle: 'پخش این فایل ویدیویی ممکن نیست',
			errDesc: 'مرورگر شما ممکن است از کدک صوتی یا تصویری این فایل پشتیبانی نکند. با Google Chrome یا Edge امتحان کنید یا فایل دیگری انتخاب کنید.',
			changeFileBtn: 'انتخاب فایل دیگر',
			historyBtn: 'تاریخچه',
			historyTitle: 'تاریخچه شاخه‌ها',
			historyDesc: 'به هر صحنه‌ای که قبلاً دیده‌اید برگردید و مسیر دیگری را امتحان کنید.',
			historyEmpty: 'هنوز هیچ فصلی ثبت نشده است.',
			restartBtn: 'شروع مجدد فیلم',
			resetModalTitle: 'تاریخچه تماشا پاک شود؟',
			resetModalDesc: 'تمام انتخاب‌ها، فصل‌های دیده‌شده و حافظه شاخه‌های ذخیره‌شده در مرورگر پاک می‌شوند.',
			cancelBtn: 'انصراف',
			confirmResetBtn: 'پاک کردن همه',
			invalidFile: 'لطفاً یک فایل ویدیویی معتبر (.mkv، .mp4 یا .webm) انتخاب کنید.',
			durationMismatch: (actual) => `توجه: مدت این فایل ${actual} است. زمان‌بندی تعاملی بندرسنچ برای 5:12:14 تنظیم شده و ممکن است انتخاب‌ها هماهنگ نباشند.`
		}
	};

	const EXPECTED_DURATION_SEC = 5 * 3600 + 12 * 60 + 14; // 18734s
	const DURATION_TOLERANCE_SEC = 180; // 3 minutes tolerance across releases

	// Interactive movie data
	const segmentMap = window.SegmentMap;
	const bv = window.bandersnatch.videos['80988062'].interactiveVideoMoments.value;
	const choicePoints = bv.choicePointNavigatorMetadata.choicePointsMetadata.choicePoints;
	const baseMoments = JSON.parse(JSON.stringify(bv.momentsBySegment));
	let momentsBySegment = JSON.parse(JSON.stringify(baseMoments));
	const segmentGroups = bv.segmentGroups;

	const CHOICE_DICTS = {
		fa: () => window.fa || null,
		en: () => window.en || null,
		fr: () => window.fr || null,
		ru: () => window.ru || null
	};

	// Initialize persistent state once
	function initPersistentState() {
		if (!storage.has('initialized')) {
			for (const k in bv.stateHistory) {
				if (Object.prototype.hasOwnProperty.call(bv.stateHistory, k)) {
					storage.setItem('persistentState_' + k, JSON.stringify(bv.stateHistory[k]));
				}
			}
			storage.setItem('initialized', 't');
		}
	}
	initPersistentState();

	// Apply choice translations cleanly from base snapshot
	function applyChoiceLanguage(lang) {
		const dictFn = CHOICE_DICTS[lang];
		const dict = dictFn ? dictFn() : null;
		const fresh = JSON.parse(JSON.stringify(baseMoments));
		if (dict) {
			for (const segKey of Object.keys(dict)) {
				if (!fresh[segKey]) continue;
				for (const moment of fresh[segKey]) {
					if (!Array.isArray(moment.choices)) continue;
					for (const ch of moment.choices) {
						if (ch && ch.id && Object.prototype.hasOwnProperty.call(dict[segKey], ch.id)) {
							ch.text = dict[segKey][ch.id];
						}
					}
				}
			}
		}
		momentsBySegment = fresh;
		storage.setItem('choiceLang', lang);

		// Sync both dropdowns
		const l1 = document.getElementById('choice-translation');
		const l2 = document.getElementById('player-choice-lang');
		if (l1 && l1.value !== lang) l1.value = lang;
		if (l2 && l2.value !== lang) l2.value = lang;

		// Re-render current choices if visible
		if (currentChoiceMoment) {
			const updated = findUpdatedMoment(currentChoiceMoment);
			if (updated) addChoices(updated);
		}
	}

	function findUpdatedMoment(oldMoment) {
		if (!currentSegment || !momentsBySegment[currentSegment]) return oldMoment;
		return momentsBySegment[currentSegment].find(
			(m) => m.startMs === oldMoment.startMs && m.endMs === oldMoment.endMs
		) || oldMoment;
	}

	// Safe recursive precondition evaluator (no eval!)
	function evalPrecondition(cond) {
		if (cond === undefined || cond === null) return true;
		if (cond === true || cond === false) return cond;
		if (typeof cond === 'string') return cond;
		if (!Array.isArray(cond) || cond.length === 0) return true;

		const op = cond[0];
		switch (op) {
			case 'persistentState': {
				const raw = storage.getItem('persistentState_' + cond[1]);
				if (raw === null) return undefined;
				try {
					return JSON.parse(raw);
				} catch (_) {
					return raw;
				}
			}
			case 'not':
				return !evalPrecondition(cond[1]);
			case 'and':
				return cond.slice(1).every((sub) => Boolean(evalPrecondition(sub)));
			case 'or':
				return cond.slice(1).some((sub) => Boolean(evalPrecondition(sub)));
			case 'eql':
				return cond.length === 3 ? evalPrecondition(cond[1]) == evalPrecondition(cond[2]) : false; // eslint-disable-line eqeqeq
			default:
				return true;
		}
	}

	function checkPrecondition(preconditionId) {
		return Boolean(evalPrecondition(bv.preconditions[preconditionId]));
	}

	function resolveSegmentGroup(sg) {
		const results = [];
		const list = segmentGroups[sg];
		if (!Array.isArray(list)) return null;
		for (const v of list) {
			if (v.precondition && !checkPrecondition(v.precondition)) continue;
			if (v.segmentGroup) {
				const resolved = resolveSegmentGroup(v.segmentGroup);
				if (resolved) results.push(resolved);
			} else if (v.segment) {
				results.push(v.segment);
			} else {
				if (!checkPrecondition(v)) continue;
				results.push(v);
			}
		}
		return results[0] || null;
	}

	// Time helpers
	function formatDuration(totalSec) {
		const s = Math.max(0, Math.floor(totalSec || 0));
		const hrs = Math.floor(s / 3600);
		const mins = Math.floor((s % 3600) / 60);
		const secs = s % 60;
		const pad = (n) => String(n).padStart(2, '0');
		return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
	}

	function getVideo() {
		return document.getElementById('video');
	}

	function getCurrentMs() {
		const v = getVideo();
		return Math.round((v ? v.currentTime : 0) * 1000.0);
	}

	function getSegmentId(ms) {
		for (const [k, v] of Object.entries(segmentMap.segments)) {
			if (ms >= v.startTimeMs && (!v.endTimeMs || ms < v.endTimeMs)) {
				return k;
			}
		}
		return null;
	}

	function getSegmentMs(segmentId) {
		const seg = segmentMap.segments[segmentId];
		return seg ? seg.startTimeMs : 0;
	}

	function getMoments(segmentId, ms) {
		const result = {};
		const list = momentsBySegment[segmentId] || [];
		for (let i = 0; i < list.length; i++) {
			const m = list[i];
			const momentId = segmentId + '/' + i;
			if (ms >= m.startMs && ms < m.endMs && Boolean(evalPrecondition(m.precondition))) {
				result[momentId] = m;
			}
		}
		return result;
	}

	// History tracking
	function loadHistory() {
		try {
			const raw = storage.getItem('visitHistory');
			const parsed = raw ? JSON.parse(raw) : [];
			return Array.isArray(parsed) ? parsed : [];
		} catch (_) {
			return [];
		}
	}

	function recordHistory(segmentId) {
		if (!segmentId) return;
		const history = loadHistory();
		if (history[history.length - 1] === segmentId) return;
		history.push(segmentId);
		const trimmed = history.slice(-60);
		storage.setItem('visitHistory', JSON.stringify(trimmed));
	}

	function renderHistoryDrawer() {
		const container = document.getElementById('history-list');
		if (!container) return;
		container.innerHTML = '';
		const history = loadHistory();
		if (history.length === 0) {
			const empty = document.createElement('p');
			empty.className = 'history-empty';
			empty.textContent = t('historyEmpty');
			container.appendChild(empty);
			return;
		}
		history.slice().reverse().forEach((segId) => {
			const btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'history-item' + (segId === currentSegment ? ' is-current' : '');
			const label = document.createElement('span');
			label.textContent = segId;
			label.className = 'mono';
			const time = document.createElement('span');
			time.className = 'mono';
			time.style.fontSize = '0.78rem';
			time.style.color = '#a1a1aa';
			time.textContent = formatDuration(getSegmentMs(segId) / 1000);
			btn.appendChild(label);
			btn.appendChild(time);
			btn.addEventListener('click', () => {
				segmentTransition = true;
				playSegment(segId);
				toggleHistoryDrawer(false);
			});
			container.appendChild(btn);
		});
	}

	// DOM Helpers
	function clearList(id) {
		const ul = document.getElementById(id);
		if (!ul) return null;
		while (ul.firstChild) ul.removeChild(ul.firstChild);
		return ul;
	}

	let selectedDigits = [];
	let currentChoiceMoment = null;
	let nextChoice = -1;
	let timerId = 0;
	let lastMs = 0;
	let currentSegment = null;
	let lastSegment = null;
	let prevSegment = null;
	let segmentTransition = false;
	let lastMoments = {};
	let lastHash = '';
	let currentUiLang = 'en';
	let idleTimer = 0;
	let currentObjectUrl = null;

	function t(key) {
		const pack = I18N[currentUiLang] || I18N.en;
		return pack[key] !== undefined ? pack[key] : I18N.en[key];
	}

	function applyUiLanguage(lang) {
		currentUiLang = lang === 'fa' ? 'fa' : 'en';
		document.documentElement.lang = currentUiLang;
		document.documentElement.dir = currentUiLang === 'fa' ? 'rtl' : 'ltr';
		storage.setItem('uiLang', currentUiLang);

		document.querySelectorAll('[data-i18n]').forEach((el) => {
			const key = el.getAttribute('data-i18n');
			const val = t(key);
			if (typeof val === 'string') {
				if (key === 'noteReleases') {
					el.innerHTML = currentUiLang === 'fa'
						? 'نسخه‌های تست‌شده: <code class="mono">Black.Mirror.Bandersnatch.2018.720p.WEB-DL.x264.DUAL.mkv</code>، <code class="mono">MULTi.1080p.NF.WEB-DL.x264-NSP.mkv</code>، <code class="mono">MULTi.720p.NF.WEB-DL.x264-NSP.mkv</code>.'
						: 'Tested releases: <code class="mono">Black.Mirror.Bandersnatch.2018.720p.WEB-DL.x264.DUAL.mkv</code>, <code class="mono">MULTi.1080p.NF.WEB-DL.x264-NSP.mkv</code>, <code class="mono">MULTi.720p.NF.WEB-DL.x264-NSP.mkv</code>.';
				} else {
					el.textContent = val;
				}
			}
		});

		const faBtn = document.getElementById('ui-lang-fa');
		const enBtn = document.getElementById('ui-lang-en');
		if (faBtn && enBtn) {
			faBtn.classList.toggle('is-active', currentUiLang === 'fa');
			faBtn.setAttribute('aria-pressed', String(currentUiLang === 'fa'));
			enBtn.classList.toggle('is-active', currentUiLang === 'en');
			enBtn.setAttribute('aria-pressed', String(currentUiLang === 'en'));
		}

		updateResumeBanner();
	}

	function updateResumeBanner() {
		const card = document.getElementById('resume-card');
		const detail = document.getElementById('resume-detail');
		if (!card || !detail) return;
		const place = storage.getItem('place');
		if (place && place.length > 1) {
			const clean = place.slice(1).split('/')[0];
			detail.textContent = clean;
			card.hidden = false;
		} else {
			card.hidden = true;
		}
	}

	// Phone Keypad Scene
	function updateInputPlaceholders() {
		const fields = document.querySelectorAll('.inputField');
		fields.forEach((f, idx) => {
			f.textContent = selectedDigits[idx] !== undefined ? String(selectedDigits[idx]) : '-';
		});
	}

	function selectDigit(digit) {
		if (!currentChoiceMoment || currentChoiceMoment.type !== 'scene:cs_bs_phone') return;
		if (selectedDigits.length >= 5) return;
		selectedDigits.push(digit);
		updateInputPlaceholders();
		if (selectedDigits.length === 5) {
			const code = selectedDigits.join('');
			setTimeout(() => {
				choice(code === '20541' ? 0 : 1);
			}, 180);
		}
	}

	function removeLastDigit() {
		if (!currentChoiceMoment || currentChoiceMoment.type !== 'scene:cs_bs_phone') return;
		if (selectedDigits.length === 0) return;
		selectedDigits.pop();
		updateInputPlaceholders();
	}

	function addChoices(moment) {
		currentChoiceMoment = moment;
		nextChoice = -1;
		const ul = clearList('choices');
		const bar = document.getElementById('choice-bar');
		const captionEl = document.getElementById('choiceCaption');
		if (captionEl) captionEl.textContent = '';

		if (!moment || !ul || !bar) {
			if (bar) bar.hidden = true;
			return;
		}

		bar.hidden = false;
		nextChoice = typeof moment.defaultChoiceIndex === 'number' ? moment.defaultChoiceIndex : -1;

		if (moment.type === 'scene:cs_bs_phone') {
			selectedDigits = [];
			const containerCode = document.createElement('div');
			containerCode.className = 'containerCode';

			const inputContainer = document.createElement('div');
			inputContainer.className = 'input-container';
			for (let i = 0; i < 5; i++) {
				const slot = document.createElement('span');
				slot.className = 'inputField';
				slot.textContent = '-';
				inputContainer.appendChild(slot);
			}

			const buttonContainer = document.createElement('div');
			buttonContainer.className = 'buttonsCode';
			for (let d = 0; d < 10; d++) {
				const btn = document.createElement('button');
				btn.type = 'button';
				btn.className = 'buttonCodeNumber';
				btn.textContent = String(d);
				btn.setAttribute('aria-label', 'Digit ' + d);
				btn.addEventListener('click', () => selectDigit(d));
				buttonContainer.appendChild(btn);
			}
			const backBtn = document.createElement('button');
			backBtn.type = 'button';
			backBtn.className = 'buttonCodeNumber';
			backBtn.textContent = '⌫';
			backBtn.setAttribute('aria-label', 'Backspace');
			backBtn.addEventListener('click', removeLastDigit);
			buttonContainer.appendChild(backBtn);

			containerCode.appendChild(inputContainer);
			containerCode.appendChild(buttonContainer);
			ul.appendChild(containerCode);
		} else if (Array.isArray(moment.choices)) {
			moment.choices.forEach((ch, index) => {
				const li = document.createElement('li');
				const a = document.createElement('a');
				a.href = '#choice-' + index;
				if (moment.defaultChoiceIndex === index) {
					a.classList.add('is-default');
				}
				if (ch && ch.image && ch.image.styles && ch.image.styles.backgroundImage) {
					a.style.backgroundImage = ch.image.styles.backgroundImage;
					a.classList.add('has-image');
					a.setAttribute('aria-label', ch.text || ('Choice ' + (index + 1)));
				} else {
					a.textContent = ch.text || '';
				}
				a.addEventListener('click', (e) => {
					e.preventDefault();
					choice(index);
				});
				li.appendChild(a);
				ul.appendChild(li);
			});
		}

		if (moment.id && choicePoints[moment.id] && choicePoints[moment.id].description && captionEl) {
			captionEl.textContent = choicePoints[moment.id].description;
		}
		wakeControls();
	}

	function applyImpression(impressionData) {
		if (impressionData && impressionData.type === 'userState' && impressionData.data && impressionData.data.persistent) {
			for (const [variable, value] of Object.entries(impressionData.data.persistent)) {
				storage.setItem('persistentState_' + variable, JSON.stringify(value));
			}
		}
	}

	function momentStart(m, seeked) {
		if (m.choices) addChoices(m);
		if (!seeked) applyImpression(m.impressionData);
	}

	function momentUpdate(m, ms) {
		if (m.choices) {
			const progress = document.getElementById('progress');
			if (progress) {
				const span = Math.max(1, m.endMs - m.startMs);
				const p = Math.max(0, Math.min(100, 100 - ((ms - m.startMs) * 100.0 / span)));
				progress.style.width = p + '%';
			}
		}
	}

	function momentEnd(m) {
		if (m.choices) {
			addChoices(null);
			const progress = document.getElementById('progress');
			if (progress) progress.style.width = '0%';
		}
	}

	function updateSegmentUI(ms) {
		const badge = document.getElementById('segment-badge');
		if (badge && currentSegment) badge.textContent = currentSegment;

		const seg = segmentMap.segments[currentSegment];
		const curEl = document.getElementById('time-current');
		const durEl = document.getElementById('time-duration');
		const fill = document.getElementById('segment-seek-fill');
		const seekEl = document.getElementById('segment-seek');

		if (seg && seg.endTimeMs && seg.endTimeMs > seg.startTimeMs) {
			const rel = Math.max(0, ms - seg.startTimeMs);
			const total = seg.endTimeMs - seg.startTimeMs;
			const pct = Math.max(0, Math.min(100, (rel / total) * 100));
			if (curEl) curEl.textContent = formatDuration(rel / 1000);
			if (durEl) durEl.textContent = formatDuration(total / 1000);
			if (fill) fill.style.width = pct.toFixed(1) + '%';
			if (seekEl) seekEl.setAttribute('aria-valuenow', String(Math.round(pct)));
		} else {
			if (curEl) curEl.textContent = formatDuration(ms / 1000);
			if (durEl) durEl.textContent = formatDuration(getVideo().duration || 0);
		}
	}

	function ontimeupdate() {
		const ms = getCurrentMs();
		currentSegment = getSegmentId(ms);
		const segment = segmentMap.segments[currentSegment];

		if (timerId) {
			clearTimeout(timerId);
			timerId = 0;
		}

		const timeElapsed = ms - lastMs;
		const seeked = timeElapsed < 0 || timeElapsed >= 2000;
		lastMs = ms;

		let placeChanged = false;

		if (lastSegment !== currentSegment) {
			prevSegment = lastSegment;
			lastSegment = currentSegment;
			if (!seeked && prevSegment) {
				if (playNextSegment(prevSegment)) {
					return;
				}
			}
			recordHistory(currentSegment);
			placeChanged = true;
		}

		const naturalTransition = !seeked || segmentTransition;
		segmentTransition = false;

		const currentMoments = getMoments(currentSegment, ms);
		for (const k in lastMoments) {
			if (!(k in currentMoments)) {
				momentEnd(lastMoments[k]);
				placeChanged = true;
			}
		}
		for (const k in lastMoments) {
			if (k in currentMoments) {
				momentUpdate(lastMoments[k], ms);
			}
		}
		for (const k in currentMoments) {
			if (!(k in lastMoments)) {
				momentStart(currentMoments[k], !naturalTransition);
				placeChanged = true;
			}
		}
		lastMoments = currentMoments;

		updateSegmentUI(ms);

		if (placeChanged && currentSegment) {
			let title = 'Bandersnatch · ' + currentSegment;
			for (const k in currentMoments) {
				const m = currentMoments[k];
				if (m.type && m.type.startsWith('scene:') && m.id && choicePoints[m.id] && choicePoints[m.id].description) {
					title += ' · ' + choicePoints[m.id].description;
				}
			}
			document.title = title;

			let hash = currentSegment;
			let bestMomentStart = segment ? segment.startTimeMs : 0;
			for (const k in currentMoments) {
				const m = currentMoments[k];
				if (m.startMs > bestMomentStart) {
					hash = k;
					bestMomentStart = m.startMs;
				}
			}
			hash = '#' + hash;
			lastHash = hash;
			location.hash = hash;
			storage.setItem('place', hash);
		}

		let nextEvent = segment ? segment.endTimeMs : 0;
		for (const k in currentMoments) {
			const m = currentMoments[k];
			if (m.endMs < nextEvent) nextEvent = m.endMs;
		}
		for (const m of momentsBySegment[currentSegment] || []) {
			if (ms < m.startMs && m.startMs < nextEvent) nextEvent = m.startMs;
		}
		const timeLeft = nextEvent - ms;
		if (timeLeft > 0) {
			timerId = setTimeout(ontimeupdate, Math.min(timeLeft, 1000));
		}
	}

	function playNextSegment(fromSegment) {
		let nextSeg = null;
		if (nextChoice >= 0 && currentChoiceMoment && Array.isArray(currentChoiceMoment.choices)) {
			const x = currentChoiceMoment.choices[nextChoice];
			if (x) {
				if (x.segmentId) nextSeg = x.segmentId;
				else if (x.sg) nextSeg = resolveSegmentGroup(x.sg);
				applyImpression(x.impressionData);
			}
			nextChoice = -1;
		}

		if (!nextSeg && fromSegment && fromSegment in segmentGroups) {
			nextSeg = resolveSegmentGroup(fromSegment);
		}
		if (!nextSeg && fromSegment && segmentMap.segments[fromSegment] && segmentMap.segments[fromSegment].defaultNext) {
			nextSeg = segmentMap.segments[fromSegment].defaultNext;
		}
		if (!nextSeg) return false;

		const breadcrumb = 'breadcrumb_' + nextSeg;
		if (!storage.has(breadcrumb) && fromSegment) {
			storage.setItem(breadcrumb, fromSegment);
		}

		segmentTransition = true;
		return playSegment(nextSeg, true);
	}

	function jumpForward() {
		const ms = getCurrentMs();
		const segId = getSegmentId(ms);
		let interactionMs = 0;
		const list = momentsBySegment[segId] || [];
		for (const m of list) {
			if (m.startMs > ms && (interactionMs === 0 || m.startMs < interactionMs)) {
				interactionMs = m.startMs;
			}
		}
		segmentTransition = true;
		if (interactionMs) seek(interactionMs);
		else playNextSegment(segId);
	}

	function jumpBack() {
		const ms = getCurrentMs();
		let segId = getSegmentId(ms);
		let seg = segmentMap.segments[segId];
		if (!seg) return;

		let interactionMs = 0;
		const list = momentsBySegment[segId] || [];
		let inMoment = false;
		for (const m of list) {
			if (m.endMs < ms && m.startMs > interactionMs) interactionMs = m.startMs;
			if (m.startMs !== seg.startTimeMs && m.startMs <= ms && ms < m.endMs) inMoment = true;
		}

		segmentTransition = true;
		if (interactionMs) {
			seek(interactionMs);
		} else if (inMoment) {
			seek(seg.startTimeMs);
		} else {
			const bcKey = 'breadcrumb_' + segId;
			if (storage.has(bcKey)) {
				segId = storage.getItem(bcKey);
				seg = segmentMap.segments[segId];
				if (seg) {
					interactionMs = seg.startTimeMs;
					for (const m of momentsBySegment[segId] || []) {
						if (m.startMs > interactionMs) interactionMs = m.startMs;
					}
					seek(interactionMs);
					return;
				}
			}
			seek(0);
		}
	}

	function seek(ms) {
		const v = getVideo();
		if (!v) return;
		v.currentTime = Math.max(0, ms / 1000.0);
		ontimeupdate();
	}

	function choice(choiceIndex) {
		nextChoice = choiceIndex;
		addChoices(null);
		if (currentChoiceMoment && currentChoiceMoment.config && !currentChoiceMoment.config.disableImmediateSceneTransition) {
			playNextSegment(currentSegment || prevSegment);
		} else if (currentChoiceMoment && !currentChoiceMoment.config) {
			playNextSegment(currentSegment || prevSegment);
		}
	}

	function playSegment(segmentId, noSeek) {
		const target = (!segmentId) ? segmentMap.initialSegment : segmentId;
		const oldSegment = getSegmentId(getCurrentMs());
		if (!noSeek || oldSegment !== target) {
			seek(getSegmentMs(target));
			return true;
		}
		return false;
	}

	function playHash(hash) {
		if (!hash || hash === lastHash) return;
		lastHash = hash;
		const raw = hash.slice(1);
		if (!raw) return;
		if (raw[0] === 't') {
			const sec = Number(raw.slice(1));
			if (Number.isFinite(sec)) seek(Math.round(sec * 1000));
			return;
		}
		const loc = raw.split('/');
		const segId = loc[0];
		if (!segmentMap.segments[segId]) return;
		if (loc.length > 1 && momentsBySegment[segId] && momentsBySegment[segId][loc[1]]) {
			seek(momentsBySegment[segId][loc[1]].startMs);
		} else {
			seek(getSegmentMs(segId));
		}
	}

	function resetAll() {
		const keepLang = storage.getItem('uiLang');
		const keepChoiceLang = storage.getItem('choiceLang');
		const keepSub = storage.getItem('subtitleLang');
		storage.clear();
		if (keepLang) storage.setItem('uiLang', keepLang);
		if (keepChoiceLang) storage.setItem('choiceLang', keepChoiceLang);
		if (keepSub) storage.setItem('subtitleLang', keepSub);
		location.hash = '';
		location.reload();
	}

	// Subtitle track switching
	function populatePlayerSubtitles() {
		const video = getVideo();
		const select = document.getElementById('player-sub-select');
		if (!video || !select) return;
		select.innerHTML = '';
		const offOpt = document.createElement('option');
		offOpt.value = 'off';
		offOpt.textContent = 'CC: Off';
		select.appendChild(offOpt);

		const tracks = video.querySelectorAll('track');
		tracks.forEach((tr) => {
			const label = tr.getAttribute('label');
			if (!label) return;
			const opt = document.createElement('option');
			opt.value = label;
			opt.textContent = label === 'Persian' ? 'فارسی (Persian)' : label;
			select.appendChild(opt);
		});
	}

	function setSubtitleTrack(label) {
		const video = getVideo();
		if (!video || !video.textTracks) return;
		for (let i = 0; i < video.textTracks.length; i++) {
			const track = video.textTracks[i];
			track.mode = (label !== 'off' && track.label === label) ? 'showing' : 'disabled';
		}
		storage.setItem('subtitleLang', label);

		const s1 = document.getElementById('subtitle-default');
		const s2 = document.getElementById('player-sub-select');
		if (s1 && s1.value !== label) s1.value = label;
		if (s2 && s2.value !== label) s2.value = label;
	}

	// Playback controls
	function togglePlayPause() {
		const v = getVideo();
		if (!v) return;
		if (v.paused) {
			v.play().catch(() => {});
		} else {
			v.pause();
		}
	}

	function updatePlayPauseUI() {
		const v = getVideo();
		const playIcon = document.getElementById('icon-play');
		const pauseIcon = document.getElementById('icon-pause');
		if (!v || !playIcon || !pauseIcon) return;
		playIcon.hidden = !v.paused;
		pauseIcon.hidden = v.paused;
	}

	function updateMuteUI() {
		const v = getVideo();
		const on = document.getElementById('icon-vol-on');
		const off = document.getElementById('icon-vol-off');
		const slider = document.getElementById('volume-slider');
		if (!v || !on || !off) return;
		const muted = v.muted || v.volume === 0;
		on.hidden = muted;
		off.hidden = !muted;
		if (slider && !muted) slider.value = String(v.volume);
	}

	function toggleMute() {
		const v = getVideo();
		if (!v) return;
		v.muted = !v.muted;
		updateMuteUI();
	}

	function toggleFullScreen() {
		const shell = document.getElementById('c');
		if (!shell) return;
		if (!document.fullscreenElement && !document.webkitFullscreenElement) {
			if (shell.requestFullscreen) shell.requestFullscreen();
			else if (shell.webkitRequestFullscreen) shell.webkitRequestFullscreen();
		} else {
			if (document.exitFullscreen) document.exitFullscreen();
			else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
		}
	}

	function wakeControls() {
		const wrapper = document.getElementById('wrapper-video');
		if (!wrapper) return;
		wrapper.classList.remove('is-idle');
		if (idleTimer) clearTimeout(idleTimer);
		const v = getVideo();
		if (v && !v.paused && !currentChoiceMoment) {
			idleTimer = setTimeout(() => {
				const historyOpen = !document.getElementById('history-drawer').hidden;
				if (!historyOpen && !currentChoiceMoment && !v.paused) {
					wrapper.classList.add('is-idle');
				}
			}, 3000);
		}
	}

	function toggleHistoryDrawer(forceState) {
		const drawer = document.getElementById('history-drawer');
		if (!drawer) return;
		const open = typeof forceState === 'boolean' ? forceState : drawer.hidden;
		drawer.hidden = !open;
		if (open) {
			renderHistoryDrawer();
			wakeControls();
		}
	}

	function showModal(id, show) {
		const modal = document.getElementById(id);
		if (!modal) return;
		modal.hidden = !show;
		if (show) {
			const focusable = modal.querySelector('button, a');
			if (focusable) focusable.focus();
		}
	}

	function showLauncherStatus(message, isError) {
		const el = document.getElementById('launcher-status');
		if (!el) return;
		el.textContent = message;
		el.classList.toggle('is-error', Boolean(isError));
		el.hidden = false;
	}

	function showLauncher() {
		const v = getVideo();
		if (v) v.pause();
		document.getElementById('wrapper-video').hidden = true;
		document.getElementById('file-selector').hidden = false;
		document.getElementById('player-error').hidden = true;
		document.getElementById('duration-warning').hidden = true;
		toggleHistoryDrawer(false);
		updateResumeBanner();
	}

	function attachVideoSource(src) {
		const video = getVideo();
		const wrapper = document.getElementById('wrapper-video');
		const launcher = document.getElementById('file-selector');
		document.getElementById('player-error').hidden = true;
		document.getElementById('duration-warning').hidden = true;

		video.src = src;
		launcher.hidden = true;
		wrapper.hidden = false;

		const preferredSub = storage.getItem('subtitleLang') || document.getElementById('subtitle-default').value;
		video.addEventListener('loadedmetadata', function onMeta() {
			video.removeEventListener('loadedmetadata', onMeta);
			setSubtitleTrack(preferredSub);

			if (Number.isFinite(video.duration) && Math.abs(video.duration - EXPECTED_DURATION_SEC) > DURATION_TOLERANCE_SEC) {
				const toast = document.getElementById('duration-warning');
				const txt = document.getElementById('duration-warning-text');
				if (toast && txt) {
					txt.textContent = I18N[currentUiLang].durationMismatch(formatDuration(video.duration));
					toast.hidden = false;
				}
			}

			if (window.location.hash) {
				lastHash = '';
				playHash(window.location.hash);
			} else if (storage.has('place')) {
				lastHash = '';
				playHash(storage.getItem('place'));
			} else {
				playSegment(null);
			}
			video.play().catch(() => {});
			updatePlayPauseUI();
			wakeControls();
		});
	}

	function loadVideoUrl(rawUrl) {
		try {
			const parsed = new URL(String(rawUrl || ''));
			if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
				return false;
			}
			if (currentObjectUrl) {
				URL.revokeObjectURL(currentObjectUrl);
				currentObjectUrl = null;
			}
			const statusEl = document.getElementById('launcher-status');
			if (statusEl) statusEl.hidden = true;
			const finalSrc = (window.location.protocol === 'https:' && parsed.protocol === 'http:')
				? `https://freemovie-stream-proxy.pluginyoast.workers.dev/proxy?url=${encodeURIComponent(parsed.href)}`
				: parsed.href;
			attachVideoSource(finalSrc);
			return true;
		} catch (err) {
			return false;
		}
	}

	function loadVideoFile(file) {
		if (!file) return;
		const validExt = /\.(mkv|mp4|webm|m4v|mov)$/i.test(file.name);
		if (!file.type.startsWith('video/') && !validExt) {
			showLauncherStatus(t('invalidFile'), true);
			return;
		}
		const statusEl = document.getElementById('launcher-status');
		if (statusEl) statusEl.hidden = true;

		if (currentObjectUrl) {
			URL.revokeObjectURL(currentObjectUrl);
		}
		currentObjectUrl = URL.createObjectURL(file);
		attachVideoSource(currentObjectUrl);
	}

	function initApp() {
		// Restore UI language (default Persian if browser prefers fa, else English)
		const savedUiLang = storage.getItem('uiLang') || ((navigator.language || '').startsWith('fa') ? 'fa' : 'en');
		applyUiLanguage(savedUiLang);

		// Restore choice language (default to matching UI language if fa, else en)
		const savedChoiceLang = storage.getItem('choiceLang') || (savedUiLang === 'fa' ? 'fa' : 'en');
		applyChoiceLanguage(savedChoiceLang);

		// Populate player subtitle selector
		populatePlayerSubtitles();
		const savedSub = storage.getItem('subtitleLang') || (savedUiLang === 'fa' ? 'Persian' : 'English');
		const subDefault = document.getElementById('subtitle-default');
		const subPlayer = document.getElementById('player-sub-select');
		if (subDefault) subDefault.value = savedSub;
		if (subPlayer) subPlayer.value = savedSub;

		// UI Language toggle buttons
		document.getElementById('ui-lang-fa').addEventListener('click', () => applyUiLanguage('fa'));
		document.getElementById('ui-lang-en').addEventListener('click', () => applyUiLanguage('en'));

		// Choice & Subtitle dropdown listeners
		document.getElementById('choice-translation').addEventListener('change', (e) => applyChoiceLanguage(e.target.value));
		document.getElementById('player-choice-lang').addEventListener('change', (e) => applyChoiceLanguage(e.target.value));
		document.getElementById('subtitle-default').addEventListener('change', (e) => setSubtitleTrack(e.target.value));
		document.getElementById('player-sub-select').addEventListener('change', (e) => setSubtitleTrack(e.target.value));

		// Speed selector
		const video = getVideo();
		document.getElementById('player-speed-select').addEventListener('change', (e) => {
			video.playbackRate = Number(e.target.value) || 1;
		});

		// File input & Drag and drop
		const fileInput = document.getElementById('fileinput');
		const dropzone = document.getElementById('dropzone');
		fileInput.addEventListener('change', () => {
			if (fileInput.files && fileInput.files[0]) {
				loadVideoFile(fileInput.files[0]);
			}
		});
		['dragenter', 'dragover'].forEach((evt) => {
			dropzone.addEventListener(evt, (e) => {
				e.preventDefault();
				e.stopPropagation();
				dropzone.classList.add('is-dragover');
			});
		});
		['dragleave', 'drop'].forEach((evt) => {
			dropzone.addEventListener(evt, (e) => {
				e.preventDefault();
				e.stopPropagation();
				dropzone.classList.remove('is-dragover');
			});
		});
		dropzone.addEventListener('drop', (e) => {
			const files = e.dataTransfer && e.dataTransfer.files;
			if (files && files[0]) loadVideoFile(files[0]);
		});

		// Video events
		video.addEventListener('timeupdate', ontimeupdate);
		video.addEventListener('play', () => {
			updatePlayPauseUI();
			wakeControls();
		});
		video.addEventListener('pause', () => {
			updatePlayPauseUI();
			wakeControls();
		});
		video.addEventListener('volumechange', updateMuteUI);
		video.addEventListener('click', (e) => {
			e.preventDefault();
			togglePlayPause();
		});
		video.addEventListener('dblclick', toggleFullScreen);
		video.addEventListener('error', () => {
			const errOverlay = document.getElementById('player-error');
			if (errOverlay && !document.getElementById('wrapper-video').hidden) {
				errOverlay.hidden = false;
			}
		});

		// Control bar buttons
		document.getElementById('btn-play-pause').addEventListener('click', togglePlayPause);
		document.getElementById('btn-prev-zone').addEventListener('click', jumpBack);
		document.getElementById('btn-next-zone').addEventListener('click', jumpForward);
		document.getElementById('btn-mute').addEventListener('click', toggleMute);
		document.getElementById('volume-slider').addEventListener('input', (e) => {
			video.volume = Number(e.target.value);
			video.muted = video.volume === 0;
			updateMuteUI();
		});
		document.getElementById('btn-fullscreen').addEventListener('click', toggleFullScreen);
		document.getElementById('btn-back-launcher').addEventListener('click', showLauncher);
		document.getElementById('btn-error-change-file').addEventListener('click', showLauncher);
		document.getElementById('btn-dismiss-duration').addEventListener('click', () => {
			document.getElementById('duration-warning').hidden = true;
		});

		// Segment progress seekbar
		const seekEl = document.getElementById('segment-seek');
		seekEl.addEventListener('click', (e) => {
			const seg = segmentMap.segments[currentSegment];
			if (!seg || !seg.endTimeMs) return;
			const rect = seekEl.getBoundingClientRect();
			const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
			segmentTransition = true;
			seek(seg.startTimeMs + (seg.endTimeMs - seg.startTimeMs) * ratio);
		});

		// History drawer
		document.getElementById('btn-toggle-history').addEventListener('click', () => toggleHistoryDrawer());
		document.getElementById('btn-close-history').addEventListener('click', () => toggleHistoryDrawer(false));
		document.getElementById('btn-restart-film').addEventListener('click', () => {
			segmentTransition = true;
			playSegment(null);
			toggleHistoryDrawer(false);
		});

		// Modals
		document.getElementById('btn-open-reset').addEventListener('click', () => showModal('reset-modal', true));
		document.getElementById('btn-player-reset').addEventListener('click', () => showModal('reset-modal', true));
		document.getElementById('btn-cancel-reset').addEventListener('click', () => showModal('reset-modal', false));
		document.getElementById('btn-confirm-reset').addEventListener('click', resetAll);

		document.getElementById('btn-open-help').addEventListener('click', () => showModal('help-modal', true));
		document.getElementById('btn-close-help').addEventListener('click', () => showModal('help-modal', false));

		// Close modal on backdrop click
		['reset-modal', 'help-modal'].forEach((id) => {
			const m = document.getElementById(id);
			m.addEventListener('click', (e) => {
				if (e.target === m) showModal(id, false);
			});
		});

		// Mouse move wakes player controls
		const wrapper = document.getElementById('wrapper-video');
		wrapper.addEventListener('mousemove', wakeControls);

		// Keyboard shortcuts
		document.addEventListener('keydown', (e) => {
			if (e.key === 'Escape') {
				showModal('reset-modal', false);
				showModal('help-modal', false);
				toggleHistoryDrawer(false);
				return;
			}

			const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
			if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
			if (!document.getElementById('reset-modal').hidden || !document.getElementById('help-modal').hidden) return;

			if (e.key === '?') {
				e.preventDefault();
				showModal('help-modal', true);
				return;
			}

			// Phone keypad typing
			if (currentChoiceMoment && currentChoiceMoment.type === 'scene:cs_bs_phone') {
				if (/^[0-9]$/.test(e.key)) {
					e.preventDefault();
					selectDigit(Number(e.key));
					return;
				}
				if (e.key === 'Backspace') {
					e.preventDefault();
					removeLastDigit();
					return;
				}
			}

			if (wrapper.hidden) return;
			if (e.altKey || e.ctrlKey || e.metaKey) return;

			switch (e.code) {
				case 'Space':
					if (tag !== 'button' && tag !== 'a') {
						e.preventDefault();
						togglePlayPause();
					}
					break;
				case 'KeyF':
					e.preventDefault();
					toggleFullScreen();
					break;
				case 'KeyM':
					e.preventDefault();
					toggleMute();
					break;
				case 'KeyR':
					e.preventDefault();
					segmentTransition = true;
					playSegment(null);
					break;
				case 'ArrowLeft':
					e.preventDefault();
					jumpBack();
					break;
				case 'ArrowRight':
					e.preventDefault();
					jumpForward();
					break;
				case 'ArrowUp': {
					e.preventDefault();
					const nextRate = Math.min(4, video.playbackRate * 1.25);
					video.playbackRate = Number(nextRate.toFixed(2));
					break;
				}
				case 'ArrowDown': {
					e.preventDefault();
					const nextRate = Math.max(0.25, video.playbackRate / 1.25);
					video.playbackRate = Number(nextRate.toFixed(2));
					break;
				}
				default:
					break;
			}
		});

		window.addEventListener('hashchange', () => playHash(window.location.hash));

		// Optional direct stream URL support (?src=... or ?url=...)
		const params = new URLSearchParams(window.location.search);
		const remoteSrc = params.get('src') || params.get('url');
		if (remoteSrc) {
			const choiceParam = params.get('choiceLang');
			if (choiceParam && ['fa', 'en', 'fr', 'ru'].includes(choiceParam)) {
				applyChoiceLanguage(choiceParam);
			}
			const subParam = params.get('sub') || params.get('subtitle');
			if (subParam) {
				setSubtitleTrack(subParam);
			}
			loadVideoUrl(remoteSrc);
		}
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', initApp);
	} else {
		initApp();
	}
})();
