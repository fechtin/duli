import type { ContentLocale, RestaurantI18n, RestaurantTranslation } from "@/lib/types";

// Korea's 12 editorial restaurant picks, translated. Small enough to keep every locale in one
// file (the Vietnam set lives in four separate files only because it is far larger).

const en: Record<string, RestaurantTranslation> = {
  "kr-tosokchon": {
    name: "Tosokchon Samgyetang",
    address: "5 Jahamun-ro 5-gil, Jongno-gu (near Gyeongbokgung)",
    reasons: [
      "The most talked-about samgyetang house in Seoul, open since the 1980s",
      "Right beside Gyeongbokgung — slots neatly into a morning of sightseeing",
      "Long queue but fast turnover; typically 15–30 minutes",
    ],
  },
  "kr-sindang-tteokbokki-town": {
    name: "Sindang Tteokbokki Town",
    address: "Sindang-dong, Jung-gu",
    reasons: [
      "Where gochujang tteokbokki was created in the 1950s",
      "A whole street cooking one dish — easy to compare houses",
      "Cooked at your table; add noodles and fish cake as you like",
    ],
  },
  "kr-gonghwachun": {
    name: "Gonghwachun (Chinatown)",
    address: "43 Chinatown-ro, Jung-gu, Incheon",
    reasons: [
      "Standing where jjajangmyeon was invented in the late 19th century",
      "The Jjajangmyeon Museum is next door — pair them in one visit",
      "Minutes from Incheon station, easy as a day trip from Seoul",
    ],
  },
  "kr-chuncheon-myeongdong-dakgalbi": {
    name: "Chuncheon Myeongdong Dakgalbi Street",
    address: "Myeongdong-gil, Chuncheon",
    reasons: [
      "A whole street of dakgalbi, where the dish made its name in the 1960s",
      "Stir-fried at your table and finished with fried rice in the sauce",
      "Just over an hour from Seoul on the ITX train",
    ],
  },
  "kr-sungsimdang": {
    name: "Sungsimdang (main store)",
    address: "15 Daejong-ro 480beon-gil, Jung-gu, Daejeon",
    reasons: [
      "Open since 1956; the bakery that made Daejeon the 'bread city'",
      "Twigim-soboro and the cream pastry are the two to try",
      "Ten minutes from Daejeon station — ideal for a KTX stopover",
    ],
  },
  "kr-gogung-jeonju": {
    name: "Gogung (Jeonju Hanok Village)",
    address: "63 Jeonjugaeksa 3-gil, Wansan-gu, Jeonju",
    reasons: [
      "Bibimbap in a brass bowl, rice cooked in beef stock, the Jeonju way",
      "Inside the hanok village, walkable to everything",
      "Vegetarian and non-spicy versions available for visitors",
    ],
  },
  "kr-ssangdungi-dwaeji-gukbap": {
    name: "Seomyeon Pork Soup Rice Street",
    address: "Seomyeon, Busanjin-gu, Busan",
    reasons: [
      "The densest cluster of long-running dwaeji-gukbap houses in Busan",
      "Many open around the clock — the classic local hangover cure",
      "Salted shrimp and chives on every table so you season it yourself",
    ],
  },
  "kr-samjin-eomuk": {
    name: "Samjin Eomuk (Yeongdo)",
    address: "36 Taejong-ro 99beon-gil, Yeongdo-gu, Busan",
    reasons: [
      "Korea's oldest fish cake maker, in business since 1953",
      "A small museum and fish-cake making classes at the factory",
      "Many varieties to eat hot on the spot or take away",
    ],
  },
  "kr-andong-jjimdak-alley": {
    name: "Andong Old Market Jjimdak Alley",
    address: "Andong Gu Market, Andong",
    reasons: [
      "The birthplace of jjimdak, a whole row of shops in the old market",
      "One pan feeds three — good for groups",
      "Fits neatly with Hahoe village and Dosan Seowon in one day",
    ],
  },
  "kr-jeju-black-pork-street": {
    name: "Jeju Black Pork Street (Geonip-dong)",
    address: "Geonip-dong, Jeju City",
    reasons: [
      "A row of specialists in native black pork, thick-cut over charcoal",
      "Dipped in melchijeot anchovy sauce — the Jeju way of eating it",
      "Near the port and airport, easy for your first night on the island",
    ],
  },
  "kr-tongyeong-jungang-market": {
    name: "Tongyeong Jungang Market",
    address: "12 Tongyeonghaean-ro, Tongyeong",
    reasons: [
      "Oysters from Tongyeong bay, Korea's largest oyster-farming area",
      "Buy them fresh at a stall and eat at the cooking counters beside it",
      "Right below the Dongpirang mural village",
    ],
  },
  "kr-anjirang-gopchang": {
    name: "Anjirang Grilled Intestine Street",
    address: "Anjirang-dong, Nam-gu, Daegu",
    reasons: [
      "More than 50 shops on one street, grilling until dawn",
      "Far cheaper than Seoul for the same quality",
      "The most characteristic drinking street in Daegu",
    ],
  },
};

const ko: Record<string, RestaurantTranslation> = {
  "kr-tosokchon": {
    name: "토속촌 삼계탕",
    address: "서울 종로구 자하문로5길 5 (경복궁 인근)",
    reasons: ["1980년대부터 이어온 서울에서 가장 유명한 삼계탕집", "경복궁 바로 옆이라 오전 관람과 묶기 좋다", "줄은 길지만 회전이 빨라 보통 15~30분"],
  },
  "kr-sindang-tteokbokki-town": {
    name: "신당동 떡볶이 골목",
    address: "서울 중구 신당동",
    reasons: ["1950년대 고추장 떡볶이가 태어난 곳", "한 골목에서 같은 음식을 비교해 먹을 수 있다", "테이블에서 직접 끓이고 사리와 어묵을 추가할 수 있다"],
  },
  "kr-gonghwachun": {
    name: "공화춘 (차이나타운)",
    address: "인천 중구 차이나타운로 43",
    reasons: ["19세기 말 짜장면이 탄생한 자리", "바로 옆 짜장면박물관과 함께 보기 좋다", "인천역에서 도보 몇 분, 서울 당일치기로 충분"],
  },
  "kr-chuncheon-myeongdong-dakgalbi": {
    name: "춘천 명동 닭갈비 골목",
    address: "강원 춘천시 명동길",
    reasons: ["1960년대 닭갈비가 자리 잡은 골목 전체", "테이블에서 볶아 마지막에 밥까지 볶아 먹는다", "서울에서 ITX로 한 시간 남짓"],
  },
  "kr-sungsimdang": {
    name: "성심당 본점",
    address: "대전 중구 대종로480번길 15",
    reasons: ["1956년 문을 연, 대전을 '빵의 도시'로 만든 빵집", "튀김소보로와 생크림빵이 대표", "대전역에서 10분, KTX 경유 코스로 최적"],
  },
  "kr-gogung-jeonju": {
    name: "고궁 (전주한옥마을)",
    address: "전북 전주시 완산구 전주객사3길 63",
    reasons: ["놋그릇에 담고 사골로 지은 밥, 전주식 비빔밥", "한옥마을 안이라 도보 이동이 편하다", "채식과 덜 매운 메뉴도 준비되어 있다"],
  },
  "kr-ssangdungi-dwaeji-gukbap": {
    name: "서면 돼지국밥 골목",
    address: "부산 부산진구 서면",
    reasons: ["부산에서 오래된 돼지국밥집이 가장 많이 모인 곳", "24시간 영업하는 집이 많아 해장으로 제격", "새우젓과 부추가 상마다 있어 취향대로 간을 맞춘다"],
  },
  "kr-samjin-eomuk": {
    name: "삼진어묵 (영도)",
    address: "부산 영도구 태종로99번길 36",
    reasons: ["1953년부터 이어온 한국에서 가장 오래된 어묵 회사", "작은 박물관과 어묵 만들기 체험이 있다", "즉석에서 먹거나 포장하기도 편하다"],
  },
  "kr-andong-jjimdak-alley": {
    name: "안동 구시장 찜닭 골목",
    address: "경북 안동시 안동구시장",
    reasons: ["찜닭이 태어난 구시장의 골목 전체", "한 판이면 세 명이 먹어 단체 여행에 좋다", "하회마을, 도산서원과 하루에 묶기 좋다"],
  },
  "kr-jeju-black-pork-street": {
    name: "제주 흑돼지 거리 (건입동)",
    address: "제주시 건입동",
    reasons: ["두툼하게 썰어 숯불에 굽는 흑돼지 전문점 거리", "멜젓에 찍어 먹는 제주식 그대로", "항구와 공항이 가까워 제주 첫날 저녁에 좋다"],
  },
  "kr-tongyeong-jungang-market": {
    name: "통영 중앙시장",
    address: "경남 통영시 통영해안로 12",
    reasons: ["한국 최대 굴 양식지 통영 앞바다의 굴", "좌판에서 사서 옆 식당에서 바로 먹을 수 있다", "동피랑 벽화마을 바로 아래"],
  },
  "kr-anjirang-gopchang": {
    name: "안지랑 곱창 골목",
    address: "대구 남구 안지랑동",
    reasons: ["한 골목에 50곳이 넘는 가게가 새벽까지 굽는다", "같은 품질에 서울보다 훨씬 저렴하다", "가장 대구다운 술 골목"],
  },
};

const ja: Record<string, RestaurantTranslation> = {
  "kr-tosokchon": {
    name: "土俗村 参鶏湯",
    address: "ソウル鍾路区紫霞門路5ギル5（景福宮の近く）",
    reasons: ["ソウルでいちばん話題に上る参鶏湯の店で、1980年代から続いています", "景福宮のすぐ隣なので、午前の観光にそのまま組み込めます", "行列は長いですが回転が速く、待ち時間は15〜30分ほどです"],
  },
  "kr-sindang-tteokbokki-town": {
    name: "新堂洞トッポッキ横丁",
    address: "ソウル中区新堂洞",
    reasons: ["1950年代にコチュジャン味のトッポッキが生まれた場所です", "通りがまるごと同じ料理を出しているので、店ごとの味を食べ比べられます", "卓上の鍋で煮ながら、麺や練り物を好きなだけ追加できます"],
  },
  "kr-gonghwachun": {
    name: "共和春（チャイナタウン）",
    address: "仁川広域市中区チャイナタウン路43",
    reasons: ["19世紀末にジャージャー麺が生まれた、その場所に立つ店です", "隣にジャージャー麺博物館があり、同じ半日で一緒に回れます", "仁川駅から徒歩数分で、ソウルからの日帰りにちょうどいいです"],
  },
  "kr-chuncheon-myeongdong-dakgalbi": {
    name: "春川明洞タッカルビ通り",
    address: "江原道春川市明洞ギル",
    reasons: ["通りまるごとタッカルビ専門店。1960年代にこの料理が名を上げた場所です", "卓上の鉄板で炒め、締めは残ったたれでご飯を炒めます", "ソウルからITXで1時間あまりで着きます"],
  },
  "kr-sungsimdang": {
    name: "聖心堂 本店",
    address: "大田広域市中区大宗路480番ギル15",
    reasons: ["1956年開業。大田を「パンの街」にしたパン屋です", "トゥィギムソボロとクリーム入りパンの2つは外さないでください", "大田駅から約10分なので、KTXの乗り継ぎの合間に寄れます"],
  },
  "kr-gogung-jeonju": {
    name: "古宮（全州韓屋村）",
    address: "全羅北道全州市完山区全州客舎3ギル63",
    reasons: ["真鍮の器に盛る全州式のビビンバで、ご飯は牛骨スープで炊いています", "韓屋村の中にあるので、どの見どころにも歩いて行けます", "外国人客向けにベジタリアンと辛くない仕立てもあります"],
  },
  "kr-ssangdungi-dwaeji-gukbap": {
    name: "西面テジクッパ横丁",
    address: "釜山広域市釜山鎮区西面",
    reasons: ["釜山で老舗のテジクッパ店がいちばん集まっている一角です", "夜通し開いている店が多く、地元の人の定番の二日酔い直しです", "どの卓にもアミの塩辛とにらが置いてあり、味は自分で決めます"],
  },
  "kr-samjin-eomuk": {
    name: "三進オムク（影島）",
    address: "釜山広域市影島区太宗路99番ギル36",
    reasons: ["韓国で最も古い練り物メーカーで、1953年から営業しています", "工場に小さな博物館と、練り物作りの教室があります", "種類が多く、その場で熱いまま食べても持ち帰っても便利です"],
  },
  "kr-andong-jjimdak-alley": {
    name: "安東旧市場チムタク横丁",
    address: "慶尚北道安東市安東旧市場",
    reasons: ["チムタク発祥の地で、旧市場の中に店が一列に並んでいます", "一皿で3人分なので、グループで行くのに向いています", "河回村や陶山書院と同じ日に組み合わせやすいです"],
  },
  "kr-jeju-black-pork-street": {
    name: "済州 黒豚通り（健入洞）",
    address: "済州市健入洞",
    reasons: ["在来種の黒豚を厚切りにして炭火で焼く専門店の並ぶ通りです", "温めたカタクチイワシの塩辛メルジョッに付けるのが、済州ならではの食べ方です", "済州の港と空港が近く、島に着いた最初の夜にちょうどいいです"],
  },
  "kr-tongyeong-jungang-market": {
    name: "統営中央市場",
    address: "慶尚南道統営市統営海岸路12",
    reasons: ["韓国最大のカキ養殖地、統営湾のカキが並びます", "売り場で新鮮なカキを買い、隣の調理店ですぐ食べられます", "東ピラン壁画村のすぐ下にあります"],
  },
  "kr-anjirang-gopchang": {
    name: "安吉郎コプチャン横丁",
    address: "大邱広域市南区安吉郎洞",
    reasons: ["通りまるごと50軒以上がホルモンを焼き、明け方まで開いています", "同じ質でソウルよりずっと安いです", "大邱でいちばん大邱らしい飲みの通りです"],
  },
};

const zh: Record<string, RestaurantTranslation> = {
  "kr-tosokchon": {
    name: "土俗村参鸡汤",
    address: "首尔钟路区紫霞门路5街5号（景福宫附近）",
    reasons: ["首尔被提起最多的参鸡汤店，1980年代开到现在", "就在景福宫旁边，上午逛完宫顺路过来正好", "队伍长但翻台快，一般等15到30分钟"],
  },
  "kr-sindang-tteokbokki-town": {
    name: "新堂洞辣炒年糕街",
    address: "首尔中区新堂洞",
    reasons: ["1950年代辣椒酱炒年糕就是在这里诞生的", "一整条街都卖同一道菜，各家口味很容易比较", "锅就在桌上现煮，面条和鱼饼随意加"],
  },
  "kr-gonghwachun": {
    name: "共和春（中华街）",
    address: "仁川中区中华街路43号",
    reasons: ["就站在19世纪末炸酱面诞生的地方", "炸酱面博物馆就在隔壁，半天一起逛很合适", "离仁川站步行几分钟，从首尔过来一日游很方便"],
  },
  "kr-chuncheon-myeongdong-dakgalbi": {
    name: "春川明洞辣炒鸡排街",
    address: "江原道春川市明洞街",
    reasons: ["整条街只卖辣炒鸡排，1960年代这道菜就是在这儿出名的", "炒锅就架在桌子中间，最后用剩下的酱炒饭收尾", "从首尔坐ITX到春川只要一个多小时"],
  },
  "kr-sungsimdang": {
    name: "圣心堂（本店）",
    address: "大田中区大宗路480号街15",
    reasons: ["1956年开的面包店，把大田变成了“面包之城”", "炸酥粒面包和奶油面包这两样一定要试", "离大田站大约10分钟，KTX中途下车歇脚正合适"],
  },
  "kr-gogung-jeonju": {
    name: "古宫（全州韩屋村）",
    address: "全罗北道全州市完山区全州客舍3街63号",
    reasons: ["拌饭用铜碗盛，米饭用骨汤煮，正宗全州做法", "就在韩屋村里，所有景点走着就到", "有素食和不辣的套餐，照顾外国客人"],
  },
  "kr-ssangdungi-dwaeji-gukbap": {
    name: "西面猪肉汤饭街",
    address: "釜山釜山镇区西面",
    reasons: ["釜山老字号猪肉汤饭店最集中的一片", "很多店通宵营业，是本地人经典的解酒餐", "每桌都有虾酱和韭菜，自己按口味调"],
  },
  "kr-samjin-eomuk": {
    name: "三进鱼糕（影岛）",
    address: "釜山影岛区太宗路99号街36",
    reasons: ["韩国最老的鱼糕厂家，1953年营业至今", "厂区里有个小博物馆，还有做鱼糕的体验课", "鱼糕种类多，现场趁热吃或打包带走都方便"],
  },
  "kr-andong-jjimdak-alley": {
    name: "安东旧市场炖鸡街",
    address: "庆尚北道安东市安东旧市场",
    reasons: ["炖鸡的发源地，旧市场里一整排店", "一锅够3个人吃，适合结伴来", "跟河回村、陶山书院排在同一天很顺"],
  },
  "kr-jeju-black-pork-street": {
    name: "济州黑猪肉街（健入洞）",
    address: "济州市健入洞",
    reasons: ["一排专做本地黑猪的店，肉切得厚，炭火烤", "蘸热的鳀鱼酱（melchijeot），济州独有的吃法", "离济州港和机场都近，上岛第一晚来正合适"],
  },
  "kr-tongyeong-jungang-market": {
    name: "统营中央市场",
    address: "庆尚南道统营市统营海岸路12号",
    reasons: ["牡蛎来自统营湾，韩国最大的牡蛎养殖区", "在摊位买新鲜牡蛎，旁边的加工摊马上就能做了吃", "就在东皮廊壁画村脚下"],
  },
  "kr-anjirang-gopchang": {
    name: "安吉朗烤肠街",
    address: "大邱南区安吉朗洞",
    reasons: ["整条街50多家店只烤肠，开到天快亮", "同样品质比首尔便宜一大截", "大邱最有代表性的喝酒氛围"],
  },
};

const byLocale: Record<ContentLocale, Record<string, RestaurantTranslation>> = { en, ko, ja, zh };

export const restaurantI18nKr: Record<string, RestaurantI18n> = {};
for (const locale of Object.keys(byLocale) as ContentLocale[]) {
  for (const [id, tr] of Object.entries(byLocale[locale])) {
    (restaurantI18nKr[id] ??= {})[locale] = tr;
  }
}
