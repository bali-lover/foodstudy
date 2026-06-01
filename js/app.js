/**
 * 맛 연구소 - 메인 앱
 * 검색 모드, 퀴즈 모드, 대체 재료 모드 통합
 */
var App = {
    currentTab: 'analyze',

    FLAVOR_KOREAN: {
        'sweet': '달콤', 'bitter': '쓴맛', 'sour': '신맛', 'salty': '짠맛',
        'spicy': '매운', 'fruity': '과일', 'floral': '꽃향', 'woody': '나무',
        'earthy': '흙내', 'nutty': '고소', 'smoky': '훈연', 'creamy': '크리미',
        'herbal': '허브', 'minty': '민트', 'citrus': '시트러스', 'roasted': '구운',
        'caramel': '캐러멜', 'vanilla': '바닐라', 'green': '풀잎', 'meaty': '고기',
        'fatty': '기름진', 'warm': '따뜻한', 'fresh': '상큼', 'pungent': '자극적',
        'sulfurous': '황냄새', 'mushroom': '버섯', 'butter': '버터', 'cheese': '치즈',
        'onion': '양파향', 'garlic': '마늘향', 'cocoa': '코코아', 'honey': '꿀향',
        'winey': '와인', 'burnt': '탄향'
    },

    /* ── 초기화 ── */
    init: async function () {
        var loaded = await FlavorEngine.load();
        if (!loaded) {
            document.getElementById('app').innerHTML =
                '<div class="loading"><p>데이터를 불러올 수 없습니다.</p></div>';
            return;
        }

        try {
            // KOREAN_NAMES는 data/korean_names.js에서 전역 변수로 로드됨
            var names = KOREAN_NAMES;
            var mapped = 0;
            for (var i = 0; i < FlavorEngine.entities.length; i++) {
                var e = FlavorEngine.entities[i];
                var key = (e.name || '').toLowerCase();
                if (names[key]) { e.korean_name = names[key]; mapped++; }
            }
            console.log('[App] 한글 이름 매핑 완료:', mapped, '개');
        } catch (err) {
            console.log('[App] 한글 이름 파일 없음 — 영문으로 표시');
        }

        document.getElementById('loading').style.display = 'none';
        document.getElementById('app').style.display = 'block';

        var btns = document.querySelectorAll('.tab-btn');
        for (var t = 0; t < btns.length; t++) {
            btns[t].addEventListener('click', function () {
                App.switchTab(this.dataset.tab);
            });
        }

        this.initSearch();
        Quiz.init();
    },

    /* ── 탭 전환 ── */
    switchTab: function (tab) {
        this.currentTab = tab;
        var btns = document.querySelectorAll('.tab-btn');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('active', btns[i].dataset.tab === tab);
        }
        var contents = document.querySelectorAll('.tab-content');
        for (var j = 0; j < contents.length; j++) {
            contents[j].classList.toggle('active', contents[j].id === 'tab-' + tab);
        }
    },

    /* ══════ 검색 초기화 (맛 분석 + 대체 재료) ══════ */
    initSearch: function () {
        // 맛 분석 검색
        var analyzeInput = document.getElementById('analyzeInput');
        var analyzeList = document.getElementById('analyzeAutocomplete');

        analyzeInput.addEventListener('input', function () {
            var q = this.value.trim();
            if (q.length < 1) { analyzeList.classList.remove('show'); return; }
            App.renderDropdown(analyzeList, FlavorEngine.search(q), function (id) {
                App.showAnalysis(id);
                var ent = FlavorEngine.getById(id);
                analyzeInput.value = ent.korean_name || ent.name;
                analyzeList.classList.remove('show');
            });
        });
        analyzeInput.addEventListener('focus', function () {
            if (this.value.trim().length >= 1) analyzeList.classList.add('show');
        });

        // 바깥 클릭으로 닫기
        document.addEventListener('click', function (e) {
            if (!e.target.closest('.search-box')) {
                analyzeList.classList.remove('show');
            }
        });
    },

    /* ── 공통 드롭다운 렌더링 ── */
    renderDropdown: function (listEl, results, onSelect) {
        if (results.length === 0) { listEl.classList.remove('show'); return; }
        var html = '';
        for (var i = 0; i < results.length; i++) {
            var e = results[i];
            var displayName = e.korean_name ? e.korean_name + ' (' + e.name + ')' : e.name;
            html += '<div class="autocomplete-item" data-id="' + e.entity_id + '">'
                + '<span class="name">' + this.escapeHtml(displayName) + '</span>'
                + '<span class="category">' + this.escapeHtml(e.category) + '</span>'
                + '</div>';
        }
        listEl.innerHTML = html;
        listEl.classList.add('show');

        var items = listEl.querySelectorAll('.autocomplete-item');
        for (var j = 0; j < items.length; j++) {
            items[j].addEventListener('click', function () {
                onSelect(parseInt(this.dataset.id));
            });
        }
    },

    /* ══════ 맛 분석 모드 ══════ */
    showAnalysis: function (entityId) {
        var ent = FlavorEngine.getById(entityId);
        if (!ent) return;
        var container = document.getElementById('analyzeResults');
        var name = ent.korean_name || ent.name;
        var mols = ent.molecules || [];

        // 1. 기본 정보 + 향미 프로필
        var profiles = FlavorEngine.getFlavorProfile(ent);
        var profileTags = '';
        for (var i = 0; i < Math.min(profiles.length, 12); i++) {
            var p = profiles[i];
            var label = this.FLAVOR_KOREAN[p] ? this.FLAVOR_KOREAN[p] + ' (' + p + ')' : p;
            profileTags += '<span class="flavor-tag">' + label + '</span>';
        }

        var infoHtml = '<div class="result-card">'
            + '<h3>🧬 ' + this.escapeHtml(name) + ' 향미 분석</h3>'
            + '<div class="analyze-meta">'
            + '<span class="meta-badge">' + this.escapeHtml(ent.category) + '</span>'
            + '<span class="meta-badge">분자 ' + mols.length + '개</span>'
            + '</div>'
            + '<div class="flavor-tags" style="margin-top:12px;">' + profileTags + '</div>'
            + '</div>';

        // 2. 분자 그룹 분석
        var groups = FlavorEngine.getMoleculeGroups(ent);
        var groupHtml = '<div class="result-card"><h3>🔬 분자 구성 분석</h3>';
        var totalMols = mols.length;
        for (var g = 0; g < groups.length; g++) {
            var grp = groups[g];
            if (grp.name === '기타 화합물' && groups.length > 1 && grp.count < 3) continue;
            var pct = totalMols > 0 ? Math.round((grp.count / totalMols) * 100) : 0;
            var molSamples = grp.molecules.slice(0, 3).join(', ');
            groupHtml += '<div class="analyze-group">'
                + '<div class="mol-group-header">'
                + '<span class="mol-group-name">' + this.escapeHtml(grp.name) + '</span>'
                + '<span class="mol-group-count">' + grp.count + '개 (' + pct + '%)</span>'
                + '</div>'
                + '<div class="mol-group-bar"><div class="mol-group-fill" style="width:' + Math.min(pct * 2, 100) + '%"></div></div>'
                + '<div class="mol-group-desc">' + this.escapeHtml(grp.desc) + '</div>'
                + '<div class="mol-group-samples">' + this.escapeHtml(molSamples) + '</div>'
                + '</div>';
        }
        groupHtml += '</div>';

        // 3. 비슷한 향미 재료 TOP 5
        var pairings = FlavorEngine.findBestPairings([entityId], 5);
        var pairingHtml = '<div class="result-card"><h3>🔬 비슷한 향미 재료</h3>';
        for (var pi = 0; pi < pairings.length; pi++) {
            var r = pairings[pi];
            var rName = r.entity.korean_name || r.entity.name;
            var rankLabel = pi < 3 ? ['🥇', '🥈', '🥉'][pi] : (pi + 1);
            var rankClass = pi === 0 ? 'gold' : pi === 1 ? 'silver' : pi === 2 ? 'bronze' : '';
            var scoreClass = r.score >= 30 ? 'high' : r.score >= 15 ? 'mid' : 'low';

            pairingHtml += '<div class="pairing-item">'
                + '<div class="pairing-info">'
                + '<span class="pairing-rank ' + rankClass + '">' + rankLabel + '</span>'
                + '<div><div class="pairing-name">' + this.escapeHtml(rName) + '</div>'
                + '<div class="pairing-category">' + this.escapeHtml(r.entity.category) + ' · 공유 분자 ' + r.shared + '개</div></div>'
                + '</div>'
                + '<div class="pairing-score">'
                + '<div class="score-bar"><div class="score-fill ' + scoreClass + '" style="width:' + Math.min(r.score * 2, 100) + '%"></div></div>'
                + '<div class="score-text">유사도 ' + r.score + '%</div>'
                + '</div></div>';
        }
        pairingHtml += '</div>';

        container.innerHTML = infoHtml + groupHtml + pairingHtml;
    },

    /* ── 유틸 ── */
    escapeHtml: function (text) {
        var div = document.createElement('div');
        div.textContent = text || '';
        return div.innerHTML;
    }
};

/* ══════ 퀴즈 모드 (학습형) ══════ */
var Quiz = {
    mode: null,         // 'pairing' | 'substitute' | 'profile'
    score: 0,
    current: 0,
    total: 10,
    questions: [],
    answered: false,

    init: function () { },

    start: function (mode) {
        this.mode = mode;
        this.score = 0;
        this.current = 0;
        this.questions = [];
        this.answered = false;

        document.getElementById('quizStart').style.display = 'none';
        document.getElementById('quizPlay').style.display = 'block';
        document.getElementById('quizResult').classList.remove('show');

        this.generateQuestions();
        this.showQuestion();
    },

    generateQuestions: function () {
        this.questions = [];
        var usedIds = [];
        for (var i = 0; i < this.total; i++) {
            var q = this.createQuestion(usedIds);
            if (q) {
                this.questions.push(q);
                usedIds.push(q.targetId);
            }
        }
        this.total = this.questions.length;
    },

    createQuestion: function (excludeIds) {
        var target = FlavorEngine.getRandomEntity(excludeIds);
        if (!target) return null;

        if (this.mode === 'pairing') {
            return this.createPairingQuestion(target);
        } else {
            return this.createProfileQuestion(target);
        }
    },

    createPairingQuestion: function (target) {
        var pairings = FlavorEngine.findBestPairings([target.entity_id], 5);
        if (pairings.length < 1) return null;

        var correct = pairings[0].entity;
        var options = [correct];

        var attempts = 0;
        while (options.length < 4 && attempts < 50) {
            var rand = FlavorEngine.getRandomEntity([target.entity_id]);
            if (!rand) { attempts++; continue; }
            var isDup = false;
            for (var k = 0; k < options.length; k++) {
                if (options[k].entity_id === rand.entity_id) { isDup = true; break; }
            }
            if (!isDup) {
                var score = FlavorEngine.pairingScore(target, rand);
                if (score < pairings[0].score * 0.5) {
                    options.push(rand);
                }
            }
            attempts++;
        }
        while (options.length < 4) {
            var r = FlavorEngine.getRandomEntity([target.entity_id]);
            if (r) options.push(r);
        }

        options = this.shuffle(options);
        var correctIdx = -1;
        for (var c = 0; c < options.length; c++) {
            if (options[c].entity_id === correct.entity_id) { correctIdx = c; break; }
        }

        // 공유 분자의 대표 그룹 구하기
        var sharedMols = FlavorEngine.getSharedMolecules(target, correct);
        var sharedNames = sharedMols.slice(0, 5).map(function (m) { return m.common_name; });

        return {
            targetId: target.entity_id,
            target: target,
            questionText: '위 향미 프로필을 가진 ' + (target.korean_name || target.name) + '과(와)\n가장 비슷한 향미의 재료는?',
            emoji: this.getCategoryEmoji(target.category),
            options: options.map(function (o) { return o.korean_name || o.name; }),
            correctIndex: correctIdx,
            explanation: '<strong>' + App.escapeHtml(correct.korean_name || correct.name) + '</strong>이(가) 정답!\n' +
                App.escapeHtml(target.korean_name || target.name) + '과(와) <strong>공유 분자 ' +
                pairings[0].shared + '개</strong> (유사도 ' + pairings[0].score + '%)\n' +
                (sharedNames.length > 0 ? '대표 공유 분자: ' + sharedNames.join(', ') : '')
        };
    },

    createProfileQuestion: function (target) {
        var profiles = FlavorEngine.getFlavorProfile(target);
        if (profiles.length < 1) return null;

        var correctFlavor = profiles[0];
        var allFlavors = ['sweet', 'bitter', 'sour', 'salty', 'spicy', 'fruity', 'floral',
            'woody', 'earthy', 'nutty', 'smoky', 'creamy', 'herbal', 'minty', 'citrus',
            'roasted', 'caramel', 'vanilla', 'green', 'meaty'];

        var options = [correctFlavor];
        var attempts = 0;
        while (options.length < 4 && attempts < 50) {
            var rand = allFlavors[Math.floor(Math.random() * allFlavors.length)];
            if (options.indexOf(rand) === -1 && profiles.indexOf(rand) === -1) {
                options.push(rand);
            }
            attempts++;
        }

        options = this.shuffle(options);
        var correctIdx = options.indexOf(correctFlavor);

        return {
            targetId: target.entity_id,
            target: target,
            questionText: '위 분자 그룹 구성을 분석했을 때,\n이 재료의 가장 대표적인 맛/향은?',
            emoji: this.getCategoryEmoji(target.category),
            options: options,
            correctIndex: correctIdx,
            explanation: '<strong>' + App.escapeHtml(correctFlavor) + '</strong>이(가) 정답!\n' +
                App.escapeHtml(target.korean_name || target.name) + '의 주요 맛 프로필: ' +
                profiles.slice(0, 6).join(', ')
        };
    },

    /* ── 향미 프로필 + 질문을 한 화면에 표시 ── */
    showQuestion: function () {
        if (this.current >= this.total) {
            this.showResult();
            return;
        }
        this.answered = false;

        var q = this.questions[this.current];
        var target = q.target;

        document.getElementById('quizScore').textContent = this.score + '점';
        document.getElementById('quizProgress').textContent = (this.current + 1) + ' / ' + this.total;

        // ── 향미 프로필 카드 ──
        document.getElementById('quizEmoji').textContent = q.emoji;
        document.getElementById('quizIngredientName').textContent = target.korean_name || target.name;
        document.getElementById('quizMolCount').textContent =
            (target.category || '') + ' · 향미 분자 ' + (target.molecules || []).length + '개';

        // 향미 프로필 태그
        var profiles = FlavorEngine.getFlavorProfile(target);
        var tagsHtml = '';
        var flavorKorean = {
            'sweet': '달콤', 'bitter': '쓴맛', 'sour': '신맛', 'salty': '짠맛',
            'spicy': '매운', 'fruity': '과일', 'floral': '꽃향', 'woody': '나무',
            'earthy': '흙내', 'nutty': '고소', 'smoky': '훈연', 'creamy': '크리미',
            'herbal': '허브', 'minty': '민트', 'citrus': '시트러스', 'roasted': '구운',
            'caramel': '캐러멜', 'vanilla': '바닐라', 'green': '풀잎', 'meaty': '고기',
            'fatty': '기름진', 'warm': '따뜻한', 'fresh': '상큼', 'pungent': '자극적',
            'sulfurous': '황냄새', 'mushroom': '버섯', 'butter': '버터', 'cheese': '치즈',
            'onion': '양파향', 'garlic': '마늘향', 'cocoa': '코코아', 'honey': '꿀향',
            'winey': '와인', 'burnt': '탄향'
        };
        for (var i = 0; i < Math.min(profiles.length, 10); i++) {
            var p = profiles[i];
            var label = flavorKorean[p] ? flavorKorean[p] + ' (' + p + ')' : p;
            tagsHtml += '<span class="quiz-ftag">' + label + '</span>';
        }
        document.getElementById('quizFlavorTags').innerHTML = tagsHtml;

        // 분자 그룹 분석
        var groups = FlavorEngine.getMoleculeGroups(target);
        var groupsHtml = '';
        var totalMols = (target.molecules || []).length;
        for (var g = 0; g < Math.min(groups.length, 6); g++) {
            var grp = groups[g];
            if (grp.name === '기타 화합물' && groups.length > 1) continue;
            var pct = totalMols > 0 ? Math.round((grp.count / totalMols) * 100) : 0;
            groupsHtml += '<div class="quiz-mol-group">'
                + '<div class="mol-group-header">'
                + '<span class="mol-group-name">' + App.escapeHtml(grp.name) + '</span>'
                + '<span class="mol-group-count">' + grp.count + '개 (' + pct + '%)</span>'
                + '</div>'
                + '<div class="mol-group-bar"><div class="mol-group-fill" style="width:' + Math.min(pct * 2, 100) + '%"></div></div>'
                + '<div class="mol-group-desc">' + App.escapeHtml(grp.desc) + '</div>'
                + '</div>';
        }
        document.getElementById('quizMolGroups').innerHTML = groupsHtml;

        // ── 질문 + 선택지 ──
        document.getElementById('quizQuestionText').textContent = q.questionText;

        var optionsEl = document.getElementById('quizOptions');
        var html = '';
        for (var oi = 0; oi < q.options.length; oi++) {
            html += '<button class="quiz-option" data-index="' + oi + '">'
                + App.escapeHtml(q.options[oi]) + '</button>';
        }
        optionsEl.innerHTML = html;

        var btns = optionsEl.querySelectorAll('.quiz-option');
        for (var j = 0; j < btns.length; j++) {
            btns[j].addEventListener('click', function () {
                Quiz.answer(parseInt(this.dataset.index));
            });
        }

        document.getElementById('quizExplanation').classList.remove('show');
        document.getElementById('quizNextBtn').classList.remove('show');

        // 스크롤을 맨 위로
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    answer: function (index) {
        if (this.answered) return;
        this.answered = true;

        var q = this.questions[this.current];
        var btns = document.querySelectorAll('.quiz-option');

        for (var i = 0; i < btns.length; i++) {
            btns[i].disabled = true;
            if (i === q.correctIndex) btns[i].classList.add('correct');
            if (i === index && index !== q.correctIndex) btns[i].classList.add('wrong');
        }

        if (index === q.correctIndex) {
            this.score += 10;
            document.getElementById('quizScore').textContent = this.score + '점';
        }

        document.getElementById('quizExplanationText').innerHTML = q.explanation;
        document.getElementById('quizExplanation').classList.add('show');
        document.getElementById('quizNextBtn').classList.add('show');
    },

    next: function () {
        this.current++;
        this.showQuestion();
    },

    showResult: function () {
        document.getElementById('quizPlay').style.display = 'none';
        var resultEl = document.getElementById('quizResult');
        resultEl.classList.add('show');

        var percent = Math.round((this.score / (this.total * 10)) * 100);
        var emoji, title;
        if (percent >= 90) { emoji = '🏆'; title = '분자 요리사!'; }
        else if (percent >= 70) { emoji = '👨‍🍳'; title = '프로 셰프!'; }
        else if (percent >= 50) { emoji = '🍳'; title = '집밥 요리사!'; }
        else if (percent >= 30) { emoji = '🔰'; title = '초보 요리사!'; }
        else { emoji = '📚'; title = '맛 공부가 필요해요!'; }

        document.getElementById('resultEmoji').textContent = emoji;
        document.getElementById('resultTitle').textContent = title;
        document.getElementById('resultScore').textContent = this.score + ' / ' + (this.total * 10) + '점';
    },

    restart: function () {
        document.getElementById('quizPlay').style.display = 'none';
        document.getElementById('quizResult').classList.remove('show');
        document.getElementById('quizStart').style.display = 'block';
    },

    /* 유틸 */
    shuffle: function (arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        }
        return a;
    },

    getCategoryEmoji: function (cat) {
        var map = {
            'Fruit': '🍎', 'Vegetable': '🥬', 'Spice': '🌶️', 'Herb': '🌿',
            'Meat': '🥩', 'Fish': '🐟', 'Dairy': '🧀', 'Cereal': '🌾',
            'Beverage Caffeinated': '☕', 'Beverage Alcoholic': '🍷',
            'Nut': '🥜', 'Legume': '🫘', 'Bakery': '🍞', 'Seed': '🌰',
            'Essential Oil': '💧', 'Flower': '🌸', 'Additive': '🧪',
            'Plant': '🌱', 'Dish': '🍽️', 'Maize': '🌽'
        };
        return map[cat] || '🍴';
    }
};

/* ── 앱 시작 ── */
window.onload = function () { App.init(); };
