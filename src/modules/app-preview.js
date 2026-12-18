/* global performance, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, Intl */
(() => {
  const app = document.querySelector('.nx-demo');
  if (app) {
    const find = (selector) => app.querySelector(selector);
    const power = find('.nx-power');
    const coreLabel = find('.nx-core__label');
    const download = find('a.nx-main');
    const location = find('select');
    const clock = find('time');
    const orbit = find('.nx-orbit');

    const demoCopy = {
      en: {
        eyebrow: 'Interactive demo',
        title: 'Connect',
        titleEnd: 'in one tap.',
        guideOff: 'Choose a server and tap the round button to try N1X VPN in demo mode.',
        guideOn: 'This is an active connection in the app. Download N1X VPN for your device.',
        info: 'Demo mode does not change your IP address.',
        off: 'VPN off',
        waiting: 'Connecting…',
        closing: 'Disconnecting…',
        connected: 'VPN connected',
        hint: 'Tap to connect',
        pending: 'Waiting for server',
        closingHint: 'Closing tunnel',
        connect: 'Connect',
        cancel: 'Cancel',
        disconnect: 'Disconnect',
        server: 'Server',
        auto: 'Automatic',
        nl: 'Amsterdam',
        de: 'Frankfurt',
        fi: 'Helsinki',
        home: 'Home',
        support: 'Support',
        profile: 'Profile',
        getApp: 'Download n1x'
      },
      ru: {
        eyebrow: 'Интерактивное демо',
        title: 'Подключение',
        titleEnd: 'в одно нажатие.',
        guideOff: 'Выберите сервер и нажмите круглую кнопку, чтобы попробовать N1X VPN в деморежиме.',
        guideOn: 'Так выглядит активное подключение в приложении. Скачайте N1X VPN для своего устройства.',
        info: 'В деморежиме ваш IP-адрес не меняется.',
        off: 'VPN выключен',
        waiting: 'Подключаем…',
        closing: 'Отключаем…',
        connected: 'VPN подключён',
        hint: 'Нажмите для подключения',
        pending: 'Ждём ответа сервера',
        closingHint: 'Завершаем сеанс',
        connect: 'Подключить',
        cancel: 'Отменить',
        disconnect: 'Отключить',
        server: 'Сервер',
        auto: 'Автоматически',
        nl: 'Амстердам',
        de: 'Франкфурт',
        fi: 'Хельсинки',
        home: 'Главная',
        support: 'Поддержка',
        profile: 'Профиль',
        getApp: 'Скачать n1x'
      },
      pl: {
        eyebrow: 'Interaktywne demo',
        title: 'Połącz się',
        titleEnd: 'jednym dotknięciem.',
        guideOff: 'Wybierz serwer i dotknij okrągłego przycisku, aby wypróbować N1X VPN w trybie demo.',
        guideOn: 'Tak wygląda aktywne połączenie w aplikacji. Pobierz N1X VPN na swoje urządzenie.',
        info: 'Tryb demo nie zmienia Twojego adresu IP.',
        off: 'VPN wyłączony',
        waiting: 'Łączenie…',
        closing: 'Rozłączanie…',
        connected: 'VPN połączony',
        hint: 'Dotknij, aby połączyć',
        pending: 'Czekamy na serwer',
        closingHint: 'Zamykanie połączenia',
        connect: 'Połącz',
        cancel: 'Anuluj',
        disconnect: 'Rozłącz',
        server: 'Serwer',
        auto: 'Automatycznie',
        nl: 'Amsterdam',
        de: 'Frankfurt',
        fi: 'Helsinki',
        home: 'Główna',
        support: 'Pomoc',
        profile: 'Profil',
        getApp: 'Pobierz n1x'
      },
      uk: {
        eyebrow: 'Інтерактивне демо',
        title: 'Підключення',
        titleEnd: 'в один дотик.',
        guideOff: 'Виберіть сервер і натисніть круглу кнопку, щоб спробувати N1X VPN у деморежимі.',
        guideOn: 'Так виглядає активне підключення в застосунку. Завантажте N1X VPN для свого пристрою.',
        info: 'У деморежимі ваша IP-адреса не змінюється.',
        off: 'VPN вимкнено',
        waiting: 'Підключення…',
        closing: 'Відключення…',
        connected: 'VPN підключено',
        hint: 'Натисніть для підключення',
        pending: 'Чекаємо на сервер',
        closingHint: 'Завершуємо з’єднання',
        connect: 'Підключити',
        cancel: 'Скасувати',
        disconnect: 'Відключити',
        server: 'Сервер',
        auto: 'Автоматично',
        nl: 'Амстердам',
        de: 'Франкфурт',
        fi: 'Гельсінкі',
        home: 'Головна',
        support: 'Підтримка',
        profile: 'Профіль',
        getApp: 'Завантажити n1x'
      },
      lt: {
        eyebrow: 'Interaktyvi demonstracija',
        title: 'Prisijunkite',
        titleEnd: 'vienu palietimu.',
        guideOff: 'Pasirinkite serverį ir palieskite apvalų mygtuką, kad išbandytumėte N1X VPN demonstraciniu režimu.',
        guideOn: 'Taip programėlėje atrodo aktyvus ryšys. Atsisiųskite N1X VPN savo įrenginiui.',
        info: 'Demonstracinis režimas nekeičia jūsų IP adreso.',
        off: 'VPN išjungtas',
        waiting: 'Jungiamasi…',
        closing: 'Atsijungiama…',
        connected: 'VPN prijungtas',
        hint: 'Palieskite, kad prisijungtumėte',
        pending: 'Laukiama serverio',
        closingHint: 'Uždaromas ryšys',
        connect: 'Prisijungti',
        cancel: 'Atšaukti',
        disconnect: 'Atsijungti',
        server: 'Serveris',
        auto: 'Automatiškai',
        nl: 'Amsterdamas',
        de: 'Frankfurtas',
        fi: 'Helsinkis',
        home: 'Pradžia',
        support: 'Pagalba',
        profile: 'Profilis',
        getApp: 'Atsisiųsti n1x'
      },
      tr: {
        eyebrow: 'Etkileşimli demo',
        title: 'Tek dokunuşla',
        titleEnd: 'bağlanın.',
        guideOff: 'N1X VPN demosunu denemek için bir sunucu seçin ve yuvarlak düğmeye dokunun.',
        guideOn: 'Uygulamadaki etkin bağlantı böyle görünür. Cihazınız için N1X VPN’i indirin.',
        info: 'Demo modu IP adresinizi değiştirmez.',
        off: 'VPN kapalı',
        waiting: 'Bağlanıyor…',
        closing: 'Bağlantı kesiliyor…',
        connected: 'VPN bağlı',
        hint: 'Bağlanmak için dokunun',
        pending: 'Sunucu bekleniyor',
        closingHint: 'Oturum kapatılıyor',
        connect: 'Bağlan',
        cancel: 'İptal',
        disconnect: 'Bağlantıyı kes',
        server: 'Sunucu',
        auto: 'Otomatik',
        nl: 'Amsterdam',
        de: 'Frankfurt',
        fi: 'Helsinki',
        home: 'Ana sayfa',
        support: 'Destek',
        profile: 'Profil',
        getApp: 'n1x’i indir'
      },
      ro: {
        eyebrow: 'Demo interactiv',
        title: 'Conectare',
        titleEnd: 'dintr-o atingere.',
        guideOff: 'Alege un server și apasă butonul rotund pentru a încerca N1X VPN în modul demo.',
        guideOn: 'Așa arată o conexiune activă în aplicație. Descarcă N1X VPN pentru dispozitivul tău.',
        info: 'Modul demo nu îți schimbă adresa IP.',
        off: 'VPN oprit',
        waiting: 'Conectare…',
        closing: 'Deconectare…',
        connected: 'VPN conectat',
        hint: 'Apasă pentru conectare',
        pending: 'Așteptăm serverul',
        closingHint: 'Se închide conexiunea',
        connect: 'Conectare',
        cancel: 'Anulează',
        disconnect: 'Deconectare',
        server: 'Server',
        auto: 'Automat',
        nl: 'Amsterdam',
        de: 'Frankfurt',
        fi: 'Helsinki',
        home: 'Acasă',
        support: 'Asistență',
        profile: 'Profil',
        getApp: 'Descarcă n1x'
      },
      de: {
        eyebrow: 'Interaktive Demo',
        title: 'Verbinden',
        titleEnd: 'mit einem Tippen.',
        guideOff: 'Wähle einen Server und tippe auf die runde Taste, um N1X VPN im Demomodus zu testen.',
        guideOn: 'So sieht eine aktive Verbindung in der App aus. Lade N1X VPN für dein Gerät herunter.',
        info: 'Der Demomodus ändert deine IP-Adresse nicht.',
        off: 'VPN aus',
        waiting: 'Verbinden…',
        closing: 'Trennen…',
        connected: 'VPN verbunden',
        hint: 'Zum Verbinden tippen',
        pending: 'Warte auf den Server',
        closingHint: 'Verbindung wird getrennt',
        connect: 'Verbinden',
        cancel: 'Abbrechen',
        disconnect: 'Trennen',
        server: 'Server',
        auto: 'Automatisch',
        nl: 'Amsterdam',
        de: 'Frankfurt',
        fi: 'Helsinki',
        home: 'Start',
        support: 'Hilfe',
        profile: 'Profil',
        getApp: 'n1x herunterladen'
      },
      sk: {
        eyebrow: 'Interaktívne demo',
        title: 'Pripojenie',
        titleEnd: 'jedným ťuknutím.',
        guideOff: 'Vyberte server a ťuknite na okrúhle tlačidlo, aby ste vyskúšali N1X VPN v demo režime.',
        guideOn: 'Takto vyzerá aktívne pripojenie v aplikácii. Stiahnite si N1X VPN pre svoje zariadenie.',
        info: 'Demo režim nemení vašu IP adresu.',
        off: 'VPN vypnutá',
        waiting: 'Pripájanie…',
        closing: 'Odpájanie…',
        connected: 'VPN pripojená',
        hint: 'Ťuknutím sa pripojíte',
        pending: 'Čaká sa na server',
        closingHint: 'Ukončovanie spojenia',
        connect: 'Pripojiť',
        cancel: 'Zrušiť',
        disconnect: 'Odpojiť',
        server: 'Server',
        auto: 'Automaticky',
        nl: 'Amsterdam',
        de: 'Frankfurt',
        fi: 'Helsinki',
        home: 'Domov',
        support: 'Podpora',
        profile: 'Profil',
        getApp: 'Stiahnuť n1x'
      },
      hr: {
        eyebrow: 'Interaktivni demo',
        title: 'Povezivanje',
        titleEnd: 'jednim dodirom.',
        guideOff: 'Odaberite poslužitelj i dodirnite okrugli gumb kako biste isprobali N1X VPN u demo načinu.',
        guideOn: 'Ovako izgleda aktivna veza u aplikaciji. Preuzmite N1X VPN za svoj uređaj.',
        info: 'Demo način ne mijenja vašu IP adresu.',
        off: 'VPN isključen',
        waiting: 'Povezivanje…',
        closing: 'Prekidanje…',
        connected: 'VPN povezan',
        hint: 'Dodirnite za povezivanje',
        pending: 'Čekamo poslužitelj',
        closingHint: 'Zatvaranje veze',
        connect: 'Poveži',
        cancel: 'Odustani',
        disconnect: 'Prekini',
        server: 'Poslužitelj',
        auto: 'Automatski',
        nl: 'Amsterdam',
        de: 'Frankfurt',
        fi: 'Helsinki',
        home: 'Početna',
        support: 'Podrška',
        profile: 'Profil',
        getApp: 'Preuzmi n1x'
      },
      sr: {
        eyebrow: 'Interaktivni demo',
        title: 'Povezivanje',
        titleEnd: 'jednim dodirom.',
        guideOff: 'Izaberite server i dodirnite okruglo dugme da isprobate N1X VPN u demo režimu.',
        guideOn: 'Ovako izgleda aktivna veza u aplikaciji. Preuzmite N1X VPN za svoj uređaj.',
        info: 'Demo režim ne menja vašu IP adresu.',
        off: 'VPN isključen',
        waiting: 'Povezivanje…',
        closing: 'Prekidanje…',
        connected: 'VPN povezan',
        hint: 'Dodirnite za povezivanje',
        pending: 'Čekamo server',
        closingHint: 'Zatvaranje veze',
        connect: 'Poveži',
        cancel: 'Otkaži',
        disconnect: 'Prekini',
        server: 'Server',
        auto: 'Automatski',
        nl: 'Amsterdam',
        de: 'Frankfurt',
        fi: 'Helsinki',
        home: 'Početna',
        support: 'Podrška',
        profile: 'Profil',
        getApp: 'Preuzmi n1x'
      },
      bg: {
        eyebrow: 'Интерактивно демо',
        title: 'Свързване',
        titleEnd: 'с едно докосване.',
        guideOff: 'Изберете сървър и натиснете кръглия бутон, за да изпробвате N1X VPN в демо режим.',
        guideOn: 'Така изглежда активната връзка в приложението. Изтеглете N1X VPN за вашето устройство.',
        info: 'Демо режимът не променя вашия IP адрес.',
        off: 'VPN е изключен',
        waiting: 'Свързване…',
        closing: 'Прекъсване…',
        connected: 'VPN е свързан',
        hint: 'Натиснете за свързване',
        pending: 'Чакаме сървъра',
        closingHint: 'Затваряне на връзката',
        connect: 'Свързване',
        cancel: 'Отказ',
        disconnect: 'Прекъсване',
        server: 'Сървър',
        auto: 'Автоматично',
        nl: 'Амстердам',
        de: 'Франкфурт',
        fi: 'Хелзинки',
        home: 'Начало',
        support: 'Поддръжка',
        profile: 'Профил',
        getApp: 'Изтеглете n1x'
      },
      hu: {
        eyebrow: 'Interaktív demó',
        title: 'Csatlakozás',
        titleEnd: 'egyetlen érintéssel.',
        guideOff: 'Válassz szervert, és érintsd meg a kerek gombot az N1X VPN demó kipróbálásához.',
        guideOn: 'Így néz ki az aktív kapcsolat az alkalmazásban. Töltsd le az N1X VPN-t az eszközödre.',
        info: 'A demó mód nem változtatja meg az IP-címedet.',
        off: 'VPN kikapcsolva',
        waiting: 'Kapcsolódás…',
        closing: 'Bontás…',
        connected: 'VPN csatlakoztatva',
        hint: 'Érintsd meg a kapcsolódáshoz',
        pending: 'Várakozás a szerverre',
        closingHint: 'Kapcsolat lezárása',
        connect: 'Csatlakozás',
        cancel: 'Mégse',
        disconnect: 'Bontás',
        server: 'Szerver',
        auto: 'Automatikus',
        nl: 'Amszterdam',
        de: 'Frankfurt',
        fi: 'Helsinki',
        home: 'Főoldal',
        support: 'Segítség',
        profile: 'Profil',
        getApp: 'n1x letöltése'
      }
    };

    let state = 'off';
    let since = 0;
    let transition;
    let timer;
    let reveal;
    let animation;
    let frame;
    let visible = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    // N1X.json at 75 fps: 0 when off/connected, 0..179 loop (2.4s revolution) while connecting, reverse unwind on disconnect.
    function paint() {
      cancelAnimationFrame(frame);
      if (!animation || !visible) return;
      const elapsedMs = Math.max(0, performance.now() - since);
      let index = 0;
      if (state === 'busy') {
        index = Math.floor(elapsedMs * 0.075) % 180;
      } else if (state === 'closing') {
        index = 179 - Math.min(179, Math.floor((elapsedMs / 900) * 179));
      }
      if (reduced.matches) index = 0;
      animation.goToAndStop(index, true);
      if (!reduced.matches && (state === 'busy' || state === 'closing')) {
        frame = requestAnimationFrame(paint);
      }
    }

    reduced.addEventListener('change', paint);
    const player = document.createElement('script');
    player.src = './n1x/lottie-light.min.js';
    player.onload = () => {
      if (!window.lottie) return;
      animation = window.lottie.loadAnimation({
        container: orbit,
        renderer: 'svg',
        loop: false,
        autoplay: false,
        path: './n1x/N1X.json'
      });
      animation.addEventListener('DOMLoaded', paint);
    };
    document.head.append(player);

    if (typeof IntersectionObserver === 'function') {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        paint();
      }).observe(orbit);
    }

    function showState() {
      const lang = (document.documentElement.lang || 'en').split('-')[0];
      const c = demoCopy[lang] || demoCopy.en;
      const online = state === 'on';
      const busy = state === 'busy';
      const closing = state === 'closing';

      app.classList.toggle('is-online', online);
      app.classList.toggle('is-busy', busy);
      app.classList.toggle('is-closing', closing);

      find('.nx-label').textContent = c.eyebrow;
      const titleSpans = find('#app-title').querySelectorAll('span');
      if (titleSpans[0]) titleSpans[0].textContent = c.title;
      if (titleSpans[1]) titleSpans[1].textContent = c.titleEnd;
      find('.nx-guide').textContent = online ? c.guideOn : c.guideOff;
      find('.nx-info span').textContent = c.info;
      find('a.nx-main span').textContent = c.getApp;

      find('[role=status]').textContent = online ? c.connected : busy ? c.waiting : closing ? c.closing : c.off;
      const hintEl = find('.nx-hint');
      hintEl.textContent = busy ? c.pending : closing ? c.closingHint : c.hint;
      hintEl.hidden = online;
      clock.hidden = !online;

      const btnText = busy ? c.cancel : (online || closing) ? c.disconnect : c.connect;
      coreLabel.textContent = btnText;
      power.setAttribute('aria-label', btnText);
      power.setAttribute('aria-pressed', String(online));

      find('[data-nx-tab-home]').textContent = c.home;
      find('[data-nx-tab-support]').textContent = c.support;
      find('[data-nx-tab-profile]').textContent = c.profile;
      location.setAttribute('aria-label', c.server);

      let regions;
      try {
        regions = new Intl.DisplayNames([lang || 'en'], { type: 'region' });
      } catch {
        regions = new Intl.DisplayNames(['en'], { type: 'region' });
      }
      const cities = { nl: c.nl, de: c.de, fi: c.fi };
      for (const option of location.options) {
        const code = option.value;
        option.textContent = code === 'auto' ? c.auto : regions.of(code.toUpperCase()) + ' · ' + cities[code];
      }

      const automatic = location.value === 'auto';
      const code = automatic ? 'nl' : location.value;
      const chosen = online || !automatic;
      find('.nx-location__text b').textContent = chosen ? regions.of(code.toUpperCase()) : c.auto;
      find('.nx-location__text small').textContent = chosen ? cities[code] + (automatic ? ' · ' + c.auto : '') : c.server;
      find('.nx-location__badge svg').style.display = chosen ? 'none' : '';
      const flagImg = find('.nx-location__badge img');
      flagImg.hidden = !chosen;
      flagImg.src = './n1x/flag-' + code + '.svg';
    }

    function changeState(next) {
      clearTimeout(transition);
      clearTimeout(reveal);
      clearInterval(timer);
      state = next;
      since = performance.now();
      download.hidden = true;
      clock.textContent = '00:00:00';
      if (state === 'busy') {
        transition = setTimeout(() => changeState('on'), 2400);
      } else if (state === 'closing') {
        transition = setTimeout(() => changeState('off'), 900);
      } else if (state === 'on') {
        timer = setInterval(() => {
          clock.textContent = new Date(performance.now() - since).toISOString().slice(11, 19);
        }, 1000);
        reveal = setTimeout(() => {
          if (state === 'on') download.hidden = false;
        }, 2500);
      }
      showState();
      paint();
    }

    power.addEventListener('click', () => {
      changeState(state === 'busy' ? 'off' : state === 'on' ? 'closing' : 'busy');
    });

    location.addEventListener('change', () => {
      if (state === 'on' || state === 'busy') changeState('busy');
      else showState();
    });

    const supportTab = find('[data-nx-support]');
    if (supportTab) {
      supportTab.addEventListener('click', () => {
        const supportSection = document.getElementById('support');
        if (supportSection) {
          supportSection.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth' });
          return;
        }
        const email = document.querySelector('[data-vpns-footer-support]');
        if (email) email.click();
        else window.location.href = 'mailto:support@n1xvpn.com';
      });
    }

    document.addEventListener('languagechange', showState);
    showState();
  }

  const pricing = document.querySelector('#plans.pricing');
  if (!pricing) return;
  const cards = [...pricing.querySelectorAll('.plan')];

  const planTranslations = {
    en: {
      eyebrow: 'N1X VPN plans',
      title: 'Choose your subscription length',
      lead: 'One subscription for your phone, computer and Android TV.',
      names: ['Trial', '1 month', '3 months', '12 months'],
      actions: ['Try N1X', 'Choose 1 month', 'Choose 3 months', 'Choose 1 year'],
      notes: ['€1 for 1 month · once for new users', '€7 billed for one month', '€15 for 3 months instead of €21', '€55 per year instead of €84'],
      features: ['Up to <b>5 devices</b> at once', 'Fastest server selection', '<b>24/7</b> AI support', 'Automatic connection checks', 'Extensions for Chrome, Edge, Brave and Firefox'],
      quarter: ['Live chat with a specialist', '<b>€1 per device per month</b> with all five connected'],
      annual: ['Manage devices in your account', '<b>Save €29</b> per year'],
      monthly: 'per month',
      trial: 'for 1st month',
      recommended: 'Recommended',
      saving3: 'Save €6',
      saving12: 'Save €29',
      details: 'All features',
      devices: 'Phones, computers and Android TV.',
      link: 'Supported devices'
    },
    ru: {
      eyebrow: 'Тарифы N1X VPN',
      title: 'Выберите срок подписки',
      lead: 'Одна подписка для телефона, компьютера и Android TV.',
      names: ['Пробный', '1 месяц', '3 месяца', '12 месяцев'],
      actions: ['Попробовать N1X', 'Выбрать на месяц', 'Выбрать на 3 месяца', 'Выбрать на год'],
      notes: ['1 € за 1 месяц · один раз для новых пользователей', '7 € за один месяц', '15 € за 3 месяца вместо 21 €', '55 € за год вместо 84 €'],
      features: ['До <b>5 устройств</b> одновременно', 'Выбор самого быстрого сервера', 'ИИ-поддержка <b>24/7</b>', 'Автоматическая проверка подключения', 'Расширения для Chrome, Edge, Brave и Firefox'],
      quarter: ['Помощь специалиста в чате', '<b>1 € в месяц за устройство</b> при подключении всех пяти'],
      annual: ['Управление устройствами в личном кабинете', '<b>29 € экономии</b> за год'],
      monthly: 'в месяц',
      trial: 'за 1-й месяц',
      recommended: 'Рекомендуем',
      saving3: 'Выгода 6 €',
      saving12: 'Выгода 29 €',
      details: 'Все возможности',
      devices: 'Телефоны, компьютеры и Android TV.',
      link: 'Поддерживаемые устройства'
    },
    pl: {
      eyebrow: 'Plany N1X VPN',
      title: 'Wybierz okres subskrypcji',
      lead: 'Jedna subskrypcja na telefon, komputer i Android TV.',
      names: ['Okres próbny', '1 miesiąc', '3 miesiące', '12 miesięcy'],
      actions: ['Wypróbuj N1X', 'Wybierz miesiąc', 'Wybierz 3 miesiące', 'Wybierz rok'],
      notes: ['1 € za 1 miesiąc · raz dla nowego użytkownika', '7 € za jeden miesiąc', '15 € za 3 miesiące zamiast 21 €', '55 € za rok zamiast 84 €'],
      features: ['Do <b>5 urządzeń</b> jednocześnie', 'Wybór najszybszego serwera', 'Wsparcie AI <b>24/7</b>', 'Automatyczna kontrola połączenia', 'Rozszerzenia do Chrome, Edge, Brave i Firefox'],
      quarter: ['Czat ze specjalistą', '<b>1 € miesięcznie za urządzenie</b> przy podłączeniu wszystkich pięciu'],
      annual: ['Zarządzanie urządzeniami na koncie', '<b>Oszczędzasz 29 €</b> rocznie'],
      monthly: 'miesięcznie',
      trial: 'za 1. miesiąc',
      recommended: 'Polecamy',
      saving3: 'Oszczędzasz 6 €',
      saving12: 'Oszczędzasz 29 €',
      details: 'Wszystkie funkcje',
      devices: 'Telefony, komputery i Android TV.',
      link: 'Obsługiwane urządzenia'
    },
    uk: {
      eyebrow: 'Тарифи N1X VPN',
      title: 'Виберіть термін підписки',
      lead: 'Одна підписка для телефона, комп’ютера й Android TV.',
      names: ['Пробний', '1 місяць', '3 місяці', '12 місяців'],
      actions: ['Спробувати N1X', 'Вибрати місяць', 'Вибрати 3 місяці', 'Вибрати рік'],
      notes: ['1 € за 1 місяць · один раз для нового користувача', '7 € за один місяць', '15 € за 3 місяці замість 21 €', '55 € за рік замість 84 €'],
      features: ['До <b>5 пристроїв</b> одночасно', 'Вибір найшвидшого сервера', 'Підтримка ШІ <b>24/7</b>', 'Автоматична перевірка з’єднання', 'Розширення для Chrome, Edge, Brave і Firefox'],
      quarter: ['Допомога фахівця в чаті', '<b>1 € на місяць за пристрій</b> за підключення всіх п’яти'],
      annual: ['Керування пристроями в кабінеті', '<b>Економія 29 €</b> за рік'],
      monthly: 'на місяць',
      trial: 'за 1-й місяць',
      recommended: 'Рекомендуємо',
      saving3: 'Економія 6 €',
      saving12: 'Економія 29 €',
      details: 'Усі можливості',
      devices: 'Телефони, комп’ютери й Android TV.',
      link: 'Підтримувані пристрої'
    },
    lt: {
      eyebrow: 'N1X VPN planai',
      title: 'Pasirinkite prenumeratos trukmę',
      lead: 'Viena prenumerata telefonui, kompiuteriui ir „Android TV“.',
      names: ['Bandomasis', '1 mėnuo', '3 mėnesiai', '12 mėnesių'],
      actions: ['Išbandyti N1X', 'Rinktis 1 mėn.', 'Rinktis 3 mėn.', 'Rinktis metus'],
      notes: ['1 € už 1 mėn. · vieną kartą naujam naudotojui', '7 € už vieną mėnesį', '15 € už 3 mėn. vietoj 21 €', '55 € už metus vietoj 84 €'],
      features: ['Iki <b>5 įrenginių</b> vienu metu', 'Greičiausio serverio pasirinkimas', 'DI pagalba <b>24/7</b>', 'Automatinė ryšio patikra', '„Chrome“, „Edge“, „Brave“ ir „Firefox“ plėtiniai'],
      quarter: ['Pokalbis su specialistu', '<b>1 € per mėnesį už įrenginį</b> prijungus visus penkis'],
      annual: ['Įrenginių valdymas paskyroje', '<b>Sutaupote 29 €</b> per metus'],
      monthly: 'per mėn.',
      trial: 'už 1-ą mėn.',
      recommended: 'Rekomenduojame',
      saving3: 'Sutaupote 6 €',
      saving12: 'Sutaupote 29 €',
      details: 'Visos funkcijos',
      devices: 'Telefonai, kompiuteriai ir „Android TV“.',
      link: 'Palaikomi įrenginiai'
    },
    tr: {
      eyebrow: 'N1X VPN planları',
      title: 'Abonelik sürenizi seçin',
      lead: 'Telefon, bilgisayar ve Android TV için tek abonelik.',
      names: ['Deneme', '1 ay', '3 ay', '12 ay'],
      actions: ['N1X’i dene', '1 ay seç', '3 ay seç', '1 yıl seç'],
      notes: ['1 ay için 1 € · yeni kullanıcılar için bir kez', 'Bir aylık ödeme · 7 €', '3 ay için 21 € yerine 15 €', 'Yıllık 84 € yerine 55 €'],
      features: ['Aynı anda en fazla <b>5 cihaz</b>', 'En hızlı sunucu seçimi', '<b>7/24</b> yapay zekâ desteği', 'Otomatik bağlantı kontrolü', 'Chrome, Edge, Brave ve Firefox uzantıları'],
      quarter: ['Uzmanla canlı sohbet', 'Beş cihaz da bağlıyken <b>cihaz başına aylık 1 €</b>'],
      annual: ['Hesabınızdan cihaz yönetimi', 'Yılda <b>29 € tasarruf</b>'],
      monthly: 'aylık',
      trial: '1. ay için',
      recommended: 'Önerilen',
      saving3: '6 € tasarruf',
      saving12: '29 € tasarruf',
      details: 'Tüm özellikler',
      devices: 'Telefonlar, bilgisayarlar ve Android TV.',
      link: 'Desteklenen cihazlar'
    },
    ro: {
      eyebrow: 'Planuri N1X VPN',
      title: 'Alege durata abonamentului',
      lead: 'Un singur abonament pentru telefon, computer și Android TV.',
      names: ['Probă', '1 lună', '3 luni', '12 luni'],
      actions: ['Încearcă N1X', 'Alege o lună', 'Alege 3 luni', 'Alege un an'],
      notes: ['1 € pentru 1 lună · o singură dată pentru utilizatori noi', '7 € plată pentru o lună', '15 € pentru 3 luni în loc de 21 €', '55 € pe an în loc de 84 €'],
      features: ['Până la <b>5 dispozitive</b> simultan', 'Alegerea celui mai rapid server', 'Asistență AI <b>24/7</b>', 'Verificarea automată a conexiunii', 'Extensii pentru Chrome, Edge, Brave și Firefox'],
      quarter: ['Chat cu un specialist', '<b>1 € pe lună per dispozitiv</b> când toate cinci sunt conectate'],
      annual: ['Gestionarea dispozitivelor din cont', '<b>Economisești 29 €</b> pe an'],
      monthly: 'pe lună',
      trial: 'pentru prima lună',
      recommended: 'Recomandat',
      saving3: 'Economisești 6 €',
      saving12: 'Economisești 29 €',
      details: 'Toate funcțiile',
      devices: 'Telefoane, computere și Android TV.',
      link: 'Dispozitive compatibile'
    },
    de: {
      eyebrow: 'N1X VPN-Tarife',
      title: 'Wähle deine Abo-Laufzeit',
      lead: 'Ein Abo für Smartphone, Computer und Android TV.',
      names: ['Testmonat', '1 Monat', '3 Monate', '12 Monate'],
      actions: ['N1X testen', '1 Monat wählen', '3 Monate wählen', '1 Jahr wählen'],
      notes: ['1 € für 1 Monat · einmalig für Neukunden', '7 € Zahlung für einen Monat', '15 € für 3 Monate statt 21 €', '55 € pro Jahr statt 84 €'],
      features: ['Bis zu <b>5 Geräte</b> gleichzeitig', 'Auswahl des schnellsten Servers', 'KI-Support <b>rund um die Uhr</b>', 'Automatische Verbindungsprüfung', 'Erweiterungen für Chrome, Edge, Brave und Firefox'],
      quarter: ['Live-Chat mit einer Fachkraft', '<b>1 € pro Gerät und Monat</b> bei fünf verbundenen Geräten'],
      annual: ['Geräte im Konto verwalten', '<b>29 € sparen</b> pro Jahr'],
      monthly: 'pro Monat',
      trial: 'für den 1. Monat',
      recommended: 'Empfohlen',
      saving3: '6 € sparen',
      saving12: '29 € sparen',
      details: 'Alle Funktionen',
      devices: 'Smartphones, Computer und Android TV.',
      link: 'Unterstützte Geräte'
    },
    sk: {
      eyebrow: 'Programy N1X VPN',
      title: 'Vyberte si dĺžku predplatného',
      lead: 'Jedno predplatné pre telefón, počítač a Android TV.',
      names: ['Na skúšku', '1 mesiac', '3 mesiace', '12 mesiacov'],
      actions: ['Vyskúšať N1X', 'Vybrať 1 mesiac', 'Vybrať 3 mesiace', 'Vybrať rok'],
      notes: ['1 € na 1 mesiac · raz pre nového používateľa', '7 € platba za jeden mesiac', '15 € za 3 mesiace namiesto 21 €', '55 € za rok namiesto 84 €'],
      features: ['Až <b>5 zariadení</b> naraz', 'Výber najrýchlejšieho servera', 'Podpora AI <b>24/7</b>', 'Automatická kontrola pripojenia', 'Rozšírenia pre Chrome, Edge, Brave a Firefox'],
      quarter: ['Chat so špecialistom', '<b>1 € mesačne za zariadenie</b> pri pripojení všetkých piatich'],
      annual: ['Správa zariadení v účte', '<b>Ušetríte 29 €</b> ročne'],
      monthly: 'mesačne',
      trial: 'za 1. mesiac',
      recommended: 'Odporúčame',
      saving3: 'Ušetríte 6 €',
      saving12: 'Ušetríte 29 €',
      details: 'Všetky funkcie',
      devices: 'Telefóny, počítače a Android TV.',
      link: 'Podporované zariadenia'
    },
    hr: {
      eyebrow: 'N1X VPN paketi',
      title: 'Odaberite trajanje pretplate',
      lead: 'Jedna pretplata za telefon, računalo i Android TV.',
      names: ['Probni paket', '1 mjesec', '3 mjeseca', '12 mjeseci'],
      actions: ['Isprobajte N1X', 'Odaberite mjesec', 'Odaberite 3 mjeseca', 'Odaberite godinu'],
      notes: ['1 € za 1 mjesec · jednom za novog korisnika', '7 € plaćanje za jedan mjesec', '15 € za 3 mjeseca umjesto 21 €', '55 € godišnje umjesto 84 €'],
      features: ['Do <b>5 uređaja</b> istodobno', 'Odabir najbržeg poslužitelja', 'AI podrška <b>24/7</b>', 'Automatska provjera veze', 'Proširenja za Chrome, Edge, Brave i Firefox'],
      quarter: ['Razgovor sa stručnjakom uživo', '<b>1 € mjesečno po uređaju</b> kad je spojeno svih pet'],
      annual: ['Upravljanje uređajima na računu', '<b>Ušteda od 29 €</b> godišnje'],
      monthly: 'mjesečno',
      trial: 'za 1. mjesec',
      recommended: 'Preporučujemo',
      saving3: 'Ušteda 6 €',
      saving12: 'Ušteda 29 €',
      details: 'Sve značajke',
      devices: 'Telefoni, računala i Android TV.',
      link: 'Podržani uređaji'
    },
    sr: {
      eyebrow: 'N1X VPN paketi',
      title: 'Izaberite trajanje pretplate',
      lead: 'Jedna pretplata za telefon, računar i Android TV.',
      names: ['Probni paket', '1 mesec', '3 meseca', '12 meseci'],
      actions: ['Isprobajte N1X', 'Izaberite mesec', 'Izaberite 3 meseca', 'Izaberite godinu'],
      notes: ['1 € za 1 mesec · jednom za novog korisnika', '7 € plaćanje za jedan mesec', '15 € za 3 meseca umesto 21 €', '55 € godišnje umesto 84 €'],
      features: ['Do <b>5 uređaja</b> istovremeno', 'Izbor najbržeg servera', 'AI podrška <b>24/7</b>', 'Automatska provera veze', 'Proširenja za Chrome, Edge, Brave i Firefox'],
      quarter: ['Ćaskanje sa stručnjakom', '<b>1 € mesečno po uređaju</b> kada je povezano svih pet'],
      annual: ['Upravljanje uređajima na nalogu', '<b>Ušteda od 29 €</b> godišnje'],
      monthly: 'mesečno',
      trial: 'za 1. mesec',
      recommended: 'Preporučujemo',
      saving3: 'Ušteda 6 €',
      saving12: 'Ušteda 29 €',
      details: 'Sve funkcije',
      devices: 'Telefoni, računari i Android TV.',
      link: 'Podržani uređaji'
    },
    bg: {
      eyebrow: 'Планове на N1X VPN',
      title: 'Изберете срок на абонамента',
      lead: 'Един абонамент за телефон, компютър и Android TV.',
      names: ['Пробен', '1 месец', '3 месеца', '12 месеца'],
      actions: ['Изпробвайте N1X', 'Изберете месец', 'Изберете 3 месеца', 'Изберете година'],
      notes: ['1 € за 1 месец · еднократно за нови потребители', '7 € плащане за един месец', '15 € за 3 месеца вместо 21 €', '55 € за година вместо 84 €'],
      features: ['До <b>5 устройства</b> едновременно', 'Избор на най-бързия сървър', 'Поддръжка с ИИ <b>24/7</b>', 'Автоматична проверка на връзката', 'Разширения за Chrome, Edge, Brave и Firefox'],
      quarter: ['Чат със специалист', '<b>1 € на месец за устройство</b> при свързани пет устройства'],
      annual: ['Управление на устройствата в профила', '<b>Спестявате 29 €</b> годишно'],
      monthly: 'на месец',
      trial: 'за 1-вия месец',
      recommended: 'Препоръчваме',
      saving3: 'Спестете 6 €',
      saving12: 'Спестете 29 €',
      details: 'Всички функции',
      devices: 'Телефони, компютри и Android TV.',
      link: 'Поддържани устройства'
    },
    hu: {
      eyebrow: 'N1X VPN csomagok',
      title: 'Válaszd ki az előfizetés időtartamát',
      lead: 'Egy előfizetés telefonra, számítógépre és Android TV-re.',
      names: ['Próba', '1 hónap', '3 hónap', '12 hónap'],
      actions: ['Kipróbálom az N1X-et', '1 hónapot kérek', '3 hónapot kérek', '1 évet kérek'],
      notes: ['1 € 1 hónapra · egyszer új felhasználóknak', '7 € fizetés egy hónapra', '3 hónapra 21 € helyett 15 €', 'Évi 84 € helyett 55 €'],
      features: ['Egyszerre akár <b>5 eszköz</b>', 'A leggyorsabb szerver kiválasztása', 'AI-támogatás <b>éjjel-nappal</b>', 'Automatikus kapcsolatellenőrzés', 'Bővítmények Chrome, Edge, Brave és Firefox böngészőkhöz'],
      quarter: ['Élő csevegés szakértővel', '<b>Havi 1 € eszközönként</b> mind az öt eszköz csatlakoztatása esetén'],
      annual: ['Eszközök kezelése a fiókban', 'Évi <b>29 € megtakarítás</b>'],
      monthly: 'havonta',
      trial: 'az 1. hónapra',
      recommended: 'Ajánlott',
      saving3: '6 € kedvezmény',
      saving12: '29 € kedvezmény',
      details: 'Minden funkció',
      devices: 'Telefonok, számítógépek és Android TV.',
      link: 'Támogatott eszközök'
    }
  };

  function renderPlans() {
    const lang = (document.documentElement.lang || 'en').split('-')[0];
    const t = planTranslations[lang] || planTranslations.en;
    const eyebrow = pricing.querySelector('.eyebrow');
    const heading = pricing.querySelector('h2');
    const lead = pricing.querySelector('.lead');
    if (eyebrow) {
      eyebrow.removeAttribute('data-i18n');
      eyebrow.textContent = t.eyebrow;
    }
    if (heading) {
      heading.removeAttribute('data-i18n');
      heading.textContent = t.title;
    }
    if (lead) {
      lead.removeAttribute('data-i18n');
      lead.textContent = t.lead;
    }

    const prices = t === planTranslations.en ? ['€1', '€7', '€5', '€4.58'] : ['1 €', '7 €', '5 €', '4,58 €'];
    cards.forEach((card, i) => {
      const button = card.querySelector('[data-select-plan]');
      if (!button) return;
      button.removeAttribute('data-i18n-aria-label');
      const list = t.features.slice(0, [1, 2, 5, 5][i]);
      if (i === 2) list.push(...t.quarter);
      if (i === 3) list.push(...t.annual);
      const expanded = card.querySelector('details')?.open;
      const badge = i === 2
        ? '<div class="nx-ribbon">' + t.recommended + '</div><span class="nx-saving">' + t.saving3 + '</span>'
        : i === 3
          ? '<span class="nx-saving">' + t.saving12 + '</span>'
          : '';
      card.innerHTML = badge
        + '<h3>' + t.names[i] + '</h3>'
        + '<p class="nx-plan__price"><b class="nx-plan__amount">' + prices[i] + '</b> <span class="nx-plan__period">' + (i ? t.monthly : t.trial) + '</span></p>'
        + '<p class="plan-description">' + t.notes[i] + '</p>'
        + '<ul>' + list.map((item) => '<li>' + item + '</li>').join('') + '</ul>'
        + '<details><summary>' + t.details + '</summary><p>' + t.devices + ' ' + t.notes[i] + '</p><a href="#downloads">' + t.link + '</a></details>';
      if (expanded) card.querySelector('details').open = true;
      button.innerHTML = '<span>' + t.actions[i] + '  →</span>';
      button.setAttribute('aria-label', t.actions[i]);
      card.querySelector('ul').before(button);
    });
  }

  document.addEventListener('languagechange', renderPlans);
  renderPlans();
})();
