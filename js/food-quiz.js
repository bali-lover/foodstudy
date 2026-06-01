/**
 * 가공식품 첨가물 퀴즈
 * 모드: pick(성분 맞추기), product(제품 맞추기), role(역할 맞추기)
 */
var FoodQuiz = {
    mode: null,
    score: 0,
    current: 0,
    total: 10,
    questions: [],
    answered: false,

    start: function (mode) {
        this.mode = mode;
        this.score = 0;
        this.current = 0;
        this.questions = [];
        this.answered = false;

        document.getElementById('fqStart').style.display = 'none';
        document.getElementById('fqPlay').style.display = 'block';
        document.getElementById('fqResult').classList.remove('show');

        this.generateQuestions();
        this.showQuestion();
    },

    generateQuestions: function () {
        var used = [];
        for (var i = 0; i < this.total; i++) {
            var q = this.createQuestion(used);
            if (q) {
                this.questions.push(q);
                used.push(q.productIndex);
            }
        }
        this.total = this.questions.length;
    },

    createQuestion: function (excludeIndices) {
        if (this.mode === 'pick') return this.createPickQuestion(excludeIndices);
        if (this.mode === 'product') return this.createProductQuestion(excludeIndices);
        return this.createRoleQuestion(excludeIndices);
    },

    /* ── 모드 1: 성분 맞추기 ── */
    createPickQuestion: function (excludeIndices) {
        var idx = this._randomProduct(excludeIndices);
        if (idx === -1) return null;
        var product = FOOD_PRODUCTS[idx];

        // 정답 첨가물 (제품에 실제 들어간 것) — 최대 3개
        var correctAdditives = this._shuffle(product.additives.slice()).slice(0, 3);

        // 정답 일반재료 (제품에 실제 들어간 것) — 최대 3개
        var correctIngredients = product.ingredients
            ? this._shuffle(product.ingredients.slice()).slice(0, 3)
            : [];

        var correctCodes = correctAdditives.concat(correctIngredients.map(function (name) { return 'ING:' + name; }));

        // 오답 첨가물 — 2개
        var allAdditiveCodes = Object.keys(E_ADDITIVES);
        var wrongCodes = [];
        var attempts = 0;
        while (wrongCodes.length < 2 && attempts < 100) {
            var rand = allAdditiveCodes[Math.floor(Math.random() * allAdditiveCodes.length)];
            if (product.additives.indexOf(rand) === -1 && wrongCodes.indexOf(rand) === -1) {
                wrongCodes.push(rand);
            }
            attempts++;
        }

        // 오답 일반재료 — 2개 (다른 제품에서 가져오되 현재 제품에 없는 것)
        var allIngredients = [];
        for (var i = 0; i < FOOD_PRODUCTS.length; i++) {
            if (FOOD_PRODUCTS[i].ingredients) {
                for (var j = 0; j < FOOD_PRODUCTS[i].ingredients.length; j++) {
                    var ing = FOOD_PRODUCTS[i].ingredients[j];
                    if (allIngredients.indexOf(ing) === -1) allIngredients.push(ing);
                }
            }
        }
        var productIngs = product.ingredients || [];
        attempts = 0;
        while (wrongCodes.length < 4 && attempts < 100) {
            var randIng = allIngredients[Math.floor(Math.random() * allIngredients.length)];
            var wrongIngCode = 'ING:' + randIng;
            if (productIngs.indexOf(randIng) === -1 && wrongCodes.indexOf(wrongIngCode) === -1) {
                wrongCodes.push(wrongIngCode);
            }
            attempts++;
        }

        var options = this._shuffle(correctCodes.concat(wrongCodes));

        return {
            productIndex: idx,
            product: product,
            type: 'pick',
            options: options,
            correctCodes: correctCodes
        };
    },

    /* ── 모드 2: 제품 맞추기 ── */
    createProductQuestion: function (excludeIndices) {
        var idx = this._randomProduct(excludeIndices);
        if (idx === -1) return null;
        var correct = FOOD_PRODUCTS[idx];

        // 3~5개 대표 첨가물을 힌트로 제공
        var hintCodes = this._shuffle(correct.additives.slice()).slice(0, Math.min(5, correct.additives.length));

        // 3~5개 일반재료를 힌트로 제공
        var hintIngredients = correct.ingredients
            ? this._shuffle(correct.ingredients.slice()).slice(0, Math.min(5, correct.ingredients.length))
            : [];

        // 선택지: 정답 + 오답 3개
        var options = [correct];
        var attempts = 0;
        while (options.length < 4 && attempts < 50) {
            var ri = Math.floor(Math.random() * FOOD_PRODUCTS.length);
            if (ri !== idx) {
                var isDup = false;
                for (var k = 0; k < options.length; k++) {
                    if (options[k].name === FOOD_PRODUCTS[ri].name) { isDup = true; break; }
                }
                if (!isDup) options.push(FOOD_PRODUCTS[ri]);
            }
            attempts++;
        }

        options = this._shuffle(options);
        var correctIdx = -1;
        for (var c = 0; c < options.length; c++) {
            if (options[c].name === correct.name) { correctIdx = c; break; }
        }

        return {
            productIndex: idx,
            product: correct,
            type: 'product',
            hintCodes: hintCodes,
            hintIngredients: hintIngredients,
            options: options.map(function (p) { return p.name + ' (' + p.brand + ')'; }),
            correctIndex: correctIdx
        };
    },

    /* ── 모드 3: 역할 맞추기 ── */
    createRoleQuestion: function (excludeIndices) {
        // 실제 제품에 사용되는 첨가물 위주로 출제
        var usedCodes = {};
        for (var p = 0; p < FOOD_PRODUCTS.length; p++) {
            for (var a = 0; a < FOOD_PRODUCTS[p].additives.length; a++) {
                usedCodes[FOOD_PRODUCTS[p].additives[a]] = true;
            }
        }
        var popularCodes = Object.keys(usedCodes);
        if (popularCodes.length === 0) popularCodes = Object.keys(E_ADDITIVES);

        var code = popularCodes[Math.floor(Math.random() * popularCodes.length)];
        var additive = E_ADDITIVES[code];
        if (!additive) {
            code = Object.keys(E_ADDITIVES)[0];
            additive = E_ADDITIVES[code];
        }

        var correctRole = additive.role;
        var allRoles = Object.keys(ADDITIVE_ROLES);
        var options = [correctRole];

        var attempts = 0;
        while (options.length < 4 && attempts < 50) {
            var rand = allRoles[Math.floor(Math.random() * allRoles.length)];
            if (options.indexOf(rand) === -1) options.push(rand);
            attempts++;
        }

        options = this._shuffle(options);
        var correctIdx = options.indexOf(correctRole);

        return {
            productIndex: -1,
            type: 'role',
            code: code,
            additive: additive,
            options: options,
            correctIndex: correctIdx
        };
    },

    /* ── 문제 표시 ── */
    showQuestion: function () {
        if (this.current >= this.total) {
            this.showResult();
            return;
        }
        this.answered = false;

        var q = this.questions[this.current];

        document.getElementById('fqScore').textContent = this.score + '점';
        document.getElementById('fqProgress').textContent = (this.current + 1) + ' / ' + this.total;

        var productCard = document.getElementById('fqProductCard');
        var questionText = document.getElementById('fqQuestionText');
        var optionsEl = document.getElementById('fqOptions');
        var submitBtn = document.getElementById('fqSubmitBtn');

        document.getElementById('fqExplanation').classList.remove('show');
        document.getElementById('fqNextBtn').classList.remove('show');
        submitBtn.style.display = 'none';

        if (q.type === 'pick') {
            this._showPickQuestion(q, productCard, questionText, optionsEl, submitBtn);
        } else if (q.type === 'product') {
            this._showProductQuestion(q, productCard, questionText, optionsEl);
        } else {
            this._showRoleQuestion(q, productCard, questionText, optionsEl);
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    _showPickQuestion: function (q, productCard, questionText, optionsEl, submitBtn) {
        var p = q.product;
        var catLabel = FOOD_CATEGORIES[p.category] || p.category;

        productCard.style.display = 'flex';
        var catEmoji = catLabel.match(/^\S+/);
        catEmoji = catEmoji ? catEmoji[0] : '🍽️';
        document.getElementById('fqProductImage').innerHTML = p.image
            ? '<img src="' + p.image + '" alt="' + p.name + '">'
            : '<div class="fq-no-image">' + catEmoji + '</div>';
        document.getElementById('fqProductName').textContent = p.name;
        var ingCount = (p.ingredients ? p.ingredients.length : 0);
        document.getElementById('fqProductMeta').textContent = p.brand + ' · ' + catLabel + ' · 재료 ' + ingCount + '종 · 첨가물 ' + p.additives.length + '종';

        questionText.textContent = '이 제품에 들어간 성분을 모두 골라보세요!';

        var html = '';
        for (var i = 0; i < q.options.length; i++) {
            var code = q.options[i];
            if (code.indexOf('ING:') === 0) {
                // 일반재료
                var ingName = code.substring(4);
                html += '<button class="fq-option-chip fq-option-ingredient" data-code="' + code + '" onclick="FoodQuiz.togglePick(this)">'
                    + '<span class="fq-chip-icon">📦</span>'
                    + '<span class="fq-chip-name">' + ingName + '</span>'
                    + '<span class="fq-chip-desc">일반 재료</span>'
                    + '</button>';
            } else {
                // 첨가물
                var add = E_ADDITIVES[code];
                if (!add) continue;
                html += '<button class="fq-option-chip" data-code="' + code + '" onclick="FoodQuiz.togglePick(this)">'
                    + '<span class="fq-chip-icon">🧪</span>'
                    + '<span class="fq-chip-name">' + add.name + '</span>'
                    + '<span class="fq-chip-desc">' + add.desc + '</span>'
                    + '<span class="fq-chip-code">' + code + '</span>'
                    + '</button>';
            }
        }
        optionsEl.innerHTML = html;
        optionsEl.className = 'fq-options fq-options-grid';
        submitBtn.style.display = 'block';
    },

    _showProductQuestion: function (q, productCard, questionText, optionsEl) {
        productCard.style.display = 'none';

        var hintsHtml = '';

        // 📦 재료 섹션
        if (q.hintIngredients && q.hintIngredients.length > 0) {
            hintsHtml += '<div class="fq-hint-section">'
                + '<div class="fq-hint-section-label">📦 재료</div>'
                + '<div class="fq-hints fq-hints-ingredients">';
            for (var k = 0; k < q.hintIngredients.length; k++) {
                hintsHtml += '<div class="fq-hint-chip fq-ingredient-chip">'
                    + '<span class="fq-hint-icon">📦</span>'
                    + '<div><div class="fq-hint-name">' + q.hintIngredients[k] + '</div></div>'
                    + '</div>';
            }
            hintsHtml += '</div></div>';
        }

        // 🧪 첨가물 섹션
        hintsHtml += '<div class="fq-hint-section">'
            + '<div class="fq-hint-section-label">🧪 첨가물</div>'
            + '<div class="fq-hints">';
        for (var i = 0; i < q.hintCodes.length; i++) {
            var code = q.hintCodes[i];
            var add = E_ADDITIVES[code];
            if (!add) continue;
            var roleInfo = ADDITIVE_ROLES[add.role] || {};
            hintsHtml += '<div class="fq-hint-chip" style="border-color:' + add.color + '">'
                + '<span class="fq-hint-icon">' + (roleInfo.icon || '🧪') + '</span>'
                + '<div>'
                + '<div class="fq-hint-name">' + add.name + '</div>'
                + '<div class="fq-hint-role" style="color:' + add.color + '">' + add.role + '</div>'
                + '</div></div>';
        }
        hintsHtml += '</div></div>';

        questionText.innerHTML = '다음 성분이 들어간 제품은?<br>' + hintsHtml;

        var html = '';
        for (var j = 0; j < q.options.length; j++) {
            html += '<button class="quiz-option" data-index="' + j + '" onclick="FoodQuiz.answer(' + j + ')">'
                + q.options[j] + '</button>';
        }
        optionsEl.innerHTML = html;
        optionsEl.className = 'fq-options quiz-options';
    },

    _showRoleQuestion: function (q, productCard, questionText, optionsEl) {
        productCard.style.display = 'none';

        questionText.innerHTML = '<div class="fq-role-target">'
            + '<div class="fq-role-name">' + q.additive.name + '</div>'
            + '<div class="fq-role-code">' + q.code + '</div>'
            + '<div class="fq-role-desc">' + q.additive.desc + '</div>'
            + '</div>'
            + '이 첨가물의 역할은?';

        var html = '';
        for (var i = 0; i < q.options.length; i++) {
            var role = q.options[i];
            var roleInfo = ADDITIVE_ROLES[role] || {};
            html += '<button class="quiz-option fq-role-option" data-index="' + i + '" onclick="FoodQuiz.answer(' + i + ')">'
                + '<span>' + (roleInfo.icon || '🧪') + '</span> ' + role
                + '</button>';
        }
        optionsEl.innerHTML = html;
        optionsEl.className = 'fq-options quiz-options';
    },

    /* ── 성분 맞추기: 토글 선택 ── */
    togglePick: function (btn) {
        if (this.answered) return;
        btn.classList.toggle('selected');
    },

    /* ── 성분 맞추기: 제출 ── */
    submitPick: function () {
        if (this.answered) return;
        this.answered = true;

        var q = this.questions[this.current];
        var btns = document.querySelectorAll('.fq-option-chip');
        var selected = [];
        for (var i = 0; i < btns.length; i++) {
            if (btns[i].classList.contains('selected')) {
                selected.push(btns[i].dataset.code);
            }
        }

        // 채점
        var correct = 0;
        var wrong = 0;
        for (var j = 0; j < btns.length; j++) {
            var code = btns[j].dataset.code;
            var isCorrect = q.correctCodes.indexOf(code) !== -1;
            var isSelected = btns[j].classList.contains('selected');

            btns[j].disabled = true;
            if (isCorrect) {
                btns[j].classList.add('correct');
                if (isSelected) correct++;
            }
            if (isSelected && !isCorrect) {
                btns[j].classList.add('wrong');
                wrong++;
            }
        }

        // 점수: 정답 맞춘 비율(70%) + 오답 안 고른 비율(30%)
        var maxScore = 10;
        var wrongTotal = q.options.length - q.correctCodes.length;
        var correctRate = correct / q.correctCodes.length;
        var avoidRate = wrongTotal > 0 ? Math.max(0, wrongTotal - wrong) / wrongTotal : 1;
        var earnedScore = Math.max(0, Math.round(maxScore * (correctRate * 0.7 + avoidRate * 0.3)));
        this.score += earnedScore;
        document.getElementById('fqScore').textContent = this.score + '점';
        document.getElementById('fqSubmitBtn').style.display = 'none';

        // 해설
        var expHtml = '<strong>' + correct + '/' + q.correctCodes.length + '개 정답!</strong>\n\n';
        if (q.product.ingredients && q.product.ingredients.length > 0) {
            expHtml += '📦 재료: ' + q.product.ingredients.join(', ') + '\n\n';
        }
        expHtml += '🧪 첨가물:\n';
        for (var k = 0; k < q.product.additives.length; k++) {
            var c = q.product.additives[k];
            var add = E_ADDITIVES[c];
            if (add) expHtml += '• <strong>' + add.name + '</strong> (' + c + ') — ' + add.role + '\n';
        }

        document.getElementById('fqExplanationText').innerHTML = expHtml;
        document.getElementById('fqExplanation').classList.add('show');
        document.getElementById('fqNextBtn').classList.add('show');
    },

    /* ── 제품/역할 맞추기: 단일 선택 ── */
    answer: function (index) {
        if (this.answered) return;
        this.answered = true;

        var q = this.questions[this.current];
        var btns = document.querySelectorAll('#fqOptions .quiz-option');

        for (var i = 0; i < btns.length; i++) {
            btns[i].disabled = true;
            if (i === q.correctIndex) btns[i].classList.add('correct');
            if (i === index && index !== q.correctIndex) btns[i].classList.add('wrong');
        }

        if (index === q.correctIndex) {
            this.score += 10;
            document.getElementById('fqScore').textContent = this.score + '점';
        }

        // 해설
        var expHtml = '';
        if (q.type === 'product') {
            var p = q.product;
            expHtml = '<strong>' + p.name + ' (' + p.brand + ')</strong>이(가) 정답!\n\n';
            if (p.ingredients && p.ingredients.length > 0) {
                expHtml += '📦 재료: ' + p.ingredients.join(', ') + '\n\n';
            }
            expHtml += '🧪 첨가물:\n';
            for (var k = 0; k < p.additives.length; k++) {
                var c = p.additives[k];
                var add = E_ADDITIVES[c];
                if (add) expHtml += '• ' + add.name + ' — ' + add.role + '\n';
            }
        } else {
            var roleInfo = ADDITIVE_ROLES[q.additive.role] || {};
            expHtml = '<strong>' + q.additive.role + '</strong>이(가) 정답!\n\n';
            expHtml += (roleInfo.icon || '') + ' ' + (roleInfo.desc || '') + '\n\n';
            expHtml += '<strong>' + q.additive.name + '</strong>: ' + q.additive.desc;
        }

        document.getElementById('fqExplanationText').innerHTML = expHtml;
        document.getElementById('fqExplanation').classList.add('show');
        document.getElementById('fqNextBtn').classList.add('show');
    },

    next: function () {
        this.current++;
        this.showQuestion();
    },

    showResult: function () {
        document.getElementById('fqPlay').style.display = 'none';
        var resultEl = document.getElementById('fqResult');
        resultEl.classList.add('show');

        var maxPossible = this.total * 10;
        var percent = Math.round((this.score / maxPossible) * 100);
        var emoji, title;
        if (percent >= 90) { emoji = '🏆'; title = '식품 과학자!'; }
        else if (percent >= 70) { emoji = '👨‍🔬'; title = '첨가물 박사!'; }
        else if (percent >= 50) { emoji = '🔬'; title = '연구원 견습!'; }
        else if (percent >= 30) { emoji = '📖'; title = '공부가 필요해요!'; }
        else { emoji = '🍜'; title = '일단 라면이나 먹자!'; }

        document.getElementById('fqResultEmoji').textContent = emoji;
        document.getElementById('fqResultTitle').textContent = title;
        document.getElementById('fqResultScore').textContent = this.score + ' / ' + maxPossible + '점';
    },

    restart: function () {
        document.getElementById('fqPlay').style.display = 'none';
        document.getElementById('fqResult').classList.remove('show');
        document.getElementById('fqStart').style.display = 'block';
    },

    /* ── 유틸 ── */
    _randomProduct: function (excludeIndices) {
        var available = [];
        for (var i = 0; i < FOOD_PRODUCTS.length; i++) {
            if (excludeIndices.indexOf(i) === -1) available.push(i);
        }
        if (available.length === 0) return -1;
        return available[Math.floor(Math.random() * available.length)];
    },

    _shuffle: function (arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        }
        return a;
    }
};
