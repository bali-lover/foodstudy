/**
 * 가공식품 첨가물 퀴즈 데이터
 * 출처: Open Food Facts (world.openfoodfacts.org)
 */

/* ── E번호 → 한글 정보 매핑 ── */
var E_ADDITIVES = {
    'E100':  { name: '커큐민', desc: '노란색 착색료 (강황 유래)', role: '착색료', color: '#F59E0B' },
    'E101':  { name: '리보플라빈', desc: '비타민 B2, 노란색 착색료', role: '착색료', color: '#F59E0B' },
    'E129':  { name: '알루라레드', desc: '빨간색 합성 착색료', role: '착색료', color: '#EF4444' },
    'E150a': { name: '캐러멜 색소 I', desc: '갈색 착색료 (설탕 가열)', role: '착색료', color: '#92400E' },
    'E150b': { name: '캐러멜 색소 II', desc: '갈색 착색료 (아황산)', role: '착색료', color: '#92400E' },
    'E150c': { name: '캐러멜 색소 III', desc: '갈색 착색료 (암모니아)', role: '착색료', color: '#92400E' },
    'E150d': { name: '캐러멜 색소 IV', desc: '콜라·간장에 사용되는 갈색 착색료', role: '착색료', color: '#92400E' },
    'E160c': { name: '파프리카 추출색소', desc: '파프리카에서 추출한 빨간 착색료', role: '착색료', color: '#DC2626' },

    'E211':  { name: '안식향산나트륨', desc: '세균 번식 억제 보존료', role: '보존료', color: '#6B7280' },
    'E223':  { name: '메타중아황산나트륨', desc: '산화 방지 및 보존료', role: '보존료', color: '#6B7280' },

    'E270':  { name: '젖산', desc: '발효에서 생성, 신맛과 보존 효과', role: '산도조절제', color: '#8B5CF6' },
    'E290':  { name: '이산화탄소', desc: '탄산음료의 탄산 성분', role: '탄산화제', color: '#8B5CF6' },
    'E296':  { name: '말산', desc: '사과에서 발견되는 신맛 성분', role: '산도조절제', color: '#8B5CF6' },
    'E300':  { name: '아스코르브산', desc: '비타민 C, 산화 방지제', role: '산화방지제', color: '#10B981' },
    'E306':  { name: '토코페롤', desc: '비타민 E, 기름 산화 방지', role: '산화방지제', color: '#10B981' },

    'E322':  { name: '레시틴', desc: '물과 기름을 섞어주는 유화제 (대두·계란 유래)', role: '유화제', color: '#3B82F6' },
    'E327':  { name: '젖산칼슘', desc: '칼슘 보충 및 산도 조절', role: '산도조절제', color: '#8B5CF6' },
    'E330':  { name: '구연산', desc: '레몬의 신맛 성분, 산도 조절', role: '산도조절제', color: '#8B5CF6' },
    'E331':  { name: '구연산나트륨', desc: '신맛 완충 및 산도 조절', role: '산도조절제', color: '#8B5CF6' },
    'E339':  { name: '인산나트륨', desc: '면의 식감 개선, 수분 유지', role: '품질개량제', color: '#EC4899' },
    'E341':  { name: '인산칼슘', desc: '칼슘 보충 및 식감 개선', role: '품질개량제', color: '#EC4899' },

    'E401':  { name: '알긴산나트륨', desc: '해조류 유래 증점제', role: '증점제', color: '#14B8A6' },
    'E406':  { name: '한천', desc: '해조류 유래 겔화제', role: '겔화제', color: '#14B8A6' },
    'E407':  { name: '카라기난', desc: '해조류 유래 겔화제·증점제', role: '겔화제', color: '#14B8A6' },
    'E410':  { name: '로커스트빈검', desc: '콩과 식물 유래 증점제', role: '증점제', color: '#14B8A6' },
    'E412':  { name: '구아검', desc: '콩과 식물 유래 증점제·안정제', role: '증점제', color: '#14B8A6' },
    'E414':  { name: '아라비아검', desc: '아카시아 유래 유화·안정제', role: '안정제', color: '#14B8A6' },
    'E415':  { name: '잔탄검', desc: '미생물 발효로 만든 증점제', role: '증점제', color: '#14B8A6' },
    'E418':  { name: '젤란검', desc: '미생물 유래 겔화제', role: '겔화제', color: '#14B8A6' },
    'E420':  { name: '솔비톨', desc: '설탕 대체 감미료, 보습제', role: '감미료', color: '#F472B6' },
    'E422':  { name: '글리세롤', desc: '보습제 및 감미료', role: '보습제', color: '#F472B6' },
    'E428':  { name: '젤라틴', desc: '동물 유래 겔화제', role: '겔화제', color: '#14B8A6' },
    'E450':  { name: '피로인산염', desc: '팽창제·유화제', role: '팽창제', color: '#F97316' },
    'E460':  { name: '셀룰로스', desc: '식물 섬유소, 안정제', role: '안정제', color: '#14B8A6' },
    'E461':  { name: '메틸셀룰로스', desc: '식물 유래 증점제·유화제', role: '증점제', color: '#14B8A6' },
    'E464':  { name: '히드록시프로필메틸셀룰로스', desc: '코팅제·증점제', role: '증점제', color: '#14B8A6' },
    'E466':  { name: '카르복시메틸셀룰로스', desc: '증점제·안정제', role: '증점제', color: '#14B8A6' },
    'E471':  { name: '모노·디글리세리드', desc: '지방산 유래 유화제', role: '유화제', color: '#3B82F6' },
    'E473':  { name: '자당지방산에스터', desc: '유화제·안정제', role: '유화제', color: '#3B82F6' },
    'E475':  { name: '폴리글리세롤에스터', desc: '유화제', role: '유화제', color: '#3B82F6' },

    'E500':  { name: '탄산나트륨', desc: '베이킹소다, 팽창·산도 조절', role: '팽창제', color: '#F97316' },
    'E501':  { name: '탄산칼륨', desc: '팽창제·산도 조절', role: '팽창제', color: '#F97316' },
    'E502':  { name: '탄산칼슘', desc: '칼슘 보충·산도 조절', role: '산도조절제', color: '#8B5CF6' },
    'E503':  { name: '탄산암모늄', desc: '과자·빵 팽창제', role: '팽창제', color: '#F97316' },
    'E511':  { name: '염화마그네슘', desc: '두부 응고제, 간수', role: '응고제', color: '#6366F1' },
    'E516':  { name: '황산칼슘', desc: '두부 응고제·안정제', role: '응고제', color: '#6366F1' },
    'E551':  { name: '이산화규소', desc: '분말 뭉침 방지제', role: '고결방지제', color: '#6B7280' },
    'E575':  { name: '글루코노델타락톤', desc: '두부 응고·산도 조절', role: '응고제', color: '#6366F1' },

    'E621':  { name: 'MSG (글루탐산나트륨)', desc: '감칠맛의 핵심 조미료', role: '감미증진제', color: '#EF4444' },
    'E627':  { name: '구아닐산나트륨', desc: 'MSG와 함께 감칠맛 시너지', role: '감미증진제', color: '#EF4444' },
    'E631':  { name: '이노신산나트륨', desc: 'MSG와 함께 감칠맛 시너지', role: '감미증진제', color: '#EF4444' },
    'E635':  { name: '리보뉴클레오티드나트륨', desc: 'E627+E631 혼합, 강력한 감칠맛', role: '감미증진제', color: '#EF4444' },
    'E640':  { name: '글리신', desc: '아미노산, 감미료·조미료', role: '감미증진제', color: '#EF4444' },

    'E950':  { name: '아세설팜칼륨', desc: '설탕의 200배 단맛 인공감미료', role: '감미료', color: '#F472B6' },
    'E955':  { name: '수크랄로스', desc: '설탕의 600배 단맛 인공감미료', role: '감미료', color: '#F472B6' },
    'E960':  { name: '스테비올배당체', desc: '스테비아 유래 천연 감미료', role: '감미료', color: '#F472B6' },
    'E968':  { name: '에리스리톨', desc: '칼로리 없는 천연 감미료', role: '감미료', color: '#F472B6' },

    'E1100': { name: '아밀라아제', desc: '전분 분해 효소', role: '효소', color: '#A855F7' },
    'E1101': { name: '프로테아제', desc: '단백질 분해 효소', role: '효소', color: '#A855F7' },
    'E1200': { name: '폴리덱스트로스', desc: '식이섬유 보충·증량제', role: '증량제', color: '#6B7280' },
    'E1400': { name: '덱스트린', desc: '전분 변성 증점제', role: '변성전분', color: '#78716C' },
    'E1404': { name: '산화전분', desc: '변성 전분', role: '변성전분', color: '#78716C' },
    'E1412': { name: '인산이전분', desc: '변성 전분 (식감 개선)', role: '변성전분', color: '#78716C' },
    'E1420': { name: '초산전분', desc: '변성 전분', role: '변성전분', color: '#78716C' },
    'E1442': { name: '히드록시프로필인산이전분', desc: '변성 전분 (냉동 안정)', role: '변성전분', color: '#78716C' },
    'E1510': { name: '에탄올', desc: '알코올, 용매·보존료', role: '용매', color: '#6B7280' },

    'E170':  { name: '탄산칼슘', desc: '칼슘 보충·백색 착색료', role: '산도조절제', color: '#8B5CF6' },
    'E307':  { name: '알파-토코페롤', desc: '비타민 E, 산화 방지', role: '산화방지제', color: '#10B981' },
    'E319':  { name: 'TBHQ', desc: '유지류 산화 방지제', role: '산화방지제', color: '#10B981' },
    'E320':  { name: 'BHA', desc: '합성 산화방지제', role: '산화방지제', color: '#10B981' },
    'E338':  { name: '인산', desc: '콜라의 산도 조절 (톡 쏘는 맛)', role: '산도조절제', color: '#8B5CF6' },
    'E433':  { name: '폴리소르베이트 80', desc: '유화제', role: '유화제', color: '#3B82F6' },
    'E435':  { name: '폴리소르베이트 60', desc: '유화제', role: '유화제', color: '#3B82F6' },
    'E451':  { name: '트리폴리인산염', desc: '면 식감 개선, 보수력 증가', role: '품질개량제', color: '#EC4899' },
    'E452':  { name: '폴리인산염', desc: '보수력·식감 개선', role: '품질개량제', color: '#EC4899' },
    'E469':  { name: '효소처리카르복시메틸셀룰로스', desc: '증점제·안정제', role: '증점제', color: '#14B8A6' },
    'E476':  { name: 'PGPR', desc: '초콜릿 유동성 개선 유화제', role: '유화제', color: '#3B82F6' },
    'E492':  { name: '소르비탄트리스테아레이트', desc: '유화제', role: '유화제', color: '#3B82F6' },
    'E570':  { name: '스테아르산', desc: '고체 지방산, 이형제', role: '이형제', color: '#6B7280' },
    'E620':  { name: '글루탐산', desc: 'MSG의 원형, 감칠맛 성분', role: '감미증진제', color: '#EF4444' },
    'E636':  { name: '말톨', desc: '캐러멜 향미 증진', role: '감미증진제', color: '#EF4444' },
    'E637':  { name: '에틸말톨', desc: '달콤한 향미 증진제', role: '감미증진제', color: '#EF4444' },
    'E951':  { name: '아스파탐', desc: '설탕의 200배 단맛 인공감미료', role: '감미료', color: '#F472B6' },
    'E965':  { name: '말티톨', desc: '설탕 대체 감미료 (당알코올)', role: '감미료', color: '#F472B6' },

    'E250':  { name: '아질산나트륨', desc: '육가공품 발색·보존료 (햄·소시지)', role: '보존료', color: '#6B7280' },
    'E316':  { name: '에리소르빈산나트륨', desc: '육가공품 산화방지제', role: '산화방지제', color: '#10B981' },
    'E385':  { name: 'EDTA칼슘나트륨', desc: '금속이온 제거, 변색 방지', role: '산화방지제', color: '#10B981' },
    'E440':  { name: '펙틴', desc: '과일 유래 겔화제 (잼·젤리)', role: '겔화제', color: '#14B8A6' },
    'E903':  { name: '카르나우바왁스', desc: '과자·사탕 코팅 광택제', role: '광택제', color: '#6B7280' }
};

/* ── 제품 데이터 ── */
var FOOD_PRODUCTS = [
    {
        name: '불닭볶음면',
        brand: '삼양',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/107/311/0502/front_en.316.400.jpg',
        ingredients: ['밀가루','팜유','전분','설탕','간장','고춧가루','마늘','양파','닭고기 추출물','참기름'],
        additives: ['E101','E160c','E306','E322','E412','E422','E475','E500','E501','E621','E627','E635','E960']
    },
    {
        name: '신라면',
        brand: '농심',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/104/315/0620/front_en.182.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','고춧가루','쇠고기','마늘','양파','후추','파'],
        additives: ['E101','E306','E322','E339','E500','E501','E621','E627','E631']
    },
    {
        name: '안성탕면',
        brand: '농심',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/104/315/7735/front_en.23.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','된장','고춧가루','마늘','양파','쇠고기','파'],
        additives: ['E101','E150c','E306','E322','E339','E412','E500','E501','E627','E631']
    },
    {
        name: '불닭 3배 매운맛',
        brand: '삼양',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/107/311/4548/front_en.31.400.jpg',
        ingredients: ['밀가루','팜유','전분','설탕','간장','고춧가루','마늘','양파','참기름','깨'],
        additives: ['E160c','E322','E330','E339','E412','E500','E501','E621']
    },
    {
        name: '메로나',
        brand: '빙그레',
        category: 'ice',
        image: 'https://images.openfoodfacts.org/images/products/880/106/101/0089/front_en.3.400.jpg',
        ingredients: ['물','설탕','탈지분유','멜론 농축액','포도당','식물성 유지'],
        additives: ['E407','E410','E412','E415','E1200']
    },
    {
        name: '비비고 만두',
        brand: 'CJ',
        category: 'frozen',
        image: 'https://images.openfoodfacts.org/images/products/880/100/419/7018/front_en.11.400.jpg',
        ingredients: ['밀가루','돼지고기','배추','두부','부추','양파','당면','마늘','생강','참기름'],
        additives: ['E300','E401','E461','E627','E631','E1442']
    },
    {
        name: '비비고 김스낵',
        brand: 'CJ',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/880/100/776/1503/front_fr.31.400.jpg',
        ingredients: ['김','현미유','참기름','소금','설탕','올리고당'],
        additives: ['E627','E631']
    },
    {
        name: '곤약젤리',
        brand: 'Jelly B.',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/880/407/450/0785/front_en.17.400.jpg',
        ingredients: ['물','곤약분말','과일농축액','설탕','식이섬유'],
        additives: ['E100','E327','E330','E331','E407','E410','E415','E418','E950','E955','E968']
    },
    {
        name: '코피코 커피사탕',
        brand: 'Kopiko',
        category: 'candy',
        image: 'https://images.openfoodfacts.org/images/products/888/600/120/0197/front_en.26.400.jpg',
        ingredients: ['설탕','포도당','커피 추출물','버터','소금'],
        additives: ['E150d','E322']
    },
    {
        name: '밀키스 제로',
        brand: '롯데',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','탄산가스','탈지분유','유청분말','바닐라향'],
        additives: ['E270','E290','E330','E955']
    },
    {
        name: '칸타타 아이스 카라멜마키아토',
        brand: '롯데',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','우유','커피 추출액','설탕','카라멜 시럽'],
        additives: ['E473','E500','E950','E955']
    },
    {
        name: '종가 김치',
        brand: '종가',
        category: 'side',
        image: '',
        ingredients: ['배추','무','고춧가루','마늘','생강','젓갈','소금','파'],
        additives: ['E420','E621']
    },
    {
        name: '비비고 김치',
        brand: 'CJ',
        category: 'side',
        image: '',
        ingredients: ['배추','무','고춧가루','마늘','생강','멸치액젓','소금','파','양파'],
        additives: ['E327','E330','E415','E420','E575','E621']
    },
    {
        name: '오뚜기 카레 (순한맛)',
        brand: '오뚜기',
        category: 'sauce',
        image: '',
        ingredients: ['밀가루','팜유','소금','카레분말','양파','마늘','강황','생강','후추'],
        additives: ['E500','E501','E1400']
    },
    {
        name: '떡볶이 (요뽀끼)',
        brand: '영풍',
        category: 'snack',
        image: '',
        ingredients: ['쌀','고추장','설탕','물엿','간장','고춧가루','마늘','양파'],
        additives: ['E160c','E330','E339','E415','E450','E500','E501','E621','E635']
    },
    {
        name: '짤떡 불닭맛',
        brand: '삼양',
        category: 'snack',
        image: '',
        ingredients: ['쌀','밀가루','설탕','팜유','간장','고춧가루','마늘','양파'],
        additives: ['E160c','E500','E503','E621']
    },
    {
        name: '고추장 (사조)',
        brand: '사조',
        category: 'sauce',
        image: '',
        ingredients: ['찹쌀','고춧가루','소금','메주','물엿','대두'],
        additives: ['E635','E1510']
    },
    {
        name: '요뽀끼 검은콩소스',
        brand: '영풍',
        category: 'sauce',
        image: '',
        ingredients: ['쌀','검은콩','설탕','간장','물엿','마늘','양파','참기름'],
        additives: ['E150a','E150c','E150d','E306','E330','E339','E341','E450','E500','E501','E621','E635']
    },
    {
        name: '스파클링 수박맛',
        brand: 'SFC',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','설탕','수박농축액','탄산가스'],
        additives: ['E129','E211','E290','E296','E330','E331','E955']
    },
    // ── 추가 제품 (Open Food Facts 2차 추출) ──
    {
        name: '김치라면',
        brand: '농심',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/104/315/7742/front_en.176.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','김치분말','고춧가루','마늘','양파','쇠고기','파'],
        additives: ['E101','E150c','E306','E322','E330','E339','E500','E501','E621','E627','E631']
    },
    {
        name: '짜파게티',
        brand: '농심',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/104/315/7728/front_en.120.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','춘장','양파','설탕','완두콩','당근','감자','올리브유'],
        additives: ['E101','E306','E322','E339','E500','E501','E621','E627','E631']
    },
    {
        name: '순라면 (채식)',
        brand: '농심',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/104/302/2705/front_en.116.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','양파','마늘','배추','표고버섯','고춧가루'],
        additives: ['E101','E306','E322','E330','E339','E500','E501','E627','E631']
    },
    {
        name: '신라면 블랙',
        brand: '농심',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/104/306/0226/front_en.26.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','쇠고기','마늘','양파','고춧가루','파','후추'],
        additives: ['E101','E306','E322','E339','E500','E501','E621','E627','E631']
    },
    {
        name: '너구리',
        brand: '농심',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/104/315/7773/front_fr.27.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','다시마','마늘','양파','쇠고기','고춧가루','파'],
        additives: ['E101','E322','E339','E420','E500','E501','E627','E631']
    },
    {
        name: '짬뽕라면',
        brand: '농심',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/104/315/7759/front_en.12.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','고춧가루','양파','마늘','오징어','홍합','배추'],
        additives: ['E101','E150c','E306','E322','E339','E500','E501','E551','E627','E631']
    },
    {
        name: '불닭 카르보나라',
        brand: '삼양',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/107/311/6467/front_en.69.400.jpg',
        ingredients: ['밀가루','팜유','전분','설탕','크림분말','치즈분말','간장','마늘','양파','파슬리'],
        additives: ['E101','E160c','E270','E306','E322','E330','E339','E341','E412','E422','E500','E501','E551','E621','E627','E631','E635','E960']
    },
    {
        name: '불닭 치즈맛',
        brand: '삼양',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/107/311/6474/front_en.79.400.jpg',
        ingredients: ['밀가루','팜유','전분','설탕','치즈분말','간장','고춧가루','마늘','양파','참기름'],
        additives: ['E101','E160c','E270','E306','E322','E330','E339','E412','E422','E500','E501','E551','E627','E631','E635']
    },
    {
        name: '불닭 짜장맛',
        brand: '삼양',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/107/311/3947/front_en.93.400.jpg',
        ingredients: ['밀가루','팜유','전분','설탕','춘장','간장','양파','마늘','감자','고춧가루'],
        additives: ['E150c','E160c','E322','E330','E339','E412','E422','E450','E500','E501','E635']
    },
    {
        name: '콰트로치즈 불닭',
        brand: '삼양',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/107/311/5088/front_en.42.400.jpg',
        ingredients: ['밀가루','팜유','전분','치즈분말','모짜렐라','체다치즈','고다치즈','크림','마늘'],
        additives: ['E101','E160c','E412','E422','E501','E621']
    },
    {
        name: '감자라면',
        brand: '삼양',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/458/035/229/0121/front_en.19.400.jpg',
        ingredients: ['밀가루','팜유','감자플레이크','전분','소금','설탕','마늘','양파','후추'],
        additives: ['E322','E330','E339','E412','E501','E502','E621','E635']
    },
    {
        name: '오뚜기 김치라면',
        brand: '오뚜기',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/104/552/1312/front_en.47.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','김치분말','고춧가루','마늘','양파','파','쇠고기'],
        additives: ['E150a','E296','E330','E412','E451','E501','E621','E627','E631']
    },
    {
        name: '진라면',
        brand: '오뚜기',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/064/517/557/1636/front_en.22.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','쇠고기','마늘','양파','고춧가루','파','후추'],
        additives: ['E170','E422','E450','E451','E500']
    },
    {
        name: '오뚜기 치즈라면',
        brand: '오뚜기',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/880/104/552/4696/front_en.17.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','치즈분말','양파','마늘','고춧가루'],
        additives: ['E296','E412','E451','E501','E627','E631']
    },
    {
        name: '베이징 짜장라면',
        brand: '오뚜기',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/064/517/555/0099/front_en.17.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','춘장','양파','돼지고기','설탕','감자','당근','호박'],
        additives: ['E101','E170','E450','E451','E452','E500','E621','E627','E631']
    },
    {
        name: '오뚜기 참깨라면',
        brand: '오뚜기',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/064/517/552/5196/front_en.3.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','소금','참깨','마늘','양파','쇠고기','파','후추'],
        additives: ['E322','E412','E420','E422','E452','E501','E570']
    },
    {
        name: '코코면',
        brand: '팔도',
        category: 'ramen',
        image: 'https://images.openfoodfacts.org/images/products/064/843/610/0699/front_en.33.400.jpg',
        ingredients: ['밀가루','팜유','감자전분','코코넛밀크','설탕','소금','마늘','양파','고춧가루'],
        additives: ['E101','E412']
    },
    {
        name: '꼬북칩 스위트콘',
        brand: '오리온',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/880/111/798/3802/front_en.18.400.jpg',
        ingredients: ['밀가루','옥수수가루','식물성유지','설탕','소금','쌀가루','전분'],
        additives: ['E100','E270','E327','E330','E500','E551','E621','E635','E955','E960']
    },
    {
        name: '꼬북칩 김맛',
        brand: '오리온',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/880/111/799/0404/front_en.8.400.jpg',
        ingredients: ['밀가루','식물성유지','쌀가루','김','소금','설탕','전분'],
        additives: ['E341','E500','E621','E635','E951']
    },
    {
        name: '예감 오리지널',
        brand: '오리온',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/880/111/728/2608/front_en.7.400.jpg',
        ingredients: ['감자','식물성유지','전분','소금','설탕','양파','마늘'],
        additives: ['E307','E322','E330','E341','E469','E500','E551','E620','E636','E637']
    },
    {
        name: '빼빼로 오리지널',
        brand: '롯데',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/880/106/226/7675/front_en.30.400.jpg',
        ingredients: ['밀가루','설탕','카카오매스','코코아버터','식물성유지','전지분유','소금'],
        additives: ['E306','E322','E500','E503','E570']
    },
    {
        name: '빼빼로 아몬드',
        brand: '롯데',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/880/106/226/7712/front_de.45.400.jpg',
        ingredients: ['밀가루','설탕','아몬드','카카오매스','코코아버터','식물성유지','전지분유','소금'],
        additives: ['E223','E322','E339','E422','E435','E476','E500','E503','E570']
    },
    {
        name: '빼빼로 화이트쿠키',
        brand: '롯데',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/880/106/263/6358/front_en.86.400.jpg',
        ingredients: ['밀가루','설탕','식물성유지','코코아분말','전지분유','쿠키크런치','소금'],
        additives: ['E306','E322','E476','E500','E503']
    },
    {
        name: '칸쵸',
        brand: '롯데',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/880/106/214/4815/front_en.17.400.jpg',
        ingredients: ['밀가루','설탕','식물성유지','코코아분말','전지분유','카카오매스','소금','계란'],
        additives: ['E306','E322','E422','E500','E570','E1101']
    },
    {
        name: '양파링',
        brand: '농심',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/880/104/321/6135/front_en.3.400.jpg',
        ingredients: ['밀가루','식물성유지','양파분말','설탕','소금','전분'],
        additives: ['E101','E627','E631']
    },
    {
        name: '자색고구마칩',
        brand: 'No Brand',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/208/768/597/9249/front_en.8.400.jpg',
        ingredients: ['자색고구마','식물성유지','설탕','소금'],
        additives: ['E320','E322','E471']
    },
    {
        name: '코카콜라',
        brand: 'Coca-Cola',
        category: 'beverage',
        image: 'https://images.openfoodfacts.org/images/products/544/900/000/0439/front_en.292.400.jpg',
        ingredients: ['정제수','설탕','탄산가스','카페인'],
        additives: ['E150d','E338']
    },
    {
        name: '코카콜라 제로',
        brand: 'Coca-Cola',
        category: 'beverage',
        image: 'https://images.openfoodfacts.org/images/products/500/011/261/1878/front_fr.192.400.jpg',
        ingredients: ['정제수','탄산가스','카페인'],
        additives: ['E150d','E331','E338','E950','E951']
    },
    {
        name: '포카리스웨트',
        brand: 'Pocari Sweat',
        category: 'beverage',
        image: 'https://images.openfoodfacts.org/images/products/899/703/560/0041/front_en.24.400.jpg',
        ingredients: ['정제수','설탕','포도당','소금','염화칼륨'],
        additives: ['E296','E330','E331','E575']
    },
    {
        name: '바나나맛우유',
        brand: '빙그레',
        category: 'beverage',
        image: 'https://images.openfoodfacts.org/images/products/076/982/822/1591/front_en.64.400.jpg',
        ingredients: ['원유','정제수','설탕','바나나농축액','탈지분유'],
        additives: ['E407','E412','E471']
    },
    {
        name: '메로나 바나나맛',
        brand: '빙그레',
        category: 'ice',
        image: 'https://images.openfoodfacts.org/images/products/880/110/494/6339/front_en.5.400.jpg',
        ingredients: ['물','설탕','탈지분유','바나나농축액','포도당','식물성유지'],
        additives: ['E407','E410','E412','E433','E466','E1200']
    },
    {
        name: '자일리톨 껌',
        brand: '롯데',
        category: 'candy',
        image: '',
        ingredients: ['자일리톨','식물성유지','껌베이스','향료'],
        additives: ['E341','E414','E951','E965']
    },
    {
        name: '초코파이 (오리지널)',
        brand: '오리온',
        category: 'snack',
        image: 'https://images.openfoodfacts.org/images/products/460/708/435/1354/front_en.47.400.jpg',
        ingredients: ['밀가루','설탕','마시멜로','카카오매스','식물성유지','코코아분말','계란','물엿'],
        additives: ['E319','E322','E330','E341','E415','E492','E500','E503']
    },
    // ── 카테고리 균형 보강 ──
    {
        name: '스프라이트',
        brand: 'Coca-Cola',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','설탕','탄산가스'],
        additives: ['E290','E330','E331']
    },
    {
        name: '환타 오렌지',
        brand: 'Coca-Cola',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','설탕','오렌지농축액','탄산가스'],
        additives: ['E160c','E290','E330','E331','E414']
    },
    {
        name: '칠성사이다',
        brand: '롯데',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','설탕','탄산가스'],
        additives: ['E290','E330']
    },
    {
        name: '칠성사이다 제로',
        brand: '롯데',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','탄산가스'],
        additives: ['E290','E330','E950','E951','E955']
    },
    {
        name: '데자와 망고',
        brand: '롯데',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','설탕','망고농축액','탈지분유'],
        additives: ['E330','E331','E407','E412','E471']
    },
    {
        name: '비타500',
        brand: '광동',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','포도당','벌꿀','로얄젤리','타우린'],
        additives: ['E300','E330','E331']
    },
    {
        name: '핫식스',
        brand: '롯데',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','설탕','포도당','타우린','카페인','과라나추출물'],
        additives: ['E290','E296','E300','E330','E331']
    },
    {
        name: '새우깡',
        brand: '농심',
        category: 'snack',
        image: '',
        ingredients: ['밀가루','식물성유지','새우','소금','설탕','전분'],
        additives: ['E101','E627','E631']
    },
    {
        name: '포카칩 오리지널',
        brand: '오리온',
        category: 'snack',
        image: '',
        ingredients: ['감자','식물성유지','소금','설탕'],
        additives: ['E307','E330']
    },
    {
        name: '프링글스 오리지널',
        brand: 'Pringles',
        category: 'snack',
        image: '',
        ingredients: ['감자플레이크','식물성유지','밀전분','쌀가루','소금','설탕'],
        additives: ['E471']
    },
    {
        name: '허니버터칩',
        brand: '해태',
        category: 'snack',
        image: '',
        ingredients: ['감자','식물성유지','설탕','버터시즈닝','소금','꿀분말'],
        additives: ['E270','E322','E330','E627','E631']
    },
    {
        name: '오!감자',
        brand: '오리온',
        category: 'snack',
        image: '',
        ingredients: ['감자','식물성유지','전분','소금','설탕','양파분말'],
        additives: ['E307','E330','E551','E621','E635']
    },
    {
        name: '바나나킥',
        brand: '농심',
        category: 'snack',
        image: '',
        ingredients: ['옥수수가루','식물성유지','설탕','소금','바나나분말','전지분유'],
        additives: ['E322','E627','E631']
    },
    {
        name: '고래밥',
        brand: '오리온',
        category: 'snack',
        image: '',
        ingredients: ['밀가루','식물성유지','설탕','소금','전분','양파분말'],
        additives: ['E307','E322','E330','E621','E635']
    },
    {
        name: '칙촉',
        brand: '롯데',
        category: 'snack',
        image: '',
        ingredients: ['밀가루','설탕','식물성유지','초콜릿칩','계란','버터','소금'],
        additives: ['E322','E500','E503']
    },
    {
        name: '누텔라',
        brand: 'Ferrero',
        category: 'sauce',
        image: '',
        ingredients: ['설탕','팜유','헤이즐넛','코코아분말','탈지분유','바닐린'],
        additives: ['E322','E306']
    },
    {
        name: '오뚜기 케첩',
        brand: '오뚜기',
        category: 'sauce',
        image: '',
        ingredients: ['토마토페이스트','설탕','식초','소금','양파','마늘'],
        additives: ['E330','E415']
    },
    {
        name: '오뚜기 마요네즈',
        brand: '오뚜기',
        category: 'sauce',
        image: '',
        ingredients: ['식용유','계란','식초','설탕','소금','겨자'],
        additives: ['E270','E385','E415']
    },
    {
        name: '청정원 쌈장',
        brand: '청정원',
        category: 'sauce',
        image: '',
        ingredients: ['된장','고추장','설탕','마늘','양파','참기름','깨'],
        additives: ['E621','E627','E631']
    },
    {
        name: '비비고 불고기양념',
        brand: 'CJ',
        category: 'sauce',
        image: '',
        ingredients: ['간장','설탕','배농축액','마늘','양파','참기름','후추','생강'],
        additives: ['E330','E415','E621','E635','E1442']
    },
    {
        name: '서울우유 딸기우유',
        brand: '서울우유',
        category: 'dairy',
        image: '',
        ingredients: ['원유','정제수','설탕','딸기농축액'],
        additives: ['E407','E412','E471','E160c']
    },
    {
        name: '매일 바이오 요거트',
        brand: '매일',
        category: 'dairy',
        image: '',
        ingredients: ['원유','탈지분유','설탕','유산균'],
        additives: ['E330','E407','E412','E440']
    },
    {
        name: '덴마크 드링킹요거트',
        brand: '동원',
        category: 'dairy',
        image: '',
        ingredients: ['원유','설탕','탈지분유','과일농축액','유산균'],
        additives: ['E330','E331','E407','E412','E466']
    },
    {
        name: '서울우유 체다치즈',
        brand: '서울우유',
        category: 'dairy',
        image: '',
        ingredients: ['자연치즈','체다치즈','버터','탈지분유','소금'],
        additives: ['E331','E339','E407','E452']
    },
    {
        name: '하겐다즈 바닐라',
        brand: 'Häagen-Dazs',
        category: 'ice',
        image: '',
        ingredients: ['크림','탈지분유','설탕','계란노른자','바닐라 추출물'],
        additives: []
    },
    {
        name: '월드콘 바닐라',
        brand: '롯데',
        category: 'ice',
        image: '',
        ingredients: ['원유','설탕','밀가루','식물성유지','코코아분말','땅콩'],
        additives: ['E322','E407','E410','E412','E471','E500']
    },
    {
        name: '투게더',
        brand: '빙그레',
        category: 'ice',
        image: '',
        ingredients: ['원유','설탕','탈지분유','식물성유지','바닐라향'],
        additives: ['E407','E410','E412','E471']
    },
    {
        name: '쿨피스',
        brand: '롯데',
        category: 'beverage',
        image: '',
        ingredients: ['정제수','설탕','탈지분유','유산균발효액'],
        additives: ['E270','E330','E331']
    },
    {
        name: '비비고 왕교자',
        brand: 'CJ',
        category: 'frozen',
        image: '',
        ingredients: ['밀가루','돼지고기','배추','부추','양파','두부','당면','마늘','생강'],
        additives: ['E300','E401','E621','E627','E631','E1442']
    },
    {
        name: '풀무원 얇은피 만두',
        brand: '풀무원',
        category: 'frozen',
        image: '',
        ingredients: ['밀가루','돼지고기','양배추','부추','두부','양파','마늘','참기름'],
        additives: ['E300','E330','E412','E621']
    },
    {
        name: '동원 참치캔 (라이트스탠다드)',
        brand: '동원',
        category: 'side',
        image: '',
        ingredients: ['참치','정제수','식물성유지','소금'],
        additives: ['E412','E451']
    },
    {
        name: '스팸 클래식',
        brand: 'CJ',
        category: 'side',
        image: '',
        ingredients: ['돼지고기','물','소금','감자전분','설탕'],
        additives: ['E250','E316','E452']
    },
    {
        name: '뉴트리아 초코바',
        brand: '칸쵸',
        category: 'snack',
        image: '',
        ingredients: ['초콜릿','밀가루','설탕','식물성유지','땅콩','카카오매스'],
        additives: ['E306','E322','E422','E471','E500']
    },
    {
        name: '오예스',
        brand: '해태',
        category: 'snack',
        image: '',
        ingredients: ['밀가루','설탕','계란','카카오매스','크림','식물성유지','물엿'],
        additives: ['E322','E330','E415','E471','E500','E503']
    },
    {
        name: '몽쉘',
        brand: '롯데',
        category: 'snack',
        image: '',
        ingredients: ['밀가루','설탕','계란','카카오매스','크림','코코아버터','물엿'],
        additives: ['E322','E330','E339','E415','E471','E475','E500','E503']
    },
    {
        name: '츄파춥스',
        brand: 'Chupa Chups',
        category: 'candy',
        image: '',
        ingredients: ['설탕','물엿','과일농축액','향료'],
        additives: ['E270','E296','E330']
    },
    {
        name: '마이쮸',
        brand: '크라운',
        category: 'candy',
        image: '',
        ingredients: ['물엿','설탕','식물성유지','젤라틴','딸기농축액'],
        additives: ['E270','E322','E330','E428']
    },
    {
        name: '멘토스',
        brand: 'Mentos',
        category: 'candy',
        image: '',
        ingredients: ['설탕','물엿','전분','코코넛오일','향료'],
        additives: ['E330','E414','E428','E903']
    }
];

/* ── 카테고리 한글 매핑 ── */
var FOOD_CATEGORIES = {
    'ramen': '🍜 라면',
    'snack': '🍘 과자/간식',
    'candy': '🍬 사탕',
    'ice': '🍦 아이스크림',
    'beverage': '🥤 음료',
    'frozen': '🥟 냉동식품',
    'sauce': '🫙 소스/양념',
    'side': '🥬 반찬/통조림',
    'dairy': '🧀 유제품'
};

/* ── 역할별 한글 그룹 ── */
var ADDITIVE_ROLES = {
    '착색료': { icon: '🎨', desc: '음식에 색을 입히는 성분' },
    '보존료': { icon: '🛡️', desc: '세균 번식을 막아 유통기한을 늘리는 성분' },
    '산도조절제': { icon: '⚗️', desc: '산성·알칼리성을 조절하는 성분' },
    '산화방지제': { icon: '🔒', desc: '음식이 산화(변질)되는 것을 막는 성분' },
    '유화제': { icon: '🔄', desc: '물과 기름을 섞이게 하는 성분' },
    '증점제': { icon: '🫗', desc: '액체를 걸쭉하게 만드는 성분' },
    '겔화제': { icon: '🍮', desc: '젤리처럼 굳히는 성분' },
    '안정제': { icon: '⚖️', desc: '성분이 분리되지 않게 유지하는 성분' },
    '팽창제': { icon: '🎈', desc: '반죽을 부풀리는 성분' },
    '감미료': { icon: '🍯', desc: '단맛을 내는 성분' },
    '감미증진제': { icon: '🔥', desc: '감칠맛·풍미를 강화하는 성분' },
    '품질개량제': { icon: '✨', desc: '식감·품질을 개선하는 성분' },
    '응고제': { icon: '🧊', desc: '두부 등을 굳히는 성분' },
    '고결방지제': { icon: '🧂', desc: '분말이 뭉치지 않게 하는 성분' },
    '효소': { icon: '🧬', desc: '화학 반응을 촉진하는 단백질' },
    '변성전분': { icon: '🌾', desc: '전분을 가공하여 식감을 개선한 성분' },
    '증량제': { icon: '📦', desc: '부피를 늘리는 성분' },
    '보습제': { icon: '💧', desc: '수분을 유지시키는 성분' },
    '용매': { icon: '🧪', desc: '다른 성분을 녹이는 역할' },
    '탄산화제': { icon: '🫧', desc: '탄산(기포)을 만드는 성분' },
    '이형제': { icon: '🧈', desc: '틀에서 잘 떨어지게 하는 성분' },
    '광택제': { icon: '✨', desc: '표면에 광택을 내는 코팅 성분' }
};
