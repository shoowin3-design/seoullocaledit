/* Seoul & Beyond — site behaviour
   Vanilla JS, no dependencies. */

(function () {
  'use strict';

  var root = document.body.getAttribute('data-root') || '';

  /* ---------- Seoul clock ---------- */
  var clocks = document.querySelectorAll('[data-clock]');
  function tickClock() {
    if (!clocks.length) return;
    var now = new Date();
    var time;
    try {
      time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
    } catch (e) {
      time = now.toTimeString().slice(0, 5);
    }
    clocks.forEach(function (el) {
      var isFooter = el.classList.contains('foot__clock');
      el.textContent = (isFooter ? 'Seoul ' : '') + time + ' KST';
    });
  }
  tickClock();
  setInterval(tickClock, 30000);

  /* ---------- Sticky header ---------- */
  var head = document.getElementById('siteHead');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Overlay, search and menu ---------- */
  var overlay = document.querySelector('[data-overlay]');
  var searchPanel = document.getElementById('searchPanel');
  var menuPanel = document.getElementById('menuPanel');
  var searchInput = document.getElementById('searchInput');
  var searchResults = document.getElementById('searchResults');

  var searchIndex = [
    {
      title: 'Seoul after dark: where to shop late, and what is actually open',
      category: 'Beauty & Shopping',
      url: 'articles/seoul-night-shopping-late-night-guide.html',
      excerpt: 'Seoul night shopping, district by district: Myeongdong street-food carts and shop hours, Namdaemun arcades that close at six, Cheonggyecheon after dark, Dongdaemun malls open to midnight, 2 a.m. and 5 a.m., late-night pharmacies, last trains, Owl buses and the night taxi tariff — checked January 2027.'
    },
    {
      title: 'Gapyeong and Chuncheon: Nami Island, gardens and dakgalbi in a day',
      category: 'Neighborhoods',
      url: 'articles/gapyeong-chuncheon-day-trip-from-seoul.html',
      excerpt: 'A day trip from Seoul to Gapyeong and Chuncheon on the ITX-Cheongchun: Nami Island tickets and ferry times (₩19,000 with the round-trip boat), the Garden of Morning Calm winter light festival, Petite France, Jaraseom, Jade Garden, the Samaksan Lake Cable Car and Chuncheon dakgalbi alley — fares, bus routes and 2027 winter hours.'
    },
    {
      title: 'Korean convenience stores: what to buy at CU, GS25 and 7-Eleven',
      category: 'Travel Essentials',
      url: 'articles/korean-convenience-store-guide-cu-gs25-7eleven.html',
      excerpt: 'How Korean convenience stores work: the four chains CU, GS25, 7-Eleven and emart24, what to eat and what it costs in 2027, 1+1 and 2+1 promotions, T-money and tax refunds, half-price parcels, visitor services, the 11 medicines sold at registered 24-hour stores, and the rules nobody tells you.'
    },
    {
      title: 'Korean seafood in Seoul: hoe, grilled fish, crab and the fish market',
      category: 'Local Eats',
      url: 'articles/seoul-korean-seafood-guide-hoe-grilled-fish-crab.html',
      excerpt: 'Korean seafood in Seoul: how Noryangjin fish market works — buy at a first-floor stall, pay a ₩4,000–6,000 table fee at a restaurant on the second or fifth floor, add a stew or steaming fee — plus what hoe, sekkosi, mulhoe, saengseon-gui and agujjim are, the Jongno 5-ga grilled-fish alley, the Sinsa monkfish lane, eel prices, snow crab and oyster seasons, 2026–27 prices and Korean ordering phrases.'
    },
    {
      title: 'Hanyangdoseong: walking Seoul’s 600-year-old city wall, section by section',
      category: 'K-Pop & K-Drama',
      url: 'articles/hanyangdoseong-seoul-city-wall-walking-guide.html',
      excerpt: 'The Seoul City Wall: 18.627 km built from 1396 over Bugaksan, Inwangsan, Namsan and Naksan, about 70% surviving. The six numbered sections — Baegak (4.7 km, seasonal hours), Naksan (2.1 km), Heunginjimun (1.8 km), Namsan (4.2 km), Sungnyemun (1.8 km) and Inwangsan (4.0 km) — the eight gates including Sukjeongmun, Heunginjimun, Sungnyemun and lost Donuimun, the inscribed stones, the Hanyangdoseong Museum, free completion certificate and stamp tour, and the UNESCO decision due July 2027.'
    },
    {
      title: 'Seoul in summer: monsoon rain, heat and how locals stay cool',
      category: 'Beauty & Shopping',
      url: 'articles/seoul-summer-guide-june-august.html',
      excerpt: 'Summer in Seoul, June to August: the jangma monsoon (normal 25 June–26 July; 2026: 1–26 July) and July’s 414 mm of rain, the new 2026 heat, severe-heat and tropical-night warnings, cooling shelters and shade, Cheonggyecheon, the Han River pools (₩3,000–5,000; Jamwon closed in 2026) and the ₩3,000 Hangang Bus, summer palace hours (Deoksugung and Changgyeonggung until 21:00; Jongmyo general admission July–August), rainy-day museums, the Hangang Festival, Seoul Summer Beach, naengmyeon, bingsu and the three bok days.'
    },
    {
      title: 'Incheon in a day: Chinatown, the open port and the sea',
      category: 'Neighborhoods',
      url: 'articles/incheon-day-trip-chinatown-open-port-wolmido-guide.html',
      excerpt: 'A day trip from Seoul to old Incheon on Line 1: Incheon Chinatown and jajangmyeon, gonggalppang and dakgangjeong at Sinpo Market; Songwol-dong Fairy Tale Village; Freedom Park; the five open-port museums for ₩3,400; Wolmido and the Wolmi Sea Train (₩11,000 weekday, closed Mondays); Songdo Central Park and the National Museum of World Writing; fares, hours and five mistakes.'
    },
    {
      title: 'Korean public holidays: Seollal, Chuseok and what closes when',
      category: 'Travel Essentials',
      url: 'articles/seoul-public-holidays-seollal-chuseok-closures-guide.html',
      excerpt: 'Korean public holidays 2027: Seollal on 7 February (holiday 6–9 February, substitute day 9 February) and Chuseok on 15 September (holiday 14–16 September); how substitute holidays work; Seollal and Chuseok customs and food; what closes and what stays open; free palace opening during the holidays; Korail holiday ticket sale, toll-free expressways and extended Seoul last trains; a week-by-week plan and five mistakes.'
    },
    {
      title: 'Korean soups and stews: jjigae, tang and how to order them',
      category: 'Local Eats',
      url: 'articles/korean-soups-stews-guide-jjigae-tang.html',
      excerpt: 'Korean soups and stews explained: guk, tang, jjigae and jeongol; doenjang jjigae, kimchi jjigae, sundubu, budae jjigae and yukgaejang; seolleongtang, gomtang, galbitang and samgyetang with the 2027 boknal dates (20 July, 30 July, 9 August); gamjatang and dakhanmari; how to eat a bowl, ordering phrases, Seoul old houses, 2026 prices and five mistakes.'
    },
    {
      title: 'Seoul’s Confucian shrines: how to visit Jongmyo, Munmyo and Sajikdan',
      category: 'K-Pop & K-Drama',
      url: 'articles/seoul-confucian-shrines-jongmyo-munmyo-sajikdan-guide.html',
      excerpt: 'Seoul’s three Confucian state shrines: Jongmyo for the royal ancestors (2027 rites on 2 May and 6 November, free on Wednesdays, time-slot tours and English times), Munmyo at Sungkyunkwan with its restored Daeseongjeon and Seokjeon, Sajikdan and the Sajik Daeje on 25 September 2027, a half-day walking route, etiquette and costs.'
    },
    {
      title: 'Seoul in autumn: foliage timing, ginkgo streets, palaces and October–November planning',
      category: 'Beauty & Shopping',
      url: 'articles/seoul-autumn-foliage-guide-october-november.html',
      excerpt: 'Autumn in Seoul: October and November temperatures and sunset times, when the maples and ginkgoes peak on Bukhansan and in the city, palace hours and Changdeokgung Huwon booking, Deoksugung’s stone-wall road, ginkgo streets, Seoul Forest, Olympic Park, Seonyudo, Haneul Park’s silver grass festival, Namsan, Hwadam Forest, the season’s festivals, crowd timing, autumn food prices, a three-day route and costs.'
    },
    {
      title: 'The DMZ from Seoul: Paju’s Third Tunnel, Dora Observatory and the Panmunjom question',
      category: 'Neighborhoods',
      url: 'articles/dmz-day-trip-from-seoul-guide.html',
      excerpt: 'DMZ day trip from Seoul in 2026–27: why Panmunjom (JSA) is still closed, Paju’s DMZ Peace Tour fares from 1 January 2027 (₩12,000 on foot, ₩15,000 with the tunnel lift), departures and the January walk-up rule, passport and photography rules, the Third Tunnel, Dora Observatory, Unification Village, the Peace Gondola and Camp Greaves, and the Odusan and Aegibong observatories.'
    },
    {
      title: 'Leaving Seoul: Incheon Airport check-in, tax refund, luggage and departure-day guide',
      category: 'Travel Essentials',
      url: 'articles/seoul-departure-day-incheon-airport-tax-refund-luggage-guide.html',
      excerpt: 'Departure day at Incheon Airport in 2026–27: T1 and T2 airlines after Asiana moved to Terminal 2, how early to arrive, check-in cut-offs and SmartPass, the Seoul Station City Airport Terminal, luggage storage and same-day delivery, tax-refund kiosks and customs checks, kimchi and liquids, power-bank rules for 2026 and 2027, AREX and night buses, and Gimpo.'
    },
    {
      title: 'Korean noodles in Seoul: naengmyeon, kalguksu, jajangmyeon and how to order',
      category: 'Local Eats',
      url: 'articles/seoul-korean-noodles-guide-naengmyeon-kalguksu-jajangmyeon.html',
      excerpt: 'Korean noodles in Seoul in 2026: Pyongyang and Hamhung naengmyeon houses (Woo Lae Oak, Eulmildae, Pildong Myeonok, Ojangdong), Myeongdong Kyoja, Namdaemun and Gwangjang market kalguksu, jajangmyeon and jjamppong prices, kongguksu, makguksu, Han River ramyeon, Chamgagyeok averages and ordering phrases.'
    },
    {
      title: 'Seoul’s temples and templestay guide: Jogyesa, Jingwansa, Bongeunsa and how to visit respectfully',
      category: 'K-Pop & K-Drama',
      url: 'articles/seoul-temples-templestay-etiquette-guide.html',
      excerpt: 'Seoul temples and templestay: Jogyesa, Bongeunsa, Jingwansa, Hwagyesa and Gilsangsa, how to visit respectfully, day and overnight programmes and 2026–27 prices, free tea with a monk, booking and refunds, lantern season and what a day or night costs.'
    },
    {
      title: 'Seoul in spring: cherry blossoms, timing, crowd strategy and packing',
      category: 'Beauty & Shopping',
      url: 'articles/seoul-spring-cherry-blossom-guide.html',
      excerpt: 'Spring in Seoul: the Korea Meteorological Administration\u2019s average bloom dates and the last four years, Yeouido\u2019s 1.7 km Yunjung-ro, Seokchon Lake, palace spring hours and closures, the N Seoul Tower closure, crowd strategy, dust and pollen kit, the 2027 holidays, a three-day route and costs.'
    },
    {
      title: 'Hongdae, Yeonnam-dong and Mangwon: a day across west Seoul',
      category: 'Neighborhoods',
      url: 'articles/hongdae-yeonnam-mangwon-west-seoul-guide.html',
      excerpt: 'West Seoul in one day: Hongdae\u2019s walking street and its four busking zones under the 2026 lottery rules, Yeonnam-dong and the Gyeongui Line Forest Park, Mangwon Market stalls and prices, Mangnidan-gil, Mangwon Hangang Park, Seoul Battleship Park, the Hangang Bus winter timetable, exits and costs.'
    },
    {
      title: 'Seoul subway guide: fares, Line 9 express, transfers, last trains and rush hour',
      category: 'Travel Essentials',
      url: 'articles/seoul-subway-guide-fares-transfers-express-lines.html',
      excerpt: 'Seoul\u2019s subway in 2026: the \u20a91,550 card fare and \u20a91,650 single-use ticket, the 15-minute re-entry rule, the October 2026 Climate Card change, Line 9\u2019s express train, the longest transfers, rush hour, last trains by station, lifts, lockers and toilets.'
    },
    {
      title: 'Korean fried chicken in Seoul: chimaek, chains, Han River delivery and how to order',
      category: 'Local Eats',
      url: 'articles/korean-fried-chicken-chimaek-seoul-guide.html',
      excerpt: 'Korean fried chicken in Seoul in 2026: huraideu, yangnyeom, ganjang, honey combo and the rest, what one chicken weighs, five chains\u2019 store prices from 17,900 to 25,000 won, ordering on Baemin or Shuttle Delivery, the 17 Han River delivery zones, Korean phrases, costs and mistakes.'
    },
    {
      title: 'Changgyeonggung, Jongmyo and Seosulla-gil: Seoul\u2019s quieter royal loop',
      category: 'K-Pop & K-Drama',
      url: 'articles/changgyeonggung-jongmyo-seosulla-gil-guide.html',
      excerpt: 'A winter 2026 loop through Changgyeonggung, Jongmyo and Seosulla-gil: the palace\u2019s 21:00 closing and the Daeonsil glasshouse\u2019s winter hours, Jongmyo\u2019s reopened Jeongjeon and timed tours, the Monday\u2013Tuesday closing trap, the Yulgok-ro wall-path gate, routes, costs and mistakes.'
    },
    {
      title: 'Seongsu-dong and Seoul Forest: K-beauty flagships, pop-ups and a day in the park',
      category: 'Beauty & Shopping',
      url: 'articles/seongsu-dong-seoul-forest-kbeauty-shopping-guide.html',
      excerpt: 'A day in Seongsu-dong and Seoul Forest in 2026: Olive Young N Seongsu\u2019s floors and hours, Amore Seongsu\u2019s closure until late January 2027, the Dior, Tamburins and Musinsa flagships, the park\u2019s winter timetable, the Seongsu overpass at sunset, and the instant tax refund rules.'
    },
    {
      title: 'Bukchon, Samcheong-dong and Seochon: one day across Seoul\u2019s hanok belt',
      category: 'Neighborhoods',
      url: 'articles/bukchon-samcheong-seochon-hanok-day-guide.html',
      excerpt: 'Walking Seoul\u2019s hanok belt in 2026: Bukchon\u2019s Red Zone visiting hours (10:00\u201317:00) and the 100,000-won fine, Gyeongbokgung and Changdeokgung winter hours and closed days, Samcheong-dong\u2019s free galleries and MMCA, the closed Cheong Wa Dae and open Sarangchae, Seochon\u2019s writers\u2019 houses, Tongin Market\u2019s yeopjeon lunchbox, and the Inwangsan ridge at dusk.'
    },
    {
      title: 'Beyond Seoul: KTX, express buses and four cities you can do in a day',
      category: 'Travel Essentials',
      url: 'articles/beyond-seoul-ktx-express-bus-day-trips.html',
      excerpt: 'The KTX and express bus network after the 2026 changes: Seoul\u2019s four stations, booking on korail.com and KORAIL+ with a foreign card, the two-month ticket window, fares to Gangneung, Jeonju, Gyeongju and Busan, luggage and refund rules, the KOBUS payment trap, and four day trips by train or bus.'
    },
    {
      title: 'Temple food in Seoul: the five vegetables it leaves out, and where to try it',
      category: 'Local Eats',
      url: 'articles/seoul-temple-food-vegan-guide.html',
      excerpt: 'Korean temple food explained: no meat, fish, egg, dairy or five pungent vegetables, no fish sauce or MSG. Balwoo Gongyang, Sanchon, Maji, Aseungji, Osegyehyang and Vegan Kitchen with 2026 hours and prices, the four bowls of balwoo gongyang, Jogyesa, Jingwansa and Gilsangsa temple-stay kitchens, and how to order vegan food without anchovy stock.'
    },
    {
      title: 'The National Museum of Korea: the real objects behind the K-dramas',
      category: 'K-Pop & K-Drama',
      url: 'articles/national-museum-korea-yongsan-guide.html',
      excerpt: 'Free entry and Wednesday and Saturday nights at the National Museum in Yongsan, the two national-treasure pensive bodhisattvas in the Room of Quiet Contemplation, which galleries are closed until March 2027, the winter exhibitions, the War Memorial, the closed Hangeul Museum, and the parks and river walk around them.'
    },
    {
      title: 'What to take home from Seoul: souvenirs that survive the trip',
      category: 'Beauty & Shopping',
      url: 'articles/seoul-souvenirs-crafts-food-gifts-packing-guide.html',
      excerpt: 'Insadong craft shops and the prices on the label, the National Museum of Korea MU:DS shops, Gyeongdong Market for ginseng, dried fish and herbs, the 15,000-won tax refund, and the 100 ml carry-on and customs rules that decide what actually gets home.'
    },
    {
      title: 'Namsan and Namsangol: a half-day in central Seoul that ends after dark',
      category: 'Neighborhoods',
      url: 'articles/namsan-namsangol-central-seoul-half-day-route.html',
      excerpt: 'Namsangol Hanok Village and its five relocated houses, the Hanyangdoseong wall and Baekbeom Square, N Seoul Tower at sunset and its 2027 renovation, the cable car to Myeongdong Cathedral and kalguksu, and the Cheonggyecheon lanterns — with winter hours, fares and closures.'
    },
    {
      title: 'Korea on your phone: eSIM, maps, taxis, delivery and the phone-number wall',
      category: 'Travel Essentials',
      url: 'articles/korea-on-your-phone-esim-maps-taxis-delivery-guide.html',
      excerpt: 'eSIM prices from SK Telecom, KT and LG U+ and when a 010 number helps, Naver Map and KakaoMap in English, k.ride, Kakao T, Uber and TABA, Baemin guest orders, Shuttle and Creatrip delivery, CatchTable Global, Papago, the 1330 helpline, public Wi-Fi, and the Korean identity verification a visitor SIM cannot pass.'
    },
    {
      title: 'A 3-day Seoul itinerary for K-pop and K-drama fans',
      category: 'K-Pop & K-Drama',
      url: 'articles/first-time-seoul-kpop-kdrama-itinerary.html',
      excerpt: 'Han River ramyeon, the Bukchon lanes, Seongsu and Hongdae — a realistic 72-hour route.'
    },
    {
      title: 'Seoul’s K-drama filming locations, scene by scene',
      category: 'K-Pop & K-Drama',
      url: 'articles/seoul-kdrama-filming-locations-guide.html',
      excerpt: 'Gyeongbokgung, Bukchon, the Deoksugung stone wall, Namsan and Jamsu Bridge — exits, hours and 2026 visitor rules.'
    },
    {
      title: 'How to get around Korea in 2026: T-money, Climate Card, KTX and the apps that matter',
      category: 'Travel Essentials',
      url: 'articles/korea-transport-tmoney-ktx-apps-2026.html',
      excerpt: 'Fares, airport trains, booking KTX, Naver Map, Kakao T, Papago and the 1330 hotline.'
    },
    {
      title: 'Beyond Myeongdong: the Seoul markets where locals actually eat',
      category: 'Local Eats',
      url: 'articles/seoul-street-food-local-markets-guide.html',
      excerpt: 'Gwangjang, Mangwon, Tongin and Namdaemun — what to order and what to pay.'
    },
    {
      title: 'Korean BBQ in Seoul: the cuts, the rules, the right order',
      category: 'Local Eats',
      url: 'articles/seoul-korean-bbq-guide-ordering-etiquette.html',
      excerpt: 'Samgyeopsal, moksal and galmaegisal explained, the two-serving rule, Mapo and Majang-dong, and what a table costs in 2026.'
    },
    {
      title: 'Incheon Airport to Seoul: the arrival-day guide',
      category: 'Travel Essentials',
      url: 'articles/incheon-airport-to-seoul-arrival-guide.html',
      excerpt: 'The e-Arrival Card, Terminal 1 vs 2, AREX fares, limousine and night buses, taxi prices and the last train.'
    },
    {
      title: 'Suwon Hwaseong: a day trip inside the walls',
      category: 'Neighborhoods',
      url: 'articles/suwon-hwaseong-day-trip-from-seoul.html',
      excerpt: 'Subway, train and bus fares, the palace and its 11:00 performance, the 5.74km wall loop, archery, the fortress trolley, wang-galbi and the last train home.'
    },
    {
      title: 'Hanbok in Seoul: renting it, wearing it, and where to shoot it',
      category: 'K-Pop & K-Drama',
      url: 'articles/seoul-hanbok-rental-palace-photo-guide.html',
      excerpt: 'Five rental shops and 2026 prices, the exact outfit that gets you into the palaces free, Bukchon visiting hours, winter layering and the courtyards that photograph best.'
    },
    {
      title: 'Seoul’s café culture: how a Korean café actually works',
      category: 'Local Eats',
      url: 'articles/seoul-cafe-culture-guide.html',
      excerpt: 'Seat first, pay at the kiosk, collect with a buzzer, clear your tray: the five-step sequence, the one-drink rule, americano prices from ₩1,500 to ₩9,000, hanok cafés in Ikseon-dong, bakeries and Insadong tea houses.'
    },
    {
      title: 'Money in Korea: cards, cash, ATMs and the tax refund',
      category: 'Travel Essentials',
      url: 'articles/korea-money-cards-atms-tax-refund-guide.html',
      excerpt: 'Foreign cards and the terminals that refuse them, the airport exchange rate against a city bank, Global ATM fees, T-money, Climate Card, WOWPASS, NAMANE, and the ₩15,000 / ₩1,000,000 / ₩5,000,000 rules behind the VAT refund.'
    },
    {
      title: 'Jamsil, Seokchon Lake and Gangnam: Seoul’s southeast in a day',
      category: 'Neighborhoods',
      url: 'articles/jamsil-seokchon-lake-gangnam-day-guide.html',
      excerpt: 'A lake that was the Han River until 1971, Baekje tombs under the 555m Lotte World Tower, Seoul Sky prices and sunset timing, Lotte World in winter, the free temple across from COEX, Starfield Library, K-Star Road, the Gangnam underground mall and lamb skewers in Bangi-dong.'
    },
    {
      title: 'Seoul in winter: how the cold rewrites the day',
      category: 'Seasons & Winter',
      url: 'articles/seoul-winter-guide-december-february.html',
      excerpt: 'December to February temperatures and sunset times, the 1,000-won Seoul Plaza rink, the lantern festival and Christmas markets, palace winter hours, jjimjilbangs and street-food prices.'
    },
    {
      title: 'Seoul shopping beyond Olive Young: department stores, arcades, Daiso and duty free',
      category: 'Beauty & Shopping',
      url: 'articles/seoul-shopping-department-stores-arcades-daiso.html',
      excerpt: 'Lotte, Shinsegae and The Hyundai Seoul with 2026 hours, Goto Mall and the Gangnam arcade, Daiso’s six price tiers, Korean pharmacies, duty free and the $800 allowance, Dongdaemun’s retail and wholesale clocks, Namdaemun’s Sunday, Insadong, EMS and the VAT refund.'
    },
    {
      title: 'Olive Young must-buys, pharmacy staples and the instant tax refund',
      category: 'Beauty & Shopping',
      url: 'articles/olive-young-must-buys-and-tax-refund.html',
      excerpt: 'A realistic shopping list, Korean pharmacy phrases and the VAT refund rules.'
    },
    {
      title: 'Bunsik, gukbap and the ₩10,000 lunch: how Seoul eats on a normal day',
      category: 'Local Eats',
      url: 'articles/seoul-cheap-eats-bunsik-gukbap-baekban.html',
      excerpt: 'The bunsik counter and the ₩3,923 kimbap roll, the 24-hour kimbap shop, gukbap and seolleongtang at ₩10,000, baekban at ₩8,846 with free side-dish refills, the government’s cheap-price restaurant registry, the 12:00 lunch rush, eating alone, no tipping, and six things to say at the counter.'
    },
    {
      title: 'The Han River, park by park: how Seoul actually uses its riverbank',
      category: 'K-Pop & K-Drama',
      url: 'articles/seoul-han-river-parks-guide.html',
      excerpt: 'Eleven parks, not one: Banpo and the Moonlight Rainbow Fountain timetable, Jamsu Bridge without cars, Mangwon and Seoul Battleship Park, Yeouido’s lawn and fireworks, Nodeul Island, the Hangang Bus and the cruises, Ddareungi passes, delivery zones, park fines and what stays open in winter.'
    },
    {
      title: 'Where to stay in Seoul: five neighborhoods, honestly compared',
      category: 'Neighborhoods',
      url: 'articles/seoul-neighborhoods-where-to-stay.html',
      excerpt: 'Bukchon, Seochon, Ikseon-dong, Seongsu and Hongdae, by the evening you want.'
    },
    {
      title: 'About Seoul & Beyond and our editorial policy',
      category: 'About',
      url: 'about.html',
      excerpt: 'Who writes this, how we pay for it and what we will not do.'
    },
    {
      title: 'Contact the editors',
      category: 'Contact',
      url: 'contact.html',
      excerpt: 'Questions, corrections, press and partnerships.'
    },
    {
      title: 'Privacy policy, cookies and advertising',
      category: 'Legal',
      url: 'privacy-policy.html',
      excerpt: 'How we handle data, Google AdSense cookies and your choices.'
    }
  ];

  function lockBody(locked) {
    document.body.classList.toggle('is-locked', locked);
  }

  function closeAll() {
    if (searchPanel) {
      searchPanel.classList.remove('is-open');
      searchPanel.setAttribute('aria-hidden', 'true');
    }
    if (menuPanel) {
      menuPanel.classList.remove('is-open');
      menuPanel.setAttribute('aria-hidden', 'true');
    }
    if (overlay) overlay.classList.remove('is-open');
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function openSearch() {
    if (!searchPanel) return;
    closeAll();
    searchPanel.classList.add('is-open');
    searchPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    renderResults('');
    window.setTimeout(function () { if (searchInput) searchInput.focus(); }, 260);
  }

  function openMenu() {
    if (!menuPanel) return;
    closeAll();
    menuPanel.classList.add('is-open');
    menuPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }

  function renderResults(query) {
    if (!searchResults) return;
    var q = (query || '').trim().toLowerCase();
    var matches = searchIndex.filter(function (item) {
      if (!q) return true;
      return (item.title + ' ' + item.category + ' ' + item.excerpt).toLowerCase().indexOf(q) !== -1;
    });
    if (!matches.length) {
      searchResults.innerHTML = '<p class="search-empty">Nothing for “' + escapeHtml(query) + '” yet. Try “market”, “train”, “beauty” or “stay”.</p>';
      return;
    }
    searchResults.innerHTML = matches.map(function (item) {
      return '<div class="search-result"><a href="' + root + item.url + '">' +
        '<h4>' + escapeHtml(item.title) + '</h4>' +
        '<p>' + escapeHtml(item.excerpt) + '</p>' +
        '<span>' + escapeHtml(item.category) + '</span>' +
        '</a></div>';
    }).join('');
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  document.querySelectorAll('[data-search-open]').forEach(function (btn) {
    btn.addEventListener('click', openSearch);
  });
  document.querySelectorAll('[data-search-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  document.querySelectorAll('[data-menu-open]').forEach(function (btn) {
    btn.addEventListener('click', openMenu);
  });
  document.querySelectorAll('[data-menu-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  if (overlay) overlay.addEventListener('click', closeAll);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () { renderResults(this.value); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = searchResults && searchResults.querySelector('a');
        if (first) window.location.href = first.getAttribute('href');
      }
    });
    renderResults('');
  }

  /* ---------- Category filter: tabs, ?cat= links and the header menu ---------- */
  var FILTERS = ['all', 'kpop', 'eats', 'transport', 'neighborhoods', 'beauty'];
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[data-filter]'));
  var notesGrid = document.getElementById('notesGrid');
  var noteCards = Array.prototype.slice.call(document.querySelectorAll('#notesGrid [data-category]'));
  var notesSection = document.getElementById('notes');

  function samePage(pathname) {
    var norm = function (p) {
      p = String(p || '').replace(/\/index\.html$/, '/');
      return p === '' ? '/' : p;
    };
    return norm(pathname) === norm(window.location.pathname);
  }

  function setFilter(filter, updateUrl) {
    if (FILTERS.indexOf(filter) === -1) filter = 'all';
    if (!tabs.length) return;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-filter') === filter;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var shown = 0;
    noteCards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.hidden = !match;
      if (match) shown++;
    });
    if (notesGrid) {
      var empty = notesGrid.querySelector('.empty-state');
      if (!shown) {
        if (!empty) {
          empty = document.createElement('p');
          empty.className = 'empty-state';
          empty.textContent = 'No guides in this section yet — the next issue is in the works.';
          notesGrid.appendChild(empty);
        }
      } else if (empty && empty.parentNode) {
        empty.parentNode.removeChild(empty);
      }
    }
    if (updateUrl && window.history && history.replaceState) {
      var url = window.location.pathname +
        (filter === 'all' ? '' : '?cat=' + filter) + (window.location.hash || '');
      try { history.replaceState(null, '', url); } catch (e) {}
    }
  }

  function scrollToNotes() {
    if (!notesSection) return;
    var offset = notesSection.getBoundingClientRect().top + window.pageYOffset -
      (head ? head.offsetHeight : 0) - 10;
    window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
  }

  if (tabs.length) {
    var initialCat = '';
    try {
      initialCat = (new URLSearchParams(window.location.search).get('cat') || '').toLowerCase();
    } catch (e) {
      initialCat = '';
    }
    if (initialCat) setFilter(initialCat, false);

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setFilter(tab.getAttribute('data-filter'), true);
      });
    });

    /* Header and mobile-menu topic links point at index.html?cat=…#notes.
       On the homepage, switch the filter in place instead of reloading. */
    document.addEventListener('click', function (e) {
      var node = e.target;
      while (node && node !== document && node.tagName !== 'A') node = node.parentNode;
      if (!node || node.tagName !== 'A') return;
      var href = node.getAttribute('href') || '';
      if (href.indexOf('cat=') === -1) return;
      var url;
      try {
        url = new URL(href, window.location.href);
      } catch (err) {
        return;
      }
      if (!samePage(url.pathname)) return;
      var cat = (url.searchParams.get('cat') || '').toLowerCase();
      if (!cat) return;
      e.preventDefault();
      closeAll();
      setFilter(cat, false);
      if (url.hash === '#notes' || !url.hash) scrollToNotes();
      if (window.history && history.replaceState) {
        try {
          history.replaceState(null, '', window.location.pathname + '?cat=' + cat + '#notes');
        } catch (err2) {}
      }
    });
  }

  /* ---------- Reading progress ---------- */
  var progress = document.querySelector('.progress');
  if (progress) {
    var updateProgress = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }

  /* ---------- Table of contents highlight ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length) {
    var targets = tocLinks.map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    }).filter(Boolean);

    if (targets.length && 'IntersectionObserver' in window) {
      var tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        });
      }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
      targets.forEach(function (t) { tocObserver.observe(t); });
    }
  }

  /* ---------- Share buttons ---------- */
  document.querySelectorAll('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-share');
      var url = window.location.href;
      var title = document.title;
      if (type === 'copy') {
        var done = function () {
          var original = btn.getAttribute('aria-label');
          btn.setAttribute('aria-label', 'Link copied');
          btn.classList.add('is-copied');
          window.setTimeout(function () {
            btn.setAttribute('aria-label', original);
            btn.classList.remove('is-copied');
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, done);
        } else {
          var tmp = document.createElement('textarea');
          tmp.value = url;
          document.body.appendChild(tmp);
          tmp.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(tmp);
          done();
        }
      } else if (type === 'x') {
        window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'facebook') {
        window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'email') {
        window.location.href = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url);
      }
    });
  });

  /* ---------- Contact form (composes an email) ---------- */
  var contactForm = document.querySelector('[data-contact]');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = contactForm.querySelector('.form-status');
      var name = (contactForm.querySelector('[name="name"]') || {}).value || '';
      var email = (contactForm.querySelector('[name="email"]') || {}).value || '';
      var topic = (contactForm.querySelector('[name="topic"]') || {}).value || 'General';
      var message = (contactForm.querySelector('[name="message"]') || {}).value || '';
      if (!name.trim() || !message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
        if (status) {
          status.textContent = 'Please add your name, a valid email and a message.';
          status.classList.add('is-error');
        }
        return;
      }
      var body = 'Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\n' + message;
      window.location.href = 'mailto:hello@seoullocaledit.com?subject=' +
        encodeURIComponent('[Seoul & Beyond] ' + topic) + '&body=' + encodeURIComponent(body);
      if (status) {
        status.classList.remove('is-error');
        status.textContent = 'Your email app should open with the message ready — press send and it reaches us.';
      }
    });
  }
})();
