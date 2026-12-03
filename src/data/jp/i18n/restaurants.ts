import type { ContentLocale, RestaurantI18n, RestaurantTranslation } from "@/lib/types";

// Japan's editorial restaurant picks, translated — every locale in one file, like Korea's.

const en: Record<string, RestaurantTranslation> = {
  "jp-tsukiji-sushisei": { name: "Tsukiji Sushisei (main shop)", address: "4-13-9 Tsukiji, Chuo-ku, Tokyo", reasons: [
    "Open since 1889, one of the oldest Edomae sushi houses still in Tsukiji",
    "Right by the Tsukiji Outer Market — lunch, then wander the seafood stalls",
    "Set nigiri plates make ordering easy without any Japanese",
  ] },
  "jp-monja-kondo": { name: "Monja Kondo (main shop, Tsukishima)", address: "3-12-10 Tsukishima, Chuo-ku, Tokyo", reasons: [
    "Open since 1950, the longest-running shop on Tsukishima's Monja Street",
    "You pour the batter onto the hotplate and eat straight off it with a tiny spatula — staff will show you how",
    "Dinner only on weekdays; weekend lunch is the easiest time to get a table",
  ] },
  "jp-kushikatsu-daruma": { name: "Kushikatsu Daruma (Shinsekai main shop)", address: "2-3-9 Ebisu-higashi, Naniwa-ku, Osaka", reasons: [
    "Frying in Shinsekai since 1929, where kushikatsu made its name",
    "House rule: dip in the shared sauce only once — scoop more with a cabbage leaf",
    "Skewers from about 143 JPY, a stone's throw from Tsutenkaku tower",
  ] },
  "jp-mizuno": { name: "Okonomiyaki Mizuno (Dotonbori)", address: "1-4-15 Dotonbori, Chuo-ku, Osaka", reasons: [
    "A family okonomiyaki house in the middle of Dotonbori since 1945",
    "The house special is yamaimo-yaki, bound almost entirely with grated yam, so it is soft and light",
    "Cooked for you on the griddle in front of you — you just eat",
  ] },
  "jp-nanzenji-junsei": { name: "Nanzenji Junsei", address: "Nanzenji-monzen, Sakyo-ku, Kyoto", reasons: [
    "Simmered tofu in the garden of Junsei Shoin, an Edo-period building that once housed a medical school",
    "At the gate of Nanzen-ji — pair it with a walk along the Philosopher's Path",
    "The cheapest yudofu set is about 3,850 JPY, and tables can be booked on the restaurant's site",
  ] },
  "jp-jingisukan-daruma": { name: "Jingisukan Daruma (main shop)", address: "Crystal Bldg 1F, Minami 5-jo Nishi 4, Chuo-ku, Sapporo", reasons: [
    "Open since 1954 in Susukino, the lamb grill Sapporo locals name first",
    "Counter seats, a dome-shaped iron pan each, vegetables grilled in the lamb fat",
    "Open until nearly dawn — after 21:00 the queue is usually shorter",
  ] },
  "jp-aji-tasuke": { name: "Aji Tasuke (main shop)", address: "4-4-13 Ichibancho, Aoba-ku, Sendai", reasons: [
    "The shop that calls itself the originator of Sendai's grilled beef tongue",
    "The set meal is the classic trio: charcoal-grilled tongue, oxtail soup and barley rice",
    "On the Ichibancho shopping street, about a 20-minute walk from Sendai station",
  ] },
  "jp-atsuta-horaiken": { name: "Atsuta Horaiken (main shop)", address: "503 Godo-cho, Atsuta-ku, Nagoya", reasons: [
    "Open since 1873; the name “hitsumabushi” is this house's registered trademark",
    "Eaten three ways: plain, with condiments, then with broth poured over the last bowl",
    "Near Atsuta Shrine; at peak times you sign in and wait a long while, so come at opening",
  ] },
  "jp-micchan": { name: "Micchan Sohonten (Hatchobori)", address: "6-7 Hatchobori, Naka-ku, Hiroshima", reasons: [
    "Open since 1950, one of Hiroshima's oldest okonomiyaki houses",
    "Built in layers: a thin crepe, a tall heap of cabbage, fried noodles and egg underneath",
    "Sit at the counter and watch the flip; five minutes from Hatchobori tram stop",
  ] },
  "jp-yamagoe-udon": { name: "Yamagoe Udon", address: "602-2 Hagaikami, Ayagawa-cho, Kagawa", reasons: [
    "Famous for kama-tama: udon straight from the pot, tossed with raw egg",
    "Sanuki self-service: take your bowl, pick tempura, pay, and eat in the garden",
    "Out in rural Ayagawa, so you need a car; it closes when the noodles run out — arrive before 11:00",
  ] },
  "jp-ganso-nagahamaya": { name: "Ganso Nagahamaya", address: "2-5-25 Nagahama, Chuo-ku, Fukuoka", reasons: [
    "Began as a street stall by the Nagahama fish market in 1952 and still sells just one dish",
    "Name your noodle firmness when you order, then call “kaedama” for a refill of noodles",
    "Open from 6 a.m. to nearly 2 a.m. — breakfast for the fish-market crowd",
  ] },
  "jp-shikairo": { name: "Shikairo", address: "4-5 Matsugae-machi, Nagasaki", reasons: [
    "Chen Pingshun opened it in 1899 and created champon here",
    "The dining room looks out over Nagasaki harbour, a short walk from Glover Garden",
    "No reservations; arrive at opening to skip the queue",
  ] },
  "jp-kishimoto-shokudo": { name: "Kishimoto Shokudo (main shop)", address: "5 Toguchi, Motobu-cho, Okinawa", reasons: [
    "Open since 1905, considered the oldest Okinawa soba shop still serving",
    "Noodles are still made the old way with wood-ash lye, so they are chewy and slightly dark",
    "About 15 minutes' drive from Churaumi Aquarium; cash only",
  ] },
  "jp-azumaya": { name: "Azumaya (main shop, Morioka)", address: "1-8-3 Nakanohashi-dori, Morioka", reasons: [
    "Open since 1907, a long-standing wanko soba house in central Morioka",
    "Servers keep tossing mouthfuls of soba into your bowl until you put the lid on — the lid means you give up",
    "Eat 100 bowls or more and you get a certificate; evening wanko soba orders close at 18:30",
  ] },
  "jp-akadama": { name: "Kanazawa Oden Akadama (main shop)", address: "2-21-2 Katamachi, Kanazawa", reasons: [
    "Open since 1927, the most talked-about oden counter in Katamachi",
    "A Kanazawa-style pot with kurumabu wheat-gluten rings and pink-swirled fish cake",
    "Each piece costs a few hundred JPY — order one at a time like snacks",
  ] },
  "jp-shunpanro": { name: "Shunpanro (main house, Shimonoseki)", address: "4-2 Amidaiji-cho, Shimonoseki", reasons: [
    "Licensed by Prime Minister Ito Hirobumi in 1888 as Japan's first legal fugu restaurant",
    "The 1895 Treaty of Shimonoseki was signed here; the memorial hall stands next door",
    "The cheapest fugu meal is about 8,800 JPY plus a 10% service charge; book a few days ahead",
  ] },
};

const ko: Record<string, RestaurantTranslation> = {
  "jp-tsukiji-sushisei": { name: "쓰키지 스시세이 본점", address: "도쿄도 주오구 쓰키지 4-13-9", reasons: [
    "1889년에 문을 연, 쓰키지에 남은 가장 오래된 에도마에 스시집 중 하나",
    "쓰키지 장외시장 바로 옆이라 점심 후 해산물 가게를 둘러보기 좋다",
    "정해진 니기리 세트가 있어 일본어를 몰라도 주문하기 쉽다",
  ] },
  "jp-monja-kondo": { name: "몬자 곤도 본점(쓰키시마)", address: "도쿄도 주오구 쓰키시마 3-12-10", reasons: [
    "1950년 창업, 쓰키시마 몬자 거리에서 가장 오래된 가게",
    "반죽을 철판에 직접 붓고 작은 주걱으로 떠먹는다. 서툴면 직원이 알려 준다",
    "평일에는 저녁에만 연다. 주말 점심이 자리 잡기 가장 쉽다",
  ] },
  "jp-kushikatsu-daruma": { name: "구시카쓰 다루마 신세카이 총본점", address: "오사카시 나니와구 에비스히가시 2-3-9", reasons: [
    "1929년부터 구시카쓰의 본고장 신세카이에서 튀겨 온 가게",
    "공용 소스는 한 번만 찍는 것이 규칙. 더 필요하면 양배추 잎으로 떠서 뿌린다",
    "꼬치 한 개 약 143엔부터, 쓰텐카쿠 바로 옆",
  ] },
  "jp-mizuno": { name: "오코노미야키 미즈노(도톤보리)", address: "오사카시 주오구 도톤보리 1-4-15", reasons: [
    "1945년부터 도톤보리 한복판을 지켜 온 가족 경영 오코노미야키집",
    "대표 메뉴는 야마이모야키. 간 참마로만 반죽하다시피 해 부드럽고 폭신하다",
    "눈앞의 철판에서 직접 구워 주니 먹기만 하면 된다",
  ] },
  "jp-nanzenji-junsei": { name: "난젠지 준세이", address: "교토시 사쿄구 난젠지 몬젠", reasons: [
    "에도 시대에 의학교로 지어진 준세이 서원의 정원에서 먹는 유도후",
    "난젠지 문 앞이라 철학의 길 산책과 묶기 좋다",
    "가장 저렴한 유도후 코스는 약 3,850엔이며 가게 사이트에서 예약할 수 있다",
  ] },
  "jp-jingisukan-daruma": { name: "징기스칸 다루마 본점", address: "삿포로시 주오구 미나미5조 니시4 크리스털 빌딩 1층", reasons: [
    "1954년 스스키노에서 문을 연, 삿포로 사람들이 가장 먼저 꼽는 양고기 구이집",
    "카운터석에 1인 1개 투구 모양 무쇠 냄비, 채소는 양 기름에 함께 굽는다",
    "새벽까지 영업한다. 21시 이후에 가면 대기가 대체로 짧다",
  ] },
  "jp-aji-tasuke": { name: "아지타스케 본점", address: "센다이시 아오바구 이치반초 4-4-13", reasons: [
    "센다이 규탄 구이의 원조를 자처하는 가게",
    "정식은 숯불 우설 구이, 꼬리곰탕, 보리밥의 정석 3종 구성",
    "이치반초 상점가에 있으며 센다이역에서 걸어서 약 20분",
  ] },
  "jp-atsuta-horaiken": { name: "아쓰타 호라이켄 본점", address: "나고야시 아쓰타구 고도초 503", reasons: [
    "1873년 창업. ‘히쓰마부시’라는 이름은 이 집의 등록상표다",
    "그대로, 양념을 얹어서, 마지막 그릇은 육수를 부어 세 가지 방법으로 먹는다",
    "아쓰타 신궁 근처. 붐비는 시간엔 이름을 적고 오래 기다려야 하니 개점 시간에 맞춰 가자",
  ] },
  "jp-micchan": { name: "미찬 총본점(핫초보리)", address: "히로시마시 나카구 핫초보리 6-7", reasons: [
    "1950년 창업, 히로시마에서 가장 오래된 오코노미야키집 중 하나",
    "얇은 반죽 위에 양배추를 수북이 쌓고 아래에 볶음면과 달걀을 까는 층층 구조",
    "카운터에서 뒤집는 장면을 구경할 수 있다. 핫초보리 노면전차 정류장에서 5분",
  ] },
  "jp-yamagoe-udon": { name: "야마고에 우동", address: "가가와현 아야카와초 하가이카미 602-2", reasons: [
    "가마타마로 유명하다. 솥에서 막 건진 우동을 날달걀에 비벼 먹는다",
    "사누키식 셀프서비스. 그릇을 받고 튀김을 골라 계산한 뒤 마당에서 먹는다",
    "아야카와 시골에 있어 차가 필요하다. 면이 떨어지면 일찍 닫으니 11시 전에 가자",
  ] },
  "jp-ganso-nagahamaya": { name: "간소 나가하마야", address: "후쿠오카시 주오구 나가하마 2-5-25", reasons: [
    "1952년 나가하마 어시장 옆 포장마차로 시작해 지금도 메뉴는 라멘 하나뿐",
    "주문할 때 면의 굳기를 말하고, 다 먹으면 ‘가에다마’로 면 사리를 추가한다",
    "아침 6시부터 새벽 2시 가까이 연다. 어시장 사람들의 아침밥",
  ] },
  "jp-shikairo": { name: "시카이로", address: "나가사키시 마쓰가에마치 4-5", reasons: [
    "1899년 천핑순이 문을 열고 이곳에서 짬뽕을 만들어 냈다",
    "식당에서 나가사키항이 내려다보이고, 글로버 정원까지 걸어갈 수 있다",
    "예약을 받지 않는다. 줄을 피하려면 개점 시간에 맞춰 가자",
  ] },
  "jp-kishimoto-shokudo": { name: "기시모토 식당 본점", address: "오키나와현 모토부초 도구치 5", reasons: [
    "1905년 창업, 지금 영업 중인 오키나와 소바집 중 가장 오래된 곳으로 꼽힌다",
    "지금도 나뭇재 잿물로 옛 방식대로 면을 만들어 쫄깃하고 색이 약간 짙다",
    "추라우미 수족관에서 차로 약 15분. 현금만 받는다",
  ] },
  "jp-azumaya": { name: "아즈마야 본점(모리오카)", address: "모리오카시 나카노하시도리 1-8-3", reasons: [
    "1907년 창업, 모리오카 시내의 오래된 완코소바집",
    "뚜껑을 덮을 때까지 직원이 소바를 한 입씩 계속 그릇에 넣어 준다. 뚜껑은 항복의 뜻",
    "100그릇 이상 먹으면 증명서를 준다. 저녁 완코소바 주문은 18시 30분까지",
  ] },
  "jp-akadama": { name: "가나자와 오뎅 아카다마 본점", address: "가나자와시 가타마치 2-21-2", reasons: [
    "1927년 창업, 가타마치에서 가장 많이 언급되는 오뎅집",
    "구루마부(바퀴 모양 밀기울)와 분홍 소용돌이 어묵이 든 가나자와식 오뎅",
    "한 개에 몇백 엔이라 간식처럼 하나씩 시키면 된다",
  ] },
  "jp-shunpanro": { name: "슌판로 본점(시모노세키)", address: "시모노세키시 아미다이지초 4-2", reasons: [
    "1888년 이토 히로부미 총리의 허가를 받은, 일본 최초의 공인 복어 요리점",
    "1895년 시모노세키 조약이 이곳에서 체결됐고 바로 옆에 기념관이 있다",
    "가장 저렴한 복어 코스는 약 8,800엔에 봉사료 10% 별도. 며칠 전에 예약하자",
  ] },
};

const ja: Record<string, RestaurantTranslation> = {
  "jp-tsukiji-sushisei": { name: "築地寿司清 本店", address: "東京都中央区築地4-13-9", reasons: [
    "明治22年（1889年）創業。築地に残る江戸前寿司の老舗のひとつです",
    "築地場外市場のすぐそば。昼に寿司を食べてから店先をのぞいて歩けます",
    "にぎりの盛り合わせがあるので、迷わず注文できます",
  ] },
  "jp-monja-kondo": { name: "もんじゃ 近どう 本店", address: "東京都中央区月島3-12-10", reasons: [
    "昭和25年（1950年）創業。月島もんじゃストリートで最も古い店です",
    "生地を鉄板に流し、小さなヘラで直接すくって食べます。慣れなければ店の人が手伝ってくれます",
    "平日は夜のみの営業。土日の昼がいちばん入りやすい時間です",
  ] },
  "jp-kushikatsu-daruma": { name: "串かつだるま 新世界総本店", address: "大阪府大阪市浪速区恵美須東2-3-9", reasons: [
    "昭和4年（1929年）から新世界で串かつを揚げ続けている店です",
    "ソースの二度づけは禁止。足りなければキャベツですくってかけます",
    "串は1本143円ほどから。通天閣のすぐそばです",
  ] },
  "jp-mizuno": { name: "お好み焼 美津の", address: "大阪府大阪市中央区道頓堀1-4-15", reasons: [
    "1945年から道頓堀の真ん中で続く家族経営のお好み焼き店です",
    "名物は山芋焼。ほぼすりおろした山芋だけでまとめるので、ふんわり軽い食感です",
    "目の前の鉄板で焼いてくれるので、食べるだけで大丈夫です",
  ] },
  "jp-nanzenji-junsei": { name: "南禅寺 順正", address: "京都府京都市左京区南禅寺門前", reasons: [
    "江戸時代に医学校として建てられた順正書院の庭で湯豆腐をいただけます",
    "南禅寺の門前なので、哲学の道の散策と組み合わせやすい立地です",
    "いちばん手頃なゆどうふのコースは3,850円ほど。店のサイトから予約できます",
  ] },
  "jp-jingisukan-daruma": { name: "成吉思汗だるま 本店", address: "北海道札幌市中央区南5条西4 クリスタルビル1F", reasons: [
    "昭和29年（1954年）すすきので創業。札幌の人がまず名前を挙げるジンギスカン店です",
    "カウンター席でひとり一台の鉄鍋。野菜は羊の脂で一緒に焼きます",
    "明け方近くまで営業。21時を過ぎると行列が短くなりがちです",
  ] },
  "jp-aji-tasuke": { name: "味太助 本店", address: "宮城県仙台市青葉区一番町4-4-13", reasons: [
    "仙台の牛タン焼きの元祖を名乗る店です",
    "定食は炭火焼きの牛タン、テールスープ、麦飯という定番の三点そろいです",
    "一番町の商店街にあり、仙台駅から歩いて20分ほどです",
  ] },
  "jp-atsuta-horaiken": { name: "あつた蓬莱軒 本店", address: "愛知県名古屋市熱田区神戸町503", reasons: [
    "明治6年（1873年）創業。「ひつまぶし」はこの店の登録商標です",
    "そのまま、薬味をのせて、最後はだしをかけてと、三通りで味わいます",
    "熱田神宮の近く。混む時間は記帳して長く待つので、開店時刻をねらいましょう",
  ] },
  "jp-micchan": { name: "お好み焼 みっちゃん総本店 八丁堀本店", address: "広島県広島市中区八丁堀6-7", reasons: [
    "昭和25年（1950年）創業。広島で指折りの老舗お好み焼き店です",
    "薄い生地にキャベツを山盛りにし、その下にそばと卵を重ねる重ね焼きです",
    "カウンターで返す手さばきを見られます。広電八丁堀電停から5分です",
  ] },
  "jp-yamagoe-udon": { name: "山越うどん", address: "香川県綾歌郡綾川町羽床上602-2", reasons: [
    "釜から上げたうどんに生卵を絡める「かまたま」で知られる店です",
    "讃岐流のセルフ式。丼を受け取り、天ぷらを選んで会計し、庭で食べます",
    "綾川町の田園地帯にあり車が必要です。麺がなくなると閉まるので11時前に着きたいところです",
  ] },
  "jp-ganso-nagahamaya": { name: "元祖長浜屋", address: "福岡県福岡市中央区長浜2-5-25", reasons: [
    "昭和27年（1952年）に長浜の魚市場そばの屋台から始まり、今もラーメン一品だけです",
    "注文時に麺の硬さを伝え、食べ終えたら「替え玉」で麺を追加します",
    "朝6時から深夜2時近くまで営業。市場で働く人たちの朝ごはんです",
  ] },
  "jp-shikairo": { name: "中華料理 四海樓", address: "長崎県長崎市松が枝町4-5", reasons: [
    "明治32年（1899年）、陳平順がこの店を開き、ちゃんぽんを生み出しました",
    "食堂からは長崎港を見渡せ、グラバー園へも歩いて行けます",
    "予約は受け付けていません。並ばずに入るなら開店時刻に合わせましょう",
  ] },
  "jp-kishimoto-shokudo": { name: "きしもと食堂 本店", address: "沖縄県国頭郡本部町渡久地5", reasons: [
    "明治38年（1905年）創業。現役の沖縄そば店で最も古いといわれます",
    "今も木灰の上澄みを使う昔ながらの製法で、麺はコシがありやや色が濃いのが特徴です",
    "美ら海水族館から車で15分ほど。支払いは現金のみです",
  ] },
  "jp-azumaya": { name: "わんこそば 東家 本店", address: "岩手県盛岡市中ノ橋通1-8-3", reasons: [
    "明治40年（1907年）創業。盛岡の中心部にあるわんこそばの老舗です",
    "ふたを閉めるまで、給仕さんがひと口ずつそばを入れ続けます。ふたは降参の合図です",
    "100杯以上で証明書がもらえます。夜のわんこそばは18時30分まで受け付けです",
  ] },
  "jp-akadama": { name: "金澤おでん 赤玉本店", address: "石川県金沢市片町2-21-2", reasons: [
    "昭和2年（1927年）創業。片町でいちばん名前の挙がるおでん店です",
    "車麩や赤巻など、金沢らしい種がそろう鍋です",
    "ひとつ数百円なので、少しずつ頼んでつまむように楽しめます",
  ] },
  "jp-shunpanro": { name: "春帆楼 下関本店", address: "山口県下関市阿弥陀寺町4-2", reasons: [
    "明治21年（1888年）、伊藤博文によりふく料理公許第一号店となりました",
    "明治28年（1895年）の下関条約はここで結ばれ、隣に日清講和記念館があります",
    "いちばん手頃なふくの会席は8,800円ほどで、別途サービス料10%。数日前までに予約を",
  ] },
};

const zh: Record<string, RestaurantTranslation> = {
  "jp-tsukiji-sushisei": { name: "筑地寿司清 本店", address: "东京都中央区筑地4-13-9", reasons: [
    "1889年开业，是筑地现存最老的江户前寿司店之一",
    "紧挨筑地场外市场，吃完午饭可以顺路逛海鲜摊",
    "有固定的握寿司拼盘，不会日语也能轻松点单",
  ] },
  "jp-monja-kondo": { name: "文字烧 近堂 本店（月岛）", address: "东京都中央区月岛3-12-10", reasons: [
    "1950年开业，月岛文字烧街上历史最久的一家",
    "自己把面糊倒在铁板上，用小铲直接铲着吃；手忙脚乱时店员会来帮忙",
    "工作日只开晚市；周末午间最容易等到座位",
  ] },
  "jp-kushikatsu-daruma": { name: "串炸达摩 新世界总店", address: "大阪市浪速区惠美须东2-3-9", reasons: [
    "1929年起就在串炸的发源地新世界开炸",
    "店规：公用酱汁只能蘸一次，想多加就用卷心菜叶舀",
    "每串约143日元起，就在通天阁旁边",
  ] },
  "jp-mizuno": { name: "美津之 大阪烧（道顿堀）", address: "大阪市中央区道顿堀1-4-15", reasons: [
    "1945年起扎根道顿堀中心的家族经营大阪烧店",
    "招牌是山药烧，几乎全用山药泥调成，口感松软轻盈",
    "师傅在你面前的铁板上烤好，只管吃就行",
  ] },
  "jp-nanzenji-junsei": { name: "南禅寺 顺正", address: "京都市左京区南禅寺门前", reasons: [
    "在江户时代作为医学校建造的顺正书院庭园里吃汤豆腐",
    "就在南禅寺门前，可以和哲学之道散步排在一起",
    "最便宜的汤豆腐套餐约3,850日元，可在店家网站预约",
  ] },
  "jp-jingisukan-daruma": { name: "成吉思汗烤肉 达摩 本店", address: "札幌市中央区南5条西4 Crystal大楼1层", reasons: [
    "1954年在薄野开业，是札幌人首先会提到的成吉思汗烤肉店",
    "吧台座位，每人一口头盔形铁锅，蔬菜就着羊油一起烤",
    "营业到将近天亮；21点以后去通常排队较短",
  ] },
  "jp-aji-tasuke": { name: "味太助 本店", address: "仙台市青叶区一番町4-4-13", reasons: [
    "自称仙台烤牛舌的创始店",
    "套餐是经典三件套：炭烤牛舌、牛尾汤和麦饭",
    "位于一番町商店街，从仙台站步行约20分钟",
  ] },
  "jp-atsuta-horaiken": { name: "热田蓬莱轩 本店", address: "名古屋市热田区神户町503", reasons: [
    "1873年开业；“鳗鱼饭三吃（ひつまぶし）”这个名字是这家店的注册商标",
    "三种吃法：原味、加佐料，最后一碗浇上高汤",
    "靠近热田神宫；高峰时段要登记排队等很久，最好开门时就到",
  ] },
  "jp-micchan": { name: "小光总本店（八丁堀）", address: "广岛市中区八丁堀6-7", reasons: [
    "1950年开业，是广岛最老的御好烧店之一",
    "层层叠起：薄饼皮、堆得高高的卷心菜，底下垫炒面和鸡蛋",
    "坐吧台看师傅翻饼；离八丁堀有轨电车站5分钟",
  ] },
  "jp-yamagoe-udon": { name: "山越乌冬", address: "香川县绫川町羽床上602-2", reasons: [
    "以“釜玉”闻名：刚出锅的乌冬拌上生鸡蛋",
    "赞岐式自助：端碗、挑天妇罗、结账，再到院子里吃",
    "位于绫川乡间，需要开车；面卖完就提早关门，最好11点前到",
  ] },
  "jp-ganso-nagahamaya": { name: "元祖长滨屋", address: "福冈市中央区长滨2-5-25", reasons: [
    "1952年从长滨鱼市旁的路边摊起家，至今只卖一种拉面",
    "点单时说好面的硬度，吃完喊“替玉”加面",
    "早上6点开到凌晨近2点，是鱼市工作者的早餐",
  ] },
  "jp-shikairo": { name: "四海楼", address: "长崎市松枝町4-5", reasons: [
    "陈平顺于1899年开设此店，并在这里创制了什锦面（强棒面）",
    "餐厅可俯瞰长崎港，步行可到哥拉巴园",
    "不接受预约；想不排队就开门时到",
  ] },
  "jp-kishimoto-shokudo": { name: "岸本食堂 本店", address: "冲绳县本部町渡久地5", reasons: [
    "1905年开业，被认为是仍在营业的最老冲绳面店",
    "至今仍用木灰水的老方法制面，面条有嚼劲、颜色略深",
    "离美丽海水族馆约15分钟车程；只收现金",
  ] },
  "jp-azumaya": { name: "东家 本店（盛冈）", address: "盛冈市中之桥通1-8-3", reasons: [
    "1907年开业，盛冈市中心的碗子荞麦面老店",
    "服务员会一口一口往你碗里添面，直到你盖上碗盖——盖上就是认输",
    "吃满100碗以上可获证书；晚市碗子荞麦面18:30截止点单",
  ] },
  "jp-akadama": { name: "金泽关东煮 赤玉本店", address: "金泽市片町2-21-2", reasons: [
    "1927年开业，片町最常被提起的关东煮店",
    "金泽风味的一锅，有车麸（车轮状面筋）和粉色漩涡鱼板",
    "每样几百日元，像点小吃一样一样点",
  ] },
  "jp-shunpanro": { name: "春帆楼 下关本店", address: "山口县下关市阿弥陀寺町4-2", reasons: [
    "1888年获首相伊藤博文许可，成为日本第一家合法河豚料理店",
    "1895年的《马关条约》在此签订，隔壁就是纪念馆",
    "最便宜的河豚套餐约8,800日元，另加10%服务费；需提前几天预约",
  ] },
};

const byLocale: Record<Exclude<ContentLocale, "vi">, Record<string, RestaurantTranslation>> = { en, ko, ja, zh };

export const restaurantI18nJp: Record<string, RestaurantI18n> = {};
for (const [locale, map] of Object.entries(byLocale) as [ContentLocale, Record<string, RestaurantTranslation>][]) {
  for (const [id, tr] of Object.entries(map)) (restaurantI18nJp[id] ??= {})[locale] = tr;
}
