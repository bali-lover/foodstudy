/**
 * FlavorDB 데이터 로드 및 분석 엔진
 */
var FlavorEngine = {
    entities: [],       // 전체 재료 목록
    moleculeIndex: {},  // 분자 → 재료 매핑 (역인덱스)
    ready: false,

    /* ── 데이터 로드 ── */
    async load() {
        try {
            // FLAVORDB_RAW는 data/flavordb_light.js에서 전역 변수로 로드됨
            var raw = FLAVORDB_RAW;
            // 경량 포맷 → 내부 포맷 변환
            this.entities = raw.map(function (e) {
                return {
                    entity_id: e.id,
                    name: e.name,
                    alias: (e.name || '').toLowerCase().replace(/\s+/g, '-'),
                    category: e.cat,
                    flavor_profile: e.fp || '',
                    molecule_count: e.mc,
                    molecules: (e.mols || []).map(function (m) {
                        return { pubchem_id: m.id, common_name: m.name, flavor_profile: m.fp || '' };
                    })
                };
            });
            this._buildIndex();
            this.ready = true;
            console.log('[FlavorEngine] 로드 완료:', this.entities.length, '개 재료');
            return true;
        } catch (e) {
            console.error('[FlavorEngine] 로드 실패:', e);
            return false;
        }
    },

    /* ── 역인덱스 생성: 분자 → [재료id, ...] ── */
    _buildIndex: function () {
        this.moleculeIndex = {};
        for (var i = 0; i < this.entities.length; i++) {
            var ent = this.entities[i];
            var mols = ent.molecules || [];
            for (var j = 0; j < mols.length; j++) {
                var pid = mols[j].pubchem_id;
                if (!pid) continue;
                if (!this.moleculeIndex[pid]) this.moleculeIndex[pid] = [];
                this.moleculeIndex[pid].push(ent.entity_id);
            }
        }
    },

    /* ── 재료 검색 (이름/한글) ── */
    search: function (query) {
        if (!query || query.length < 1) return [];
        var q = query.toLowerCase();
        var results = [];
        for (var i = 0; i < this.entities.length; i++) {
            var e = this.entities[i];
            var name = (e.name || '').toLowerCase();
            var alias = (e.alias || '').toLowerCase();
            var korean = (e.korean_name || '').toLowerCase();
            if (name.indexOf(q) !== -1 || alias.indexOf(q) !== -1 || korean.indexOf(q) !== -1) {
                results.push(e);
            }
        }
        // 이름 시작 부분 일치를 먼저
        results.sort(function (a, b) {
            var aStart = (a.name || '').toLowerCase().indexOf(q) === 0 ? 0 : 1;
            var bStart = (b.name || '').toLowerCase().indexOf(q) === 0 ? 0 : 1;
            return aStart - bStart;
        });
        return results.slice(0, 20);
    },

    /* ── ID로 재료 찾기 ── */
    getById: function (id) {
        for (var i = 0; i < this.entities.length; i++) {
            if (this.entities[i].entity_id === id) return this.entities[i];
        }
        return null;
    },

    /* ── 두 재료의 공유 분자 계산 ── */
    getSharedMolecules: function (entityA, entityB) {
        var molsA = {};
        var arr = entityA.molecules || [];
        for (var i = 0; i < arr.length; i++) {
            if (arr[i].pubchem_id) molsA[arr[i].pubchem_id] = arr[i];
        }
        var shared = [];
        var arrB = entityB.molecules || [];
        for (var j = 0; j < arrB.length; j++) {
            var pid = arrB[j].pubchem_id;
            if (pid && molsA[pid]) {
                shared.push(molsA[pid]);
            }
        }
        return shared;
    },

    /* ── 궁합 점수 계산 (Jaccard similarity) ── */
    pairingScore: function (entityA, entityB) {
        var setA = {};
        var countA = 0;
        var arrA = entityA.molecules || [];
        for (var i = 0; i < arrA.length; i++) {
            if (arrA[i].pubchem_id) { setA[arrA[i].pubchem_id] = true; countA++; }
        }
        var countB = 0;
        var shared = 0;
        var arrB = entityB.molecules || [];
        for (var j = 0; j < arrB.length; j++) {
            if (arrB[j].pubchem_id) {
                countB++;
                if (setA[arrB[j].pubchem_id]) shared++;
            }
        }
        var union = countA + countB - shared;
        if (union === 0) return 0;
        return Math.round((shared / union) * 100);
    },

    /* ── 여러 재료에 대한 궁합 TOP N 찾기 ── */
    findBestPairings: function (selectedIds, topN) {
        topN = topN || 10;
        // 선택된 재료들의 분자 합집합
        var selectedMols = {};
        var selectedSet = {};
        for (var s = 0; s < selectedIds.length; s++) {
            selectedSet[selectedIds[s]] = true;
            var ent = this.getById(selectedIds[s]);
            if (!ent) continue;
            var mols = ent.molecules || [];
            for (var m = 0; m < mols.length; m++) {
                if (mols[m].pubchem_id) selectedMols[mols[m].pubchem_id] = true;
            }
        }
        var selectedMolCount = Object.keys(selectedMols).length;
        if (selectedMolCount === 0) return [];

        // 모든 재료에 대해 점수 계산
        var scores = [];
        for (var i = 0; i < this.entities.length; i++) {
            var e = this.entities[i];
            if (selectedSet[e.entity_id]) continue; // 이미 선택된 건 제외

            var eMols = e.molecules || [];
            var eSet = {};
            for (var j = 0; j < eMols.length; j++) {
                if (eMols[j].pubchem_id) eSet[eMols[j].pubchem_id] = true;
            }
            var eCount = Object.keys(eSet).length;
            if (eCount === 0) continue;

            var shared = 0;
            for (var pid in eSet) {
                if (selectedMols[pid]) shared++;
            }

            var union = selectedMolCount + eCount - shared;
            var score = union > 0 ? Math.round((shared / union) * 100) : 0;

            if (shared > 0) {
                scores.push({
                    entity: e,
                    score: score,
                    shared: shared,
                    totalMolecules: eCount
                });
            }
        }

        scores.sort(function (a, b) { return b.score - a.score || b.shared - a.shared; });
        return scores.slice(0, topN);
    },

    /* ── 재료의 맛 프로필 추출 ── */
    getFlavorProfile: function (entity) {
        var profiles = {};
        var mols = entity.molecules || [];
        for (var i = 0; i < mols.length; i++) {
            var fp = mols[i].flavor_profile || '';
            var parts = fp.split('@');
            for (var j = 0; j < parts.length; j++) {
                var p = parts[j].trim().toLowerCase();
                if (p) profiles[p] = (profiles[p] || 0) + 1;
            }
        }
        // 빈도순 정렬
        var sorted = Object.keys(profiles).sort(function (a, b) {
            return profiles[b] - profiles[a];
        });
        return sorted.slice(0, 15);
    },

    /* ── 퀴즈용 익숙한 재료 목록 ── */
    FAMILIAR_NAMES: [
        'apple','banana','orange','lemon','lime','grape','strawberry','blueberry',
        'raspberry','cherry','peach','pear','plum','mango','pineapple','melon',
        'kiwifruit','fig','coconut','avocado','grapefruit','watermelon','tomato',
        'potato','sweet potato','carrot','onion','garlic','celery','cabbage',
        'spinach','mushroom','capsicum','chili','broccoli','cucumber','eggplant',
        'lettuce','pumpkin','corn','radish','leek','cauliflower','kale',
        'beef','pork','chicken','lamb','turkey','bacon','ham','sausage',
        'salmon','shrimp','crab','lobster','oyster','clam','squid','anchovy',
        'codfish','common octopus','atlantic mackerel','tuna',
        'milk','butter','cream','yogurt','egg','cream cheese','parmesan cheese',
        'cheddar cheese','mozzarella cheese','blue cheese',
        'rice','wheat','oats','barley','corn','buckwheat','flour','bread',
        'soybean','tofu','peanut','almond','walnut','cashew nut','pistachio',
        'hazelnut','chestnut','sesame','pine',
        'basil','oregano','thyme','rosemary','parsley','coriander','dill','mint',
        'sage','lemongrass',
        'pepper','cinnamon','cumin','turmeric','paprika','nutmeg','clove',
        'cardamom','ginger','wasabi','mustard','vanilla',
        'olive','honey','sugar','salt','chocolate','cocoa','coffee','green tea',
        'black tea','beer','white wine','red wine','whisky','soybean sauce',
        'ketchup','vinegar','maple syrup',
        'pizza','pasta','hamburger','ice cream','pancake','waffle','popcorn',
        'dumpling','cheese','raisin'
    ],

    /* ── 랜덤 재료 (퀴즈용, 익숙한 재료만) ── */
    getRandomEntity: function (excludeIds) {
        excludeIds = excludeIds || [];
        var familiar = this.FAMILIAR_NAMES;
        var filtered = [];
        for (var i = 0; i < this.entities.length; i++) {
            var e = this.entities[i];
            if (e.molecule_count >= 5 &&
                excludeIds.indexOf(e.entity_id) === -1 &&
                familiar.indexOf((e.name || '').toLowerCase()) !== -1) {
                filtered.push(e);
            }
        }
        if (filtered.length === 0) return null;
        return filtered[Math.floor(Math.random() * filtered.length)];
    },

    /* ── 카테고리 목록 ── */
    getCategories: function () {
        var cats = {};
        for (var i = 0; i < this.entities.length; i++) {
            var c = this.entities[i].category;
            if (c) cats[c] = (cats[c] || 0) + 1;
        }
        return cats;
    },

    /* ── 분자 그룹 분류 (퀴즈 학습용) ── */
    getMoleculeGroups: function (entity) {
        // 분자 이름 기반으로 화학적 그룹 분류
        var groups = {};
        var mols = entity.molecules || [];
        var groupDefs = [
            { pattern: /pyrazine/i,    name: '피라진류', desc: '고소한·구수한 향 (볶음, 구이)' },
            { pattern: /thiazol/i,     name: '티아졸류', desc: '고기·견과류의 풍미' },
            { pattern: /thiophen/i,    name: '티오펜류', desc: '고기·구운 향' },
            { pattern: /furan|furfur/i, name: '푸란류', desc: '캐러멜·달콤한 향 (가열 반응)' },
            { pattern: /aldehyde|anal|hexanal|octanal|decanal|nonanal|pentanal|butanal|heptanal/i, name: '알데히드류', desc: '풀·과일·지방의 향' },
            { pattern: /sulfide|sulphide|thiol|mercapt|sulfur|disulfide/i, name: '황 화합물', desc: '마늘·양파·바다 향' },
            { pattern: /terpene|terpinol|linalool|limonene|pinene|myrcene|geraniol|citronell|cineole|nerol|thymol|carvone|menthol|carvacrol|cymene|phellandrene|sabinene|ocimene|bisabolol|farnesol|humulene|caryophyll/i, name: '테르펜류', desc: '허브·꽃·과일 향' },
            { pattern: /ester|acetate|butyrate|formate|propanoate|hexanoate|benzoate/i, name: '에스터류', desc: '과일·꽃의 달콤한 향' },
            { pattern: /ketone|butanone|pentanone|hexanone|octanone|heptanone|ionone|damasc/i, name: '케톤류', desc: '버터·과일·꽃 향' },
            { pattern: /lactone/i,     name: '락톤류', desc: '크림·복숭아·코코넛 향' },
            { pattern: /phenol|guaiacol|eugenol|cresol|vanillin/i, name: '페놀류', desc: '훈연·바닐라·스파이시 향' },
            { pattern: /alcohol|ethanol|propanol|butanol|hexanol|octanol|pentanol|linalol/i, name: '알코올류', desc: '풀·꽃의 부드러운 향' },
            { pattern: /acid|acetic|butyric|propionic|hexanoic|octanoic/i, name: '유기산류', desc: '신맛·발효·치즈 향' },
            { pattern: /pyrrole|indole|skatole/i, name: '피롤류', desc: '견과·커피·흙 향' },
            { pattern: /oxazol/i,      name: '옥사졸류', desc: '견과·구운 향' },
            { pattern: /amine|pyridine/i, name: '아민류', desc: '생선·발효 향' }
        ];

        for (var i = 0; i < mols.length; i++) {
            var mol = mols[i];
            var molName = mol.common_name || '';
            var matched = false;
            for (var g = 0; g < groupDefs.length; g++) {
                if (groupDefs[g].pattern.test(molName)) {
                    var key = groupDefs[g].name;
                    if (!groups[key]) {
                        groups[key] = { name: key, desc: groupDefs[g].desc, molecules: [], count: 0 };
                    }
                    groups[key].molecules.push(molName);
                    groups[key].count++;
                    matched = true;
                    break;
                }
            }
            if (!matched) {
                if (!groups['기타']) {
                    groups['기타'] = { name: '기타 화합물', desc: '다양한 풍미 성분', molecules: [], count: 0 };
                }
                groups['기타'].molecules.push(molName);
                groups['기타'].count++;
            }
        }

        // count 내림차순 정렬
        var sorted = Object.keys(groups).map(function (k) { return groups[k]; });
        sorted.sort(function (a, b) { return b.count - a.count; });
        return sorted;
    }
};
