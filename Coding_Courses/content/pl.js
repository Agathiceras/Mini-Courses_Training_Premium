/* =====================================================================
   SZKOLENIE MINI-COURSES · CODING & TECHNOLOGY — TREŚĆ (Polski)
   Silnik: ../../assets/engine.js · prawdziwy materiał lekcji: ../../assets/lessons-vibe.js
   - Tłumacz TYLKO tekst w cudzysłowach. Zachowaj klucze, id, {znaczniki}, linki,
     nazwy plików, tagi HTML i liczby po  a:  (0 = pierwsza opcja).
   - Sprawdziany modułów: tutor najpierw odpowiada na wszystkie pytania, potem sprawdza. Widać
     tylko wynik: żadna odpowiedź nie jest oznaczona jako dobra lub zła. Próg zaliczenia: passPct (80%).
   - Każdy krok ma trzy części: exp (Wyjaśnienie) · ex (Przykład) · you (Twoja kolej).
     Każdy krok otwiera się dopiero po rozwiązaniu „Twojej kolei” w poprzednim kroku.
   - ?region=uk|usa|apac|it|pl zmienia ID kursu i link do symulatora BO.
   - ?review=1 : tryb przeglądu dla zespołu (wszystko otwarte, sprawdziany zaliczone, nic nie jest zapisywane).
   ===================================================================== */
window.EM2 = {
  id: "mini-courses-coding",          // LMS training id
  lang: "pl",
  title: "Mini-kursy Coding & Technology",
  chip: "Szkolenie dla tutorów · Mini-kursy",
  footer: "kodland · Szkolenie Mini-kursy · Coding & Technology",
  passPct: 80,

  regions: {
    uk:   { badge: "UK", name: "Wielka Brytania" },
    usa:  { badge: "US", name: "Stany Zjednoczone" },
    apac: { badge: "APAC", name: "Azja i Pacyfik" },
    it:   { badge: "IT", name: "Włochy" },
    pl:   { badge: "PL", name: "Polska" }
  },

  ui: {
    stepOf: "Krok {n} z {total}",
    nextUp: "Następny krok",
    finish: "Zakończ szkolenie",
    back: "← Wstecz",
    next: "Dalej →",
    start: "Zaczynamy →",
    welcome: "Witamy",
    done: "Gotowe",
    keyTakeaway: "Najważniejsza myśl:",
    howTitle: "Każdy krok działa tak samo",
    outcomesTitle: "Chcemy, żeby twoje lekcje były świetne, a wszystko poszło ci dobrze. Po tym szkoleniu:",
    secs: {
      exp: ["💡", "Wyjaśnienie", "Co musisz wiedzieć"],
      ex:  ["👀", "Przykład", "Zobacz to w praktyce"],
      you: ["✍️", "Twoja kolej", "Spróbuj samodzielnie"]
    },
    regionLine: "{badge} · {name}",
    changeVersion: "Zmień wersję",
    menu: "Menu",
    menuHide: "Ukryj menu: treść zajmie cały ekran",
    menuShow: "Pokaż menu",
    reviewMode: "Tryb przeglądu",
    reviewTip: "Każdy krok jest otwarty, a każdy sprawdzian jest już zaliczony z dobrymi odpowiedziami, więc możesz swobodnie przeglądać treść. Nic nie jest zapisywane ani wysyłane do LMS.",
    viewTutor: "👩‍🏫 Co widzisz ty",
    viewStudent: "🧒 Co widzi uczeń",
    tnLabel: "Teacher notes",
    cardN: "Karta {n}",
    lessonN: "Lekcja {n}",
    bonus: "Lekcja bonusowa",
    timelineHint: "Kliknij lekcję, aby zobaczyć, co się w niej dzieje, jaki ma cel i z czym wychodzi każdy uczeń.",
    happens: "Co się dzieje",
    goal: "Cel lekcji",
    result: "Każdy uczeń wychodzi z",
    openProject: "Otwórz i zagraj",
    fileBox: "Upuść tu plik lub kliknij, aby go wgrać",
    choose: "Wybierz…",
    openBo: "Otwórz {name} w BO · kurs {id}",
    idSoon: "ID wkrótce",
    boRegion: "ID kursu dla twojej wersji ({badge} · {region}): {id}. Porównaj je z ID kursu twojej grupy.",
    idsTitle: "Film pokazuje przykładowy kurs.",
    idsText: "W prawdziwych lekcjach używaj ID kursu swojej wersji ({region}):",
    idsNote: "🔎 Zawsze porównaj je z ID kursu swojej grupy, zanim zaczniesz przygotowywać lekcję.",
    videoSoon: "Film wkrótce: link zostanie dodany tutaj.",
    quizRight: "✅ Dobrze! ",
    quizWrong: "❌ Jeszcze nie. Przejrzyj treść powyżej i spróbuj ponownie.",
    wrongMark: "",
    checkAnswers: "Sprawdź moje odpowiedzi",
    answered: "Odpowiedzi: {n}/{total}",
    retry: "↺ Spróbuj ponownie",
    checkPass: "✅ Poprawnych odpowiedzi: {right}/{total}. Świetna robota!",
    checkFail: "❌ Poprawnych odpowiedzi: {right}/{total}. Potrzebujesz {pct}%. Przejrzyj treść powyżej i spróbuj ponownie.",
    checkLocked: "🔒 Najpierw ukończ krok powyżej.",
    checksHint: "Zaznacz każdą linijkę, aby zakończyć szkolenie.",
    surveyTag: "Twoja opinia · nie ma złych odpowiedzi",
    lockRule: "Każdy krok otwiera się, gdy rozwiążesz „Twoją kolej” w poprzednim kroku.",
    lockedNext: "Rozwiąż „Twoją kolej”, aby otworzyć następny krok.",
    lockedStep: "🔒 Ten krok otworzy się po rozwiązaniu „Twojej kolei” w poprzednim kroku.",
    startLocked: "",
    finalTitle: "Szkolenie ukończone! 🎉",
    finalText: "Wróć teraz na <b>platformę LMS</b> i przejdź do kolejnego kroku.",
    close: "Zamknij",
    videoOpen: "Otwórz w nowej karcie ↗",
    zoom: "Powiększ",
    devLink: "🛠 Deweloper",
    devAll: "Oznacz wszystko jako gotowe"
  },

  intro: {
    kicker: "Ścieżka Coding & Technology",
    title: "Przygotuj się do prowadzenia Vibe Coding",
    lead: "Skoro tu jesteś, wiesz już, jak działa nowy format kursów: znasz go z własnych lekcji albo masz właśnie za sobą szkolenie podstawowe EM. W tym krótkim szkoleniu przygotujemy cię tak, żeby <b>Vibe Coding</b> nie miał przed tobą tajemnic, a twoja pierwsza lekcja była wspaniała.",
    meta: ["⏱ Około 50 min, z Lekcją 1 do samodzielnej nauki", "6 kroków", "5 sprawdzianów modułów", "Po szkoleniu podstawowym EM"],
    outcomes: [
      "Będziesz wiedzieć, o czym jest mini-kurs Vibe Coding i jakie ma cele",
      "Przygotujesz się do poprowadzenia pierwszej lekcji",
      "Będziesz dokładnie wiedzieć, na czym się skupić, żeby uzyskać świetną ocenę jakości"
    ]
  },

  /* ================= KURS ================= */
  courses: {
    vibe: {
      icon: "🤖", name: "Vibe Coding",
      bo: { uk: "2328", usa: "2329", apac: "2323", it: "2330", pl: "2331" },
      lessons: [
        { title: "Twój pierwszy runner z AI", meta: "60 min · 11 kart + praca domowa",
          happens: "Uczysz uczniów, jak stworzyć pierwszy projekt w Kodland Sparks, porównać zły prompt z dobrym, poznać części promptu i zaplanować własną grę wideo.",
          goal: "Zamienić jasny prompt w działającą grę i naprawić pierwszy błąd z pomocą AI.",
          result: "Własna gra typu runner (skok, przeszkody, wynik, Game Over i Restart), opublikowana w Sparks jako <b>V1</b>, czyli <b>wersja 1</b> gry, z linkiem w karcie." },
        { title: "Prompty i nowe funkcje", meta: "60 min · praca domowa",
          happens: "Pokazujesz uczniom, jak pracować małymi krokami i co sprawia, że prompt jest naprawdę dobry. Proszą AI o plan i dodają nową mechanikę, rosnącą prędkość i ekran startowy.",
          goal: "Dodawać funkcje po jednym prompcie i testować każdą zmianę.",
          result: "<b>V2</b> (wersja 2) runnera, z nową mechaniką, rosnącą prędkością i ekranem startowym. V1 zostaje w ich portfolio." },
        { title: "Styl, struktura i twój bohater", meta: "60 min · praca domowa",
          happens: "Uczniowie odkrywają, za co odpowiadają HTML, CSS i JavaScript: dzielą kod na trzy zakładki, ręcznie zmieniają kolor w CSS, zmieniają styl gry i wprowadzają bohatera, którego sami narysowali.",
          goal: "Zrozumieć, za co odpowiadają HTML, CSS i JavaScript.",
          result: "<b>V3</b> (wersja 3): runner w trzech zakładkach, z ich własnym bohaterem biegnącym w grze." },
        { title: "Świat twojej gry", meta: "60 min · praca domowa",
          happens: "Uczniowie tworzą świat swojej gry: rysują tło i przeszkody, podłączają je do projektu i testują mechaniki po każdej zmianie.",
          goal: "Dodać świat gry, nie psując mechanik.",
          result: "<b>V4</b> (wersja 4), z własnym tłem i przeszkodami z obrazków, opublikowana w Sparks." },
        { title: "Strona twojej gry", meta: "60 min · praca domowa",
          happens: "Czas na dopracowanie i prezentację! Uczniowie testują grę jak prawdziwi gracze, naprawiają błędy, próbują poziomów Easy i Hard, piszą opis z zasadami, tworzą okładkę i grają w gry kolegów.",
          goal: "Dopracować i zaprezentować skończoną grę.",
          result: "Skończona gra z własną stroną w Sparks: okładką i opisem z zasadami." }
      ],
      bonus: { title: "Złóż swoją grę", meta: "Nauka samodzielna · w domu",
        happens: "To <b>lekcja bonusowa</b> dla uczniów, w której łączą wszystko, czego nauczyli się na mini-kursach. To <b>lekcja do samodzielnej nauki</b>, więc <b>ty jej nie prowadzisz</b>: uczniowie robią ją w domu. Ci, którzy uczęszczali też na Pixel Art i Sound Design, otwierają swój runner i dodają własną grafikę, muzykę i efekty dźwiękowe.",
        goal: "Połączyć trzy kursy w jednej grze.",
        result: "Runner z własną grafiką, muzyką i dźwiękami, ze wszystkimi działającymi mechanikami, opublikowany z opisem tego, co dodał każdy kurs." }
    }
  },

  steps: [
    /* ================= 1 ================= */
    { id: "vibe-meet", g: "🤖 Vibe Coding", t: "Poznaj kurs", k: "5 min",
      bridge: "Poznajmy <b>Vibe Coding</b>: o czym jest i co każdy uczeń ma w rękach na końcu.",
      exp: [
        { t: "html", html: "<div class=\"goal\">🏁 Na końcu: własna gra typu runner, zbudowana z pomocą AI i opublikowana z własną stroną w Kodland Sparks.</div>" },
        { t: "facts", items: ["Wiek 8–17 lat", "5 lekcji × 60 min + lekcja bonusowa", "Doświadczenie w programowaniu niepotrzebne", "Lekcje grupowe, prowadzone przez ciebie", "Kodland Sparks Studio", "Asystent AI Aiko · mentor AI", "HTML · CSS · JavaScript"] },
        { t: "html", html: "<p>Mini-kurs Vibe Coding jest przeznaczony dla uczniów w wieku od <b>8 do 17 lat</b>, którzy chcą eksperymentować z kodem i AI oraz zbudować swoją <b>pierwszą grę typu runner</b>. Po drodze poznają, jak naprawdę wygląda programowanie z AI: jak pisać <b>jasne prompty</b>, jak dodawać nowe funkcje do gry wideo oraz jak ją testować i naprawiać błędy, rozmawiając z AI. Żadnej składni do zapamiętywania!</p><p>Na końcu każdy uczeń ma grę z <b>własnym stylem, bohaterem i światem</b>, podzieloną na <b>HTML, CSS i JavaScript</b>, oraz własną <b>stronę projektu w Kodland Sparks</b>.</p>" }
      ],
      ex: [
        { t: "html", html: "<p>To przykłady projektów, które uczniowie tworzą pod koniec kursu. Otwórz je, zagraj i oswój się z tym, jak wygląda świetny rezultat.</p>" },
        { t: "projects", items: [
          { title: "Crystal Dash — 16-bit Runner", img: "../media/vibe-crystal-dash.jpg", href: "https://portfolio.kodland.org/DeBohpodast/cmrn729cf004mqv3fp20b1em3" },
          { title: "Game 3 Web", img: "../media/vibe-game3web.jpg", href: "https://portfolio.kodland.org/DeBohpodast/cmrn7ywpd007yqv3fvuanrprs" }
        ]}
      ],
      sub: { ex: "Co zbudują twoi uczniowie" },
      you: [
        { t: "check", id: "vibe-course", title: "Sprawdzian modułu: poznaj Vibe Coding",
          intro: "Cztery szybkie pytania o kurs. Odpowiedz na wszystkie, a potem sprawdź. Potrzebujesz {pct}%.",
          questions: [
            { q: "Dla kogo jest przeznaczony Vibe Coding?",
              o: ["Dla uczniów w wieku 8–17 lat, bez potrzeby doświadczenia w programowaniu",
                  "Dla uczniów w wieku 14–17 lat, którzy już znają JavaScript",
                  "Dla uczniów w wieku 6–8 lat, którzy uczą się czytać",
                  "Tylko dla uczniów, którzy ukończyli inny kurs programowania"],
              a: 0 },
            { q: "Co buduje każdy uczeń podczas kursu?",
              o: ["Zestaw grafik pixel art do gry, na jednej stronie",
                  "Stronę internetową o swoim ulubionym hobby",
                  "Własną grę typu runner, zbudowaną z pomocą AI",
                  "Film wyjaśniający, jak działa gra typu runner"],
              a: 2 },
            { q: "Jak uczniowie dostają kod swojej gry?",
              o: ["Kopiują go linijka po linijce z ekranu tutora",
                  "Piszą jasne prompty, AI zamienia je w kod, a oni go testują",
                  "Najpierw uczą się składni na pamięć, potem wpisują całą grę",
                  "Pobierają gotową grę i zmieniają tylko jej nazwę"],
              a: 1 },
            { q: "Jak wygląda skończona gra?",
              o: ["Ta sama gra dla każdego ucznia, z tym samym bohaterem",
                  "Tylko kod, udostępniony na czacie tutorowi",
                  "Wydrukowana lista promptów napisanych przez ucznia",
                  "Własny styl, bohater i świat, w HTML, CSS i JavaScript, ze stroną w Sparks"],
              a: 3 }
          ]}
      ],
      key: "Jedna gra, która rośnie z każdą lekcją: od pierwszego promptu do skończonej strony gry w Sparks." },

    /* ================= 2 ================= */
    { id: "vibe-lessons", g: "🤖 Vibe Coding", t: "Kurs, lekcja po lekcji", k: "8 min",
      bridge: "Przejdź teraz przez lekcje, żeby zawsze było jasne, gdzie są uczniowie i dokąd zmierzają.",
      exp: [
        { t: "timeline", c: "vibe" }
      ],
      you: [
        { t: "check", id: "vibe-lessons", title: "Sprawdzian modułu: lekcje",
          intro: "Cztery pytania o przebieg kursu. Odpowiedz na wszystkie, a potem sprawdź. Potrzebujesz {pct}%.",
          questions: [
            { q: "Na końcu Lekcji 1 uczniowie publikują grę jako <b>V1</b>. Co oznacza V1?",
              o: ["Wersja 1: pierwsza działająca wersja ich własnej gry",
                  "Widoczność 1: tylko tutor może zobaczyć grę",
                  "Wideo 1: nagranie ucznia grającego w grę",
                  "Poziom 1: najłatwiejszy poziom gotowej gry"],
              a: 0 },
            { q: "Co uczniowie dodają do swojego runnera na <b>Lekcji 2</b>?",
              o: ["Własnoręcznie narysowane tło i przeszkody z obrazków",
                  "Nową mechanikę, rosnącą prędkość i ekran startowy",
                  "Okładkę, opis i zasady gry",
                  "Własną grafikę, muzykę i efekty dźwiękowe"],
              a: 1 },
            { q: "Na której lekcji uczniowie dzielą kod na HTML, CSS i JavaScript i dodają narysowanego przez siebie bohatera?",
              o: ["Lekcja 1", "Lekcja 2", "Lekcja 3", "Lekcja 5"],
              a: 2 },
            { q: "Co dzieje się na <b>Lekcji 5</b>?",
              o: ["Uczniowie zaczynają zupełnie nową grę od zera",
                  "Uczniowie poznają pięć części promptu",
                  "Uczniowie tylko grają w gry innych",
                  "Uczniowie dopracowują grę, tworzą okładkę i opis z zasadami oraz grają w gry kolegów"],
              a: 3 }
          ]}
      ],
      key: "Każda lekcja dodaje jeden element do tej samej gry: zawsze wiesz, co będzie dalej." },

    /* ================= 3 ================= */
    { id: "vibe-tools", g: "🤖 Vibe Coding", t: "Narzędzia i platforma", k: "6 min",
      bridge: "Krótkie, przyjazne przypomnienie dwóch rzeczy, które znasz już ze szkolenia podstawowego EM.",
      exp: [
        { t: "callout", kind: "tip", e: "🎓", html: "Przypominamy tu, jak działa <b>Kodland Sparks</b> i jak znaleźć <b>podręczniki lekcji</b> kursów w nowym formacie. Pamiętaj: lekcji nie ma już na Wiki. Twój przewodnik jest w <b>Teacher notes</b> każdej karty w BO.<br><br>Poniżej są dwa krótkie filmy. Czujesz się pewnie i pamiętasz, jak znaleźć treść? Przejdź od razu do sprawdzianu modułu." },
        { t: "html", html: "<p><b>Narzędzia Kodland Sparks, których użyjesz w Vibe Coding</b></p><p>Uczniowie mogą korzystać z dwóch rodzajów AI:</p>" },
        { t: "qa", cols: 2, items: [
          ["🧑‍🏫 Mentor AI", "Jest w panelu Studio. <b>Widzi kod ucznia</b> i wyjaśnia błędy, ale <b>nie pisze kodu</b>."],
          ["🤖 Asystent AI Aiko", "Zawsze otwiera się w <b>osobnej karcie</b>. Aiko <b>pisze kod</b>, ale nie widzi bezpośrednio projektu ucznia tak jak mentor AI."]
        ]},
        { t: "callout", kind: "warn", e: "🚫", html: "Innych narzędzi AI (<b>ChatGPT, Gemini</b> i podobnych) nie można używać na tym kursie." }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/1J5o9lLyBX-5wH3kHU5VeR70XREA_YDKr/preview", title: "Gdzie jest materiał lekcji i jak go czytać" },
        { t: "ids", cs: ["vibe"] },
        { t: "video", src: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview", title: "Jak działa Kodland Sparks" }
      ],
      sub: { ex: "Dwa krótkie przypomnienia" },
      you: [
        { t: "check", id: "vibe-prep", sort: true, title: "Robisz to czy nie?",
          intro: "Które z tych rzeczy robisz, przygotowując lekcję Vibe Coding i korzystając z Kodland Sparks, a których nigdy nie robisz? Posortuj każdą pozycję, a potem sprawdź: zobaczysz tylko wynik. Potrzebujesz {pct}%.",
          o: ["✅ Robię to", "❌ Nie robię tego"],
          fail: "❌ Poprawnych odpowiedzi: {right}/{total}. Przejrzyj przypomnienia powyżej i spróbuj ponownie.",
          questions: [
            { q: "Sprawdzić ID kursu mojej grupy, zanim przygotuję lekcję", a: 0 },
            { q: "Szukać podręcznika lekcji na Wiki", a: 1 },
            { q: "Przeczytać Teacher notes każdej karty w BO, zaczynając od karty 1", a: 0 },
            { q: "Przygotować slajdy do przedstawienia lekcji", a: 1 },
            { q: "Zalogować się do Sparks na koncie testowego ucznia i utworzyć pusty projekt webowy w Studio", a: 0 },
            { q: "Dać swoje dane logowania tutora uczniowi, który nie może się zalogować", a: 1 },
            { q: "Otworzyć Aiko i wysłać jedną krótką prośbę przed lekcją", a: 0 },
            { q: "Pozwolić uczniowi użyć ChatGPT, gdy Aiko nie odpowiada", a: 1 },
            { q: "Udostępnić ekran z lekcji w BO, żeby prowadzić grupę z kart", a: 0 },
            { q: "Poprosić mentora AI o napisanie kodu gry", a: 1 }
          ]}
      ],
      key: "Lekcja jest w Teacher notes w BO, gra powstaje w Sparks: Aiko pisze, mentor AI wyjaśnia." },

    /* ================= 4 ================= */
    { id: "vibe-teach", g: "🤖 Vibe Coding", t: "Jak dobrze to prowadzić", k: "10 min",
      bridge: "Tak prowadzisz lekcję Vibe Coding, a oto nawyki, dzięki którym twoje lekcje są świetne.",
      exp: [
        { t: "html", html: "<p><b>Prowadzisz całą grupę.</b> Wszyscy zaczynają każdą kartę razem: najpierw <b>ty wyjaśniasz i pokazujesz na swoim ekranie</b>, potem uczniowie robią to na swoich komputerach. W trakcie ćwiczeń sprawdzasz ekrany i pomagasz.</p><p><b>Twoja lekcja w czterech etapach</b> (Lekcja 1):</p>" },
        { t: "cycle", items: [
          ["1 · Początek · 00–05", "Karta 1. Imiona i nastrój, cel na dziś, wszyscy logują się do Sparks."],
          ["2 · Wyjaśnij i pokaż · 05–20", "Karty 2–5. Pokazujesz każdy krok na swoim ekranie, potem robi to grupa."],
          ["3 · Ćwiczenia · 20–50", "Karty 6–10. Uczniowie budują własną grę; ty sprawdzasz ekrany i pomagasz."],
          ["4 · Pokaz i informacja zwrotna · 50–60", "Karta 11. Uczniowie pokazują swoje gry, odbierają monety, a ty przedstawiasz pracę domową."]
        ]},
        { t: "qa", cols: 2, items: [
          ["✋ Dwie zasady od pierwszej minuty", "Ustal je w karcie 1: gdy utkniesz → podnieś rękę lub napisz na czacie. Gdy prosisz o „<b>+ na czacie</b>”, uczniowie piszą +, gdy ich krok działa. Używaj tego w każdym punkcie kontrolnym."],
          ["🎉 Świętuj pierwsze „wow”", "Około 30. minuty gra każdego ucznia działa po raz pierwszy. Powiedz to na głos: „Robot Alexa biegnie!”"],
          ["⏳ Mało czasu?", "W 46. minucie powiedz całej grupie, żeby przeszła do karty 10 i opublikowała grę taką, jaka jest. Najpierw karta 9."],
          ["🚫 Nigdy nie pomijaj", "Naprawy błędu w karcie 8, publikacji i pracy domowej."],
          ["💬 Informacja zwrotna podczas pokazu", "<b>Imię + co się udało + jedna wskazówka</b>: „Alex, twój robot skacze bardzo wyraźnie. Wskazówka: niech lasery lecą szybciej.” Nigdy nie porównuj uczniów."],
          ["🧯 Gdy Aiko nie odpowiada", "Albo skończył się dzienny limit AI? Gotowy kod runnera jest w rozwijanym polu karty 7: uczeń go wkleja i idzie dalej z grupą."]
        ]},
        { t: "html", html: "<p><b>Nawyki, które warto mieć jako przyszły tutor Vibe Coding</b></p><ul><li>Gdy uczeń mówi „AI zepsuło mi grę”, nie poprawiaj za niego kodu: zapytaj, <b>jaki prompt napisał</b>, i pomóż mu go doprecyzować albo podzielić zadanie na mniejsze kroki.</li><li>Przypominaj uczniom, żeby <b>testowali każdą zmianę</b>, zanim poproszą o następną: to podstawowy nawyk tego kursu.</li><li><b>Najpierw pokaż, potem niech zrobią sami.</b> Otwórz lekcję w BO i udostępnij z niej ekran: prowadzisz grupę z kart.</li><li>Pamiętaj: <b>Aiko pisze, mentor AI wyjaśnia.</b></li></ul>" },
        { t: "keys", items: [
          ["🧱", "Nie pomijaj części lekcji", "Początek, każda karta, pokaz i praca domowa: struktura prowadzi uczniów do rezultatu."],
          ["💬", "Dawaj konkretną informację zwrotną", "Imię + co się udało + jedna wskazówka. Nigdy nie porównuj uczniów."],
          ["📤", "Uczniowie oddają pracę ze swojej platformy", "Wklejają link do karty i sami klikają Submit."],
          ["🚀", "Zachęć ich na następny raz", "Zakończ jednym zdaniem o tym, co zbudują na następnej lekcji."]
        ]}
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/1QrPlEUcj9wA8em6ieCYkoTu_R1Oo8VSo/preview", title: "Lekcja Vibe Coding w akcji" }
      ],
      sub: { ex: "Prawdziwa lekcja kursu" },
      you: [
        { t: "check", id: "vibe-teach", title: "Sprawdzian modułu: prowadzenie lekcji",
          intro: "Cztery sytuacje z twoich lekcji. Odpowiedz na wszystkie, a potem sprawdź. Potrzebujesz {pct}%.",
          questions: [
            { q: "Zaczynasz nową kartę z grupą. Jak ją prowadzisz?",
              o: ["Pozwalam każdemu uczniowi przeczytać kartę samodzielnie i czekam na pytania",
                  "Najpierw wyjaśniam i pokazuję na swoim ekranie, potem uczniowie robią to, a ja sprawdzam ekrany",
                  "Całe zadanie wykonuję ja, a uczniowie tylko patrzą",
                  "Pomijam wyjaśnienie, żeby zostało więcej czasu na ćwiczenia"],
              a: 1 },
            { q: "Uczeń pisze na czacie: „AI zepsuło mi grę!” Co robisz?",
              o: ["Poprawiam za niego kod, żeby nie został w tyle",
                  "Mówię mu, żeby zaczął nowy projekt od początku",
                  "Pytam, jaki prompt napisał, i pomagam go doprecyzować",
                  "Pozwalam mu poprosić ChatGPT o lepszą wersję"],
              a: 2 },
            { q: "Skąd wiesz, że grupa jest gotowa, by iść dalej?",
              o: ["Proszę o „+ na czacie”, gdy ich krok działa",
                  "Czekam, aż każdy uczeń skończy całą lekcję",
                  "Idę dalej co 5 minut, bez względu na wszystko",
                  "Pytam jednego ucznia i idę dalej, jeśli jest gotowy"],
              a: 0 },
            { q: "Podczas pokazu Mia pokazuje swoją grę. Jaką informację zwrotną dajesz?",
              o: ["„Świetna robota, dziś wszyscy dobrze sobie poradzili.”",
                  "„Twoja gra jest lepsza niż gra Leo.”",
                  "„Może być, ale jest dużo błędów.”",
                  "„Mia, twój pingwin skacze naprawdę płynnie. Wskazówka: niech śnieżki lecą szybciej.”"],
              a: 3 }
          ]}
      ],
      key: "Najpierw pokaż, potem niech zrobią sami: sprawdzaj ekrany, proś o „+ na czacie” i dawaj informację zwrotną z imieniem i jedną wskazówką." },

    /* ================= 5 ================= */
    { id: "vibe-prepare", g: "🤖 Vibe Coding", t: "Przygotuj Lekcję 1", k: "20 min",
      bridge: "Znasz już kurs. Teraz przygotuj się do pierwszej lekcji: przestudiuj Lekcję 1 w BO, tak jak będziesz robić przed każdą lekcją.",
      exp: [
        { t: "boLink", c: "vibe", sim: "https://agathiceras.github.io/BO_Simulation_EM_Courses/index.html?lang=pl#/course/{id}", btn: "Otwórz {name} w BO · kurs {id}" },
        { t: "html", html: "<ol class=\"do\"><li>Otwórz kurs przyciskiem powyżej: BO otworzy się na pełnym ekranie. Aby wrócić do pytań, zamknij je przez <b>✕</b> po prawej.</li><li>Otwórz <b>Lekcję 1</b> i przeczytaj Teacher notes <b>karty 1</b>: plan całej lekcji.</li><li>Przejdź przez każdą kartę wraz z jej Teacher notes i odpowiedz na pytania poniżej.</li><li><b>Nagraj siebie</b>, jak prowadzisz fragment Lekcji 1, tak jakby uczniowie tam byli: film trwający około <b>5 minut</b>. Wgraj go (na przykład na Dysk Google, z dostępem dla każdego, kto ma link) i wklej link w <b>pytaniu 6</b>.</li></ol>" }
      ],
      you: [
        { t: "check", id: "vibe-l1", title: "Sprawdzian modułu: twoja Lekcja 1",
          intro: "Odpowiadaj, studiując Lekcję 1 w BO: wszystkie pytania dotyczą tego, co robisz <b>ty</b> na pierwszej lekcji. Potrzebujesz {pct}%.",
          fail: "❌ Poprawnych odpowiedzi: {right}/{total}. Poszukaj odpowiedzi w Lekcji 1 w BO i spróbuj ponownie.",
          questions: [
            { q: "W karcie 5 omawiasz z grupą lepszy prompt linijka po linijce. Jakie pięć części wymieniasz?",
              o: ["Rola: kim jest AI · Zadanie: co stworzyć · Styl: jak wygląda · Ograniczenia: czego nie robić · Format: jak wygląda odpowiedź",
                  "Rola: kto w to gra · Zadanie: jak trudne jest · Styl: jaki bohater · Ograniczenia: jak długie jest · Format: na jakim urządzeniu działa",
                  "Pomysł: jaka to gra · Zadanie: co zaprogramować · Styl: kolory · Zasady: jak wygrać · Test: jakiego błędu szukać najpierw",
                  "Rola: kim jest AI · Cel: czego się nauczyć · Wygląd: muzyka · Ograniczenia: ile linijek · Format: jakiego języka użyć"],
              a: 0 },
            { q: "W karcie 8 pokazujesz, jak naprawić błąd z pomocą Aiko. Jaką prośbę uzupełniasz razem z grupą?",
              o: ["<code class=\"tpl\">W mojej grze typu runner jest błąd.<br>Moje działania: [co zostało zrobione]<br>Chcę: [nową funkcję]<br>Co widzę: [co jest na ekranie]<br>Napraw wszystko, co możesz, i zmień, co trzeba. Wyślij tylko nową część.<br>Oto mój kod:</code>",
                  "<code class=\"tpl\">W mojej grze typu runner jest błąd.<br>Moje działania: [co zostało zrobione]<br>Oczekiwany efekt: [co powinno się stać]<br>Co się stało: [co naprawdę się stało]<br>Napraw tylko ten błąd. Niczego innego nie zmieniaj. Wyślij cały kod.<br>Oto mój kod:</code>",
                  "<code class=\"tpl\">Moja gra typu runner jest zepsuta.<br>Problem: [co jest nie tak]<br>Przyczyna: [która linijka jest zła]<br>Moje próby: [co zostało zmienione]<br>Przepisz całą grę w nowym stylu. Wyślij cały kod.<br>Oto mój kod:</code>",
                  "<code class=\"tpl\">Napraw moją grę typu runner, proszę.<br>Co mi się podoba: [co działa dobrze]<br>Czego nie znoszę: [co nie działa]<br>Czego chcę: [jak ma wyglądać]<br>Dodaj też dwie nowe funkcje. Zmieniaj, co chcesz.<br>Oto mój kod:</code>"],
              a: 1 },
            { q: "Jest 46. minuta, a niektórzy uczniowie nadal pracują nad grą. Co mówisz grupie?",
              o: ["Pracujcie, aż gra będzie idealna, opublikujemy na następnej lekcji",
                  "Pomińcie publikację i zróbcie ją jako pracę domową",
                  "Przejdźcie do karty 10 i opublikujcie grę taką, jaka jest",
                  "Zaczynamy razem kartę 9, potem publikujcie, jeśli będzie czas"],
              a: 2 },
            { q: "Aiko ucznia nie odpowiada albo skończył się dzienny limit AI. Co robisz?",
              o: ["Uczeń wkleja gotowy kod runnera z rozwijanego pola karty 7 i idzie dalej z grupą",
                  "Uczeń prosi ChatGPT o napisanie kodu gry",
                  "Piszę całą grę dla ucznia na czacie",
                  "Uczeń przechodzi do pracy domowej i gra w inne gry"],
              a: 0 },
            { q: "W karcie 10 pokazujesz, jak opublikować V1. Co pokazujesz grupie?",
              o: ["Zapisać projekt w Studio: tutor zobaczy go tam",
                  "Opublikować z Visibility „Only me”, potem wysłać kod na czacie",
                  "Zrobić zrzut ekranu gry i wkleić go do karty",
                  "Opublikować z nazwą i V1, Visibility zostaje Public, potem skopiować link do karty i kliknąć Submit"],
              a: 3 },
            { q: "🎥 Wklej link do swojego 5-minutowego filmu, w którym prowadzisz fragment Lekcji 1.", input: true, ph: "https://drive.google.com/…", sample: "https://drive.google.com/… (link do filmu tutora)" }
          ]}
      ],
      key: "Nie musisz pamiętać wszystkiego: musisz wiedzieć, <b>gdzie to jest</b> w Teacher notes." },

    /* ================= 6 ================= */
    { id: "quality", t: "Twoja lista jakości", k: "2 min",
      bridge: "Ostatni krok! Trzymaj się tej listy przy każdej lekcji: dzięki niej jakość twoich lekcji pozostaje wysoka.",
      exp: [
        { t: "html", html: "<p>Przed <b>każdą</b> lekcją, nie tylko Lekcją 1, stosuj tę samą rutynę. Zaznacz każdą linijkę, gdy jest prawdziwa w twoim przypadku.</p>" }
      ],
      you: [
        { t: "checks", items: [
          "📚 Przygotowuję każdą lekcję w BO, zanim ją poprowadzę: najpierw karta 1, potem Teacher notes każdej karty",
          "🔎 Sprawdzam, czy ID kursu jest takie jak w mojej grupie",
          "🤖 Przed lekcją loguję się do Sparks na koncie testowego ucznia, tworzę pusty projekt i wysyłam jedną prośbę do Aiko",
          "🖥 Udostępniam ekran z lekcji w BO i prowadzę grupę karta po karcie: najpierw pokazuję, potem oni robią",
          "✋ Podczas ćwiczeń sprawdzam ekrany i w każdym punkcie kontrolnym proszę o „+ na czacie”",
          "🚫 Nigdy nie pomijam naprawy błędu, publikacji ani pracy domowej",
          "💬 Podczas pokazu: imię + co się udało + jedna wskazówka, bez porównywania uczniów",
          "📤 Każdy uczeń wkleja link do karty i klika Submit"
        ]}
      ],
      key: "Ta sama rutyna przy każdej lekcji: tak jakość pozostaje wysoka." }
  ],

  end: {
    title: "Szkolenie ukończone. Wszystko gotowe! 🎉",
    lead: "Znasz Vibe Coding lekcja po lekcji, a Lekcja 1 jest przygotowana. Przed każdą kolejną lekcją: ID kursu, karta 1, każda karta oraz Sparks gotowy na koncie testowego ucznia."
  }
};
