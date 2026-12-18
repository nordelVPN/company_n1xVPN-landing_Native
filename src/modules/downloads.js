/* global navigator */
const { getLanguage } = require('./i18n');

function buildDownloadPackages() {
  const ua = (window.navigator && window.navigator.userAgent) || '';
  const primaryOs = /Android/i.test(ua)
    ? 'android'
    : /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
      ? 'ios'
      : /Mac OS X|Macintosh/i.test(ua)
        ? 'macos'
        : /Windows/i.test(ua)
          ? 'windows'
          : /Linux/i.test(ua)
            ? 'linux'
            : 'macos';
  const items = [
    { id: 'macos', label: 'macOS (Apple Silicon & Intel .dmg)', href: '/releases/n1x/installers/n1x-macos-arm64.dmg' },
    { id: 'windows', label: 'Windows 10/11 x64 (.exe)', href: '/releases/n1x/installers/n1x-setup-latest-win64.exe' },
    { id: 'android', label: 'Android & Android TV (.apk)', href: '/releases/n1x/installers/n1x-universal-release.apk' },
    { id: 'linux', label: 'Linux Debian/Ubuntu (.deb)', href: '/releases/n1x/installers/n1x-latest-amd64.deb' }
  ];
  items.sort((a, b) => (a.id === primaryOs ? -1 : b.id === primaryOs ? 1 : 0));
  return { primaryOs, items };
}

const copies = {
  en: {
    label: 'APPS & DOWNLOADS',
    title: 'N1X VPN <em>on your devices.</em>',
    download: 'Download',
    extensions: 'Browser extensions',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Firefox Add-on',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Coming soon',
    platforms: ['Windows 10 and 11 · x64', 'Apple Silicon and Intel', 'iPhone, iPad and Apple TV', 'Phones and Android TV', 'Debian and Ubuntu · amd64']
  },
  ru: {
    label: 'ПРИЛОЖЕНИЯ И ЗАГРУЗКИ',
    title: 'N1X VPN <em>на ваших устройствах.</em>',
    download: 'Скачать',
    extensions: 'Расширения для браузера',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Дополнение Firefox',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Скоро',
    platforms: ['Windows 10 и 11 · x64', 'Apple Silicon и Intel', 'iPhone, iPad и Apple TV', 'Телефоны и Android TV', 'Debian и Ubuntu · amd64']
  },
  pl: {
    label: 'APLIKACJE I POBIERANIE',
    title: 'N1X VPN <em>na Twoich urządzeniach.</em>',
    download: 'Pobierz',
    extensions: 'Rozszerzenia przeglądarki',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Dodatek do Firefox',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Wkrótce',
    platforms: ['Windows 10 i 11 · x64', 'Apple Silicon i Intel', 'iPhone, iPad i Apple TV', 'Telefony i Android TV', 'Debian i Ubuntu · amd64']
  },
  uk: {
    label: 'ЗАСТОСУНКИ Й ЗАВАНТАЖЕННЯ',
    title: 'N1X VPN <em>на ваших пристроях.</em>',
    download: 'Завантажити',
    extensions: 'Розширення для браузера',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Доповнення для Firefox',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Скоро',
    platforms: ['Windows 10 і 11 · x64', 'Apple Silicon і Intel', 'iPhone, iPad і Apple TV', 'Телефони й Android TV', 'Debian і Ubuntu · amd64']
  },
  lt: {
    label: 'PROGRAMĖLĖS IR ATSISIUNTIMAI',
    title: 'N1X VPN <em>jūsų įrenginiuose.</em>',
    download: 'Atsisiųsti',
    extensions: 'Naršyklės plėtiniai',
    chromium: 'Chrome / Edge / Brave',
    firefox: '„Firefox“ priedas',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Netrukus',
    platforms: ['Windows 10 ir 11 · x64', 'Apple Silicon ir Intel', 'iPhone, iPad ir Apple TV', 'Telefonai ir „Android TV“', 'Debian ir Ubuntu · amd64']
  },
  tr: {
    label: 'UYGULAMALAR VE İNDİRMELER',
    title: 'N1X VPN <em>cihazlarınızda.</em>',
    download: 'İndir',
    extensions: 'Tarayıcı uzantıları',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Firefox eklentisi',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Çok yakında',
    platforms: ['Windows 10 ve 11 · x64', 'Apple Silicon ve Intel', 'iPhone, iPad ve Apple TV', 'Telefonlar ve Android TV', 'Debian ve Ubuntu · amd64']
  },
  ro: {
    label: 'APLICAȚII ȘI DESCĂRCĂRI',
    title: 'N1X VPN <em>pe dispozitivele tale.</em>',
    download: 'Descarcă',
    extensions: 'Extensii de browser',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Extensie Firefox',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'În curând',
    platforms: ['Windows 10 și 11 · x64', 'Apple Silicon și Intel', 'iPhone, iPad și Apple TV', 'Telefoane și Android TV', 'Debian și Ubuntu · amd64']
  },
  de: {
    label: 'APPS UND DOWNLOADS',
    title: 'N1X VPN <em>auf deinen Geräten.</em>',
    download: 'Herunterladen',
    extensions: 'Browser-Erweiterungen',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Firefox-Add-on',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Demnächst',
    platforms: ['Windows 10 und 11 · x64', 'Apple Silicon und Intel', 'iPhone, iPad und Apple TV', 'Smartphones und Android TV', 'Debian und Ubuntu · amd64']
  },
  sk: {
    label: 'APLIKÁCIE A SŤAHOVANIE',
    title: 'N1X VPN <em>vo vašich zariadeniach.</em>',
    download: 'Stiahnuť',
    extensions: 'Rozšírenia prehliadača',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Doplnok pre Firefox',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Už čoskoro',
    platforms: ['Windows 10 a 11 · x64', 'Apple Silicon a Intel', 'iPhone, iPad a Apple TV', 'Telefóny a Android TV', 'Debian a Ubuntu · amd64']
  },
  hr: {
    label: 'APLIKACIJE I PREUZIMANJA',
    title: 'N1X VPN <em>na vašim uređajima.</em>',
    download: 'Preuzmi',
    extensions: 'Proširenja preglednika',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Dodatak za Firefox',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Uskoro',
    platforms: ['Windows 10 i 11 · x64', 'Apple Silicon i Intel', 'iPhone, iPad i Apple TV', 'Telefoni i Android TV', 'Debian i Ubuntu · amd64']
  },
  sr: {
    label: 'APLIKACIJE I PREUZIMANJA',
    title: 'N1X VPN <em>na vašim uređajima.</em>',
    download: 'Preuzmi',
    extensions: 'Proširenja pregledača',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Dodatak za Firefox',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Uskoro',
    platforms: ['Windows 10 i 11 · x64', 'Apple Silicon i Intel', 'iPhone, iPad i Apple TV', 'Telefoni i Android TV', 'Debian i Ubuntu · amd64']
  },
  bg: {
    label: 'ПРИЛОЖЕНИЯ И ИЗТЕГЛЯНИЯ',
    title: 'N1X VPN <em>на вашите устройства.</em>',
    download: 'Изтегляне',
    extensions: 'Разширения за браузъра',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Добавка за Firefox',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Очаквайте скоро',
    platforms: ['Windows 10 и 11 · x64', 'Apple Silicon и Intel', 'iPhone, iPad и Apple TV', 'Телефони и Android TV', 'Debian и Ubuntu · amd64']
  },
  hu: {
    label: 'ALKALMAZÁSOK ÉS LETÖLTÉSEK',
    title: 'N1X VPN <em>az eszközeiden.</em>',
    download: 'Letöltés',
    extensions: 'Böngészőbővítmények',
    chromium: 'Chrome / Edge / Brave',
    firefox: 'Firefox-bővítmény',
    appleSilicon: 'Apple Silicon · DMG',
    intel: 'Intel · DMG',
    soon: 'Hamarosan',
    platforms: ['Windows 10 és 11 · x64', 'Apple Silicon és Intel', 'iPhone, iPad és Apple TV', 'Telefonok és Android TV', 'Debian és Ubuntu · amd64']
  }
};

function injectDownloadsWidget() {
  const section = document.getElementById('downloads');
  if (!section) return;

  const lang = (getLanguage() || 'en').split('-')[0];
  if (section.dataset.language === lang) return;

  const copy = copies[lang] || copies.en;
  const packages = buildDownloadPackages().items;
  const cards = [
    { id: 'windows', name: 'Windows', image: './n1x/windows-macos-linux.png', format: 'EXE' },
    { id: 'macos', name: 'macOS', image: './n1x/windows-macos-linux.png', format: 'DMG' },
    { id: 'ios', name: 'iOS', image: './n1x/ios.png', format: null },
    { id: 'android', name: 'Android', image: './n1x/android.png', format: 'APK' },
    { id: 'linux', name: 'Linux', image: './n1x/windows-macos-linux.png', format: 'DEB' }
  ];

  const cardMarkup = cards.map((card, index) => {
    const installer = packages.find((item) => item.id === card.id);
    let action = '<button type="button" class="vpns-download-unavailable" disabled>' + copy.soon + '</button>';
    if (card.id === 'macos' && installer) {
      action = '<details class="nx-downloads__dropdown"><summary class="nx-downloads__button"><span>' + copy.download + '</span></summary><div class="nx-downloads__menu">'
        + '<a href="' + installer.href + '" download>' + copy.appleSilicon + '</a>'
        + '<a href="/releases/n1x/installers/n1x-macos-x64.dmg" download>' + copy.intel + '</a>'
        + '</div></details>';
    } else if (installer) {
      action = '<a class="nx-downloads__button" href="' + installer.href + '" download aria-label="' + copy.download + ' ' + card.name + ' (' + card.format + ')"><span>' + copy.download + '</span></a>';
    }
    return '<article class="nx-downloads__card"' + (installer ? '' : ' data-vpns-download-unavailable') + '>'
      + '<h3>' + card.name + '</h3>'
      + '<p>' + copy.platforms[index] + '</p>'
      + '<div class="nx-downloads__art" aria-hidden="true"><img src="' + card.image + '" alt="" loading="lazy" decoding="async"></div>'
      + action
      + '</article>';
  }).join('');

  section.dataset.language = lang;
  const mount = section.querySelector('[data-download-platforms]');
  if (mount) {
    mount.innerHTML = '<p class="nx-downloads__eyebrow">' + copy.label + '</p>'
      + '<h2 id="downloads-title">' + copy.title + '</h2>'
      + '<div class="nx-downloads__grid">' + cardMarkup + '</div>';
  }
  const extHeading = section.querySelector('[data-extension-heading]');
  if (extHeading) extHeading.textContent = copy.extensions;
  const extChromium = section.querySelector('[data-extension-chromium]');
  if (extChromium) extChromium.textContent = copy.chromium;
  const extFirefox = section.querySelector('[data-extension-firefox]');
  if (extFirefox) extFirefox.textContent = copy.firefox;
}

document.addEventListener('click', (event) => {
  document.querySelectorAll('#downloads details[open]').forEach((details) => {
    if (!details.contains(event.target)) details.open = false;
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    document.querySelectorAll('#downloads details[open]').forEach((details) => {
      details.open = false;
    });
  }
});

injectDownloadsWidget();
document.addEventListener('languagechange', injectDownloadsWidget);
