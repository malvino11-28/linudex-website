'use strict';

// The narrative and photos are kept local. The page also works from file://.
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
let lang = 'pt';
const t = pair => pair[lang === 'pt' ? 0 : 1];
const photos = [
  ['mount.webp', 'O Galaxy S10+ dentro do gabinete Nano, acima das duas ventoinhas.', 'The Galaxy S10+ mounted in the Nano case above both fans.'],
  ['s10-damaged-display.webp', 'A tela danificada do Galaxy S10+ que deu origem ao projeto.', 'The broken Galaxy S10+ screen that started the project.'],
  ['usb-hub.webp', 'As conexões do hub ficam acessíveis pelo lado de fora do gabinete.', 'The hub ports are accessible from outside the case.'],
  ['s10-position.webp', 'Duas posições de montagem testadas para liberar o botão de energia.', 'Two phone positions tested to keep the power button clear.'],
  ['v0.1-dex-test-setup.webp', 'Primeiro teste do Samsung DeX com um monitor externo.', 'Early Samsung DeX test with an external monitor.'],
  ['linudex-v0.2-desktop.webp', 'Captura do XFCE na v0.2.0, antes da personalização do painel.', 'XFCE in v0.2.0, before the panel was customized.'],
  ['boot.png', 'Tela de inicialização do Linudex na v0.8.0.', 'The Linudex splash screen in v0.8.0.'],
  ['s10-back.webp', 'O Galaxy S10+ reaproveitado no Linudex.', 'The Galaxy S10+ used to build Linudex.']
];
const description = id => t(photos[id].slice(1));
const imagePath = id => './assets/' + photos[id][0];
const photoTag = (id, lazy = false) => '<img ' + (lazy ? 'loading="lazy" ' : '') + 'src="' + imagePath(id) + '" alt="' + description(id) + '">';

const parts = {
  phone: [7, ['Galaxy S10+', 'Galaxy S10+'], [
    'O celular é o computador. O Exynos 9820 executa o Android e os programas do Debian nos mesmos 8 GB de RAM. A imagem sai pela porta USB-C, mesmo com a tela do aparelho danificada.',
    'The phone is the computer. The Exynos 9820 runs Android and Debian applications on the same 8 GB of RAM. Video goes through USB-C even though the built-in screen is broken.'
  ]],
  hub: [2, ['Hub USB-C 8 em 1', '8-in-1 USB-C hub'], [
    'Uma conexão USB-C leva a imagem ao monitor por HDMI e recebe os comandos do teclado e do mouse. O hub também tem Ethernet e uma entrada Power Delivery para alimentar o S10+.',
    'A single USB-C connection routes video to the monitor via HDMI and carries keyboard and mouse input. The hub also provides Ethernet and a Power Delivery input for the S10+.'
  ]],
  fans: [0, ['Duas ventoinhas de 80 mm', 'Two 80 mm fans'], [
    'As duas ventoinhas retiram ar quente do gabinete. Em um teste preliminar com vídeo em 1080p, a leitura foi de 35,2 °C com elas ligadas e 40,2 °C com elas desligadas. O teste não mediu a temperatura do processador.',
    'Both fans exhaust warm air from the case. A preliminary 1080p video test reported 35.2 °C with the fans on and 40.2 °C with them off. This test did not measure the processor temperature.'
  ]]
};

// The short tour uses actual build photos and dated screenshots.
const tour = [
  [1, ['Uma segunda vida para o S10+', 'A second life for the S10+'], [
    'A tela estava danificada, mas o processador, a memória e a saída de vídeo continuavam funcionando. Foi o suficiente para testar uma ideia. E se esse celular virasse um computador?',
    'The screen was damaged, but the processor, memory and video output still worked. That was enough to test an idea. Could this phone become a computer?'
  ]],
  [4, ['Uma tela externa pelo DeX', 'An external display through DeX'], [
    'O hub USB-C conecta o S10+ ao monitor por HDMI. O Android cuida do vídeo e dos periféricos. Com teclado e mouse, já dá para usar o Samsung DeX na mesa.',
    'The USB-C hub connects the S10+ to an HDMI monitor. Android handles video and peripherals. A keyboard and mouse turn Samsung DeX into a desktop workspace.'
  ]],
  [5, ['O primeiro desktop Linux', 'The early Linux desktop'], [
    'O Termux inicia o Debian 13 ARM64 via PRoot. O Termux:X11 exibe o XFCE no monitor. Esta captura da v0.2.0 mostra a interface antes das personalizações do Linudex.',
    'Termux starts Debian 13 ARM64 via PRoot. Termux:X11 displays XFCE on the monitor. This v0.2.0 screenshot shows the interface before the Linudex customizations.'
  ]],
  [0, ['Tudo dentro do gabinete', 'Everything inside the case'], [
    'O celular fica sobre duas ventoinhas. Um extensor USB-C permitiu mudar a posição do S10+ para que o suporte não pressionasse o botão de energia.',
    'The phone rests above two fans. A USB-C extension made it possible to reposition the S10+ so that the mount would not press its power button.'
  ]],
  [6, ['Do boot ao uso diário', 'From startup to daily use'], [
    'O Termux:Boot inicia a sessão. O XFCE reúne o LibreOffice, os arquivos do Android e atalhos para apps como o Samsung Internet. Esta é a tela de abertura da v0.8.0. A v1.0.0 ainda está em preparação.',
    'Termux:Boot starts the session. XFCE brings together LibreOffice, Android files and shortcuts to apps like Samsung Internet. Shown here is the v0.8.0 splash screen. Version 1.0.0 is still in development.'
  ]]
];

const layers = [
  ['phone', ['Android e Samsung DeX', 'Android and Samsung DeX'], [
    'O Android 12 continua instalado e controla o hardware. O DeX usa a saída HDMI do hub para exibir as janelas no monitor Full HD e recebe os comandos do teclado e do mouse.',
    'Android 12 stays installed and controls the hardware. DeX uses the hub’s HDMI output to show windows on the Full HD monitor and receives keyboard and mouse input.'
  ]],
  ['terminal', ['Termux e PRoot', 'Termux and PRoot'], [
    'O Termux:Boot chama o script de inicialização. O PRoot executa o Debian 13 ARM64 usando o mesmo kernel do Android. Assim, o aparelho dispensa root e uma máquina virtual.',
    'Termux:Boot calls the startup script. PRoot runs Debian 13 ARM64 using the Android kernel. This works without root privileges or a virtual machine.'
  ]],
  ['monitor', ['Debian 13 e XFCE', 'Debian 13 and XFCE'], [
    'O Termux:X11 mostra o desktop XFCE. Nele, dá para editar documentos no LibreOffice e abrir o Samsung Internet por um atalho. O navegador roda no Android. O PulseAudio encaminha o som dos programas Linux.',
    'Termux:X11 displays the XFCE desktop. Users can edit documents in LibreOffice and open Samsung Internet from a shortcut. The browser runs on Android. PulseAudio routes audio from Linux programs.'
  ]],
  ['files', ['Arquivos compartilhados', 'Shared files'], [
    'Ao salvar um documento na pasta Downloads do Debian, o mesmo arquivo aparece no Android, sem criar outra cópia. O Thunar também dá acesso ao cartão microSD de 128 GB.',
    'Save a file in the Debian Downloads folder and that same file appears in Android without making another copy. The Thunar file manager can also access the 128 GB microSD card.'
  ]]
];
const historyItems = [
  ['0.1.0', 4, ['O primeiro boot', 'The first boot'], [
    'O Debian 13 ARM64 iniciou com o XFCE pelo Termux:X11. O primeiro teste comprovou que o celular com a tela danificada conseguia exibir um ambiente Linux em um monitor externo.',
    'Debian 13 ARM64 booted into XFCE through Termux:X11. The first test confirmed that the damaged phone could display a Linux desktop on an external monitor.'
  ]],
  ['0.2.0', 5, ['Áudio e aplicativos', 'Audio and applications'], [
    'O PulseAudio levou o som dos programas Linux até o Android. O LibreOffice, o VLC e o Firefox ESR entraram nos testes de uso cotidiano. A imagem mostra o XFCE nessa versão.',
    'PulseAudio routed audio from Linux programs to Android. Daily tests included LibreOffice, VLC and Firefox ESR. The image shows XFCE at this stage.'
  ]],
  ['0.3.0', 5, ['Testes com programas x86-64', 'Testing x86-64 software'], [
    'O processador do S10+ usa a arquitetura ARM64. Com Box64 e Wine, alguns jogos feitos para computadores x86-64 chegaram a abrir. Outros falharam ou rodaram com baixo desempenho. A compatibilidade continua experimental.',
    'The S10+ uses an ARM64 processor. Tests with Box64 and Wine launched some games designed for x86-64 PCs. Others failed or ran slowly. Compatibility remains experimental.'
  ]],
  ['0.4.0', 0, ['A montagem física', 'The physical build'], [
    'O aparelho, o hub e duas ventoinhas ganharam um gabinete. As extensões deixaram as portas acessíveis. Durante um teste preliminar de reprodução de vídeo em 1080p, a leitura de temperatura caiu 5 °C com as ventoinhas ligadas.',
    'The phone, hub and two fans moved into a case with external ports. A preliminary 1080p video test showed a 5 °C lower temperature reading with the fans on.'
  ]],
  ['0.5.2', 7, ['Um navegador pelo DeX', 'A browser through DeX'], [
    'Os testes no PRoot revelaram limitações no isolamento dos navegadores Linux. Um atalho no painel do XFCE passou a abrir o Samsung Internet diretamente no Android, com os sites em modo desktop.',
    'PRoot tests revealed sandboxing limitations in Linux browsers. An XFCE launcher now opens Samsung Internet directly on Android with desktop websites.'
  ]],
  ['0.6.1', 4, ['Jogos pelo menu do XFCE', 'Games from the XFCE menu'], [
    'Atalhos no XFCE usam o TermuxAm para abrir jogos pelo Android e pelo DeX. Stardew Valley e Untitled Goose Game ficaram jogáveis nas configurações testadas no S10+. O resultado depende do jogo e do aparelho.',
    'XFCE shortcuts use TermuxAm to open games through Android and DeX. Stardew Valley and Untitled Goose Game were playable in the tested S10+ configurations. Results vary by game and device.'
  ]],
  ['0.7.0', 2, ['Um arquivo, dois ambientes', 'One file, two environments'], [
    'O microSD de 128 GB passou a aparecer no Thunar. As pastas pessoais apontam para o armazenamento do Android. Uma simulação sem o cartão confirmou que ainda era possível iniciar o desktop.',
    'The 128 GB microSD appeared in Thunar. Personal folders now point to Android storage. A simulated missing-card test confirmed that the desktop could still start.'
  ]],
  ['0.8.1', 6, ['Uma sessão com bloqueio', 'A lock screen for the session'], [
    'A tela de abertura da v0.8.0 ganhou uma etapa de autenticação. O bloqueio protege a sessão X11. O Android continua com seu próprio bloqueio de tela.',
    'Authentication followed the v0.8.0 splash screen. The lock covers the X11 session. Android keeps its own native lock screen.'
  ]],
  ['0.9.0', 3, ['Diagnóstico e backups', 'Diagnostics and backups'], [
    'Os logs registram a inicialização e a sessão. O comando linudex-diagnostics reúne as informações de serviços, memória e disco. O backup criptografado cobre configurações do Termux e do Debian. A restauração integral ainda não foi validada.',
    'Logs record startup and session events. The linudex-diagnostics command reports on services, memory and disk space. Encrypted backups cover Termux and Debian settings. Full system restoration remains unverified.'
  ]],
  ['1.0.0', 0, ['Testes no dia a dia', 'Testing in everyday use'], [
    'O Linudex já está em uso. Antes da primeira versão estável, o foco é corrigir falhas encontradas na rotina, testar o retorno ao desktop após a suspensão do DeX e revisar a documentação.',
    'Linudex is already in daily use. Before the first stable release, the focus is on fixing real-world bugs, testing how the desktop resumes after DeX sleeps and reviewing the documentation.'
  ]]
];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const easeOut = 'cubic-bezier(.22,.78,.25,1)';
let selectedPhoto = 0, currentLayer = 2, currentVersion = historyItems.length - 1;
function updatePrice() {
  const cost = $('#monitor-cost').checked ? 872.05 : 595.54;
  $('#price').textContent = 'R$ ' + cost.toFixed(2).replace('.', t([',', '.']));
}
$('#monitor-cost').addEventListener('change', () => {
  updatePrice();
  if (!reducedMotion.matches) {
    $('#price').animate?.([{opacity:.45, transform:'translateY(3px)'}, {opacity:1, transform:'none'}],
      {duration:220, easing:easeOut});
  }
});

function selectPhoto(id) {
  const photo = $('#photo');
  if (id !== selectedPhoto) {
    // Keep the current image visible until its replacement has decoded.
    const previous = photo.cloneNode();
    previous.removeAttribute('id');
    previous.className = 'outgoing-photo';
    previous.alt = '';
    previous.loading = 'eager';
    $('.outgoing-photo')?.remove();
    const fade = !reducedMotion.matches && photo.naturalWidth && previous.animate;
    if (fade) photo.after(previous);
    photo.src = imagePath(id);
    if (fade) {
      photo.decode().then(() => {
        if (!previous.isConnected || reducedMotion.matches) return;
        return previous.animate([{opacity:1}, {opacity:0}], {
          duration:260, easing:easeOut, fill:'forwards'
        }).finished;
      }).catch(() => {}).finally(() => previous.remove());
    }
    selectedPhoto = id;
  }
  photo.alt = description(id);
  $$('.thumbnails button').forEach((button, index) => button.setAttribute('aria-pressed', index === id));
}
function showLayer(id) {
  currentLayer = id;
  $$('#layers button').forEach((button, index) => {
    button.setAttribute('aria-expanded', id === index);
    button.nextElementSibling.setAttribute('aria-hidden', id !== index);
  });
  const screen = [
    '<div class="screen-art"><b>Samsung DeX</b>Android 12 · One UI 4.1</div>',
    '<div class="screen-art term"><div>Termux</div><code><i>$</i> ~/start-linudex.sh</code><code>Termux:X11 &nbsp;·&nbsp; PulseAudio</code><code>PRoot-Distro &nbsp;·&nbsp; Debian 13</code><code><i>XFCE</i> &nbsp;_</code></div>',
    '<div class="screen-art"><img src="./assets/lx.svg" alt=""><b>Linudex</b>Debian 13 · XFCE</div>',
    '<div class="screen-art term folders"><div>Thunar &nbsp; / &nbsp; ~</div>' + ['AndroidStorage','SDStorage','Downloads'].map(name => '<span>' + icon('files') + name + '</span>').join('') + '</div>'
  ];
  const bar = '<div class="taskbar">' + (id === 0 ? icon('phone') : '<img src="./assets/lx.svg" alt="">') + icon('files') + icon('world') + icon('terminal') + '<span>' + (id === 0 ? 'DeX' : 'XFCE') + '</span></div>';
  $('#diagram').innerHTML = '<div class="desktop" aria-hidden="true">' + screen[id] + bar + '</div>';
}
function selectVersion(id) {
  currentVersion = id;
  $$('.versions button').forEach((el, index) => el.setAttribute('aria-pressed', id === index));
  const [version, photo, title, body] = historyItems[id];
  const status = id === historyItems.length - 1 ? t([' em desenvolvimento', ' in development']) : '';
  $('#milestone').innerHTML = '<div><p class="eyebrow">v' + version + status + '</p><h3>' + t(title) + '</h3><p class="copy">' + t(body) + '</p></div>' + photoTag(photo, true);
}

function populate() {
  $('.thumbnails').innerHTML = photos.slice(0, 5).map((_, id) => '<button>' + photoTag(id, true) + '</button>').join('');
  $$('.thumbnails button').forEach((el, id) => el.onclick = () => selectPhoto(id));
  $('#layers').innerHTML = layers.map(([symbol, heading, body], id) =>
    '<button aria-controls="layer-' + id + '">' + icon(symbol) + t(heading) + icon('drop') + '</button>' +
    '<div class="layer-body" id="layer-' + id + '"><div><p>' + t(body) + '</p></div></div>').join('');
  $$('#layers button').forEach((el, id) => el.onclick = () => {
    if (el.getAttribute('aria-expanded') === 'true') {
      el.setAttribute('aria-expanded', 'false');
      el.nextElementSibling.setAttribute('aria-hidden', 'true');
    } else {
      showLayer(id);
    }
  });
  $('.versions').innerHTML = historyItems.map(([v]) => '<button>v' + v + '</button>').join('');
  $$('.versions button').forEach((el, id) => el.onclick = () => { if (id !== currentVersion) selectVersion(id); });
  updatePrice();
  selectPhoto(selectedPhoto);
  showLayer(currentLayer);
  selectVersion(currentVersion);
}
// Keyboard-accessible dialog shared by the tour and the build gallery.
const popup = $('#popup');
const popupBody = $('#popup-body');
let pageIndex = 0;
let playing = false;
function showPopup(mode, html) {
  // Only the caption changes height, keeping the controls outside the clipping area.
  const previous = popup.open && !reducedMotion.matches && $('[aria-live]', popupBody);
  const oldHeight = previous && previous.offsetHeight;
  popup.dataset.mode = mode;
  popupBody.innerHTML = html;
  if (!popup.open) popup.showModal();
  if (previous) {
    const caption = $('[aria-live]', popupBody);
    const height = caption.offsetHeight;
    if (height !== oldHeight) {
      caption.animate?.([{height:oldHeight + 'px'}, {height:height + 'px'}],
        {duration:220, easing:easeOut});
    }
  }
  popup.scrollTop = 0;
}

// Keep the native modal and focus trap in place until the fade-out ends.
async function closePopup() {
  if (!popup.open || popup.classList.contains('closing')) return;
  if (playing) setPlaying(false);
  if (!reducedMotion.matches && popup.getAnimations) {
    popup.classList.add('closing');
    const fades = popup.getAnimations().filter(a => a.transitionProperty === 'opacity');
    await Promise.allSettled(fades.map(a => a.finished));
  }
  popup.close();
  popup.classList.remove('closing');
}
function article(id, section, title, copy) {
  return '<div class="pop-media">' + photoTag(id) + '</div><div class="pop-text"><p class="eyebrow">' + section + '</p><h2 id="pop-title">' + title + '</h2><p class="copy">' + copy + '</p></div>';
}
$$('.point').forEach(button => button.onclick = () => {
  const [photo, title, copy] = parts[button.dataset.part];
  showPopup('detail', article(photo, 'Hardware', t(title), t(copy)));
});
$('#credits').onclick = () => {
  const title = t(['Sobre o projeto', 'About the project']);
  const text = t([
    'Kauan Malvino Garcia desenvolveu e testou o Linudex com apoio do ChatGPT e do Codex. As fotos e capturas de tela vêm do projeto. A vista em camadas é uma ilustração gerada com IA a partir da montagem real. As telas na seção Sistema são representações didáticas.',
    'Kauan Malvino Garcia developed and tested Linudex with assistance from ChatGPT and Codex. Photos and screenshots come from the project. The exploded view is an AI illustration based on the actual build. The screens in the System section are diagrams.'
  ]);
  showPopup('credits', '<div class="pop-text"><p class="eyebrow">Linudex</p><h2 id="pop-title">' + title + '</h2><p class="copy">' + text + '</p><p class="copy">Linudex · <a class="text-link" href="./LICENSE.txt" target="_blank" rel="noopener">GPL v3</a><br><a class="text-link" href="./assets/license-dm-sans.txt" target="_blank" rel="noopener">DM Sans</a> + <a class="text-link" href="./assets/license-inter.txt" target="_blank" rel="noopener">Inter</a> · SIL OFL</p></div>');
};
function setPlaying(value) {
  playing = value;
  popup.classList.toggle('playing', playing);
  const toggle = $('.toggle', popup);
  if (toggle) {
    toggle.innerHTML = icon(playing ? 'pause' : 'play');
    toggle.setAttribute('aria-label', playing ? t(['Pausar', 'Pause']) : t(['Reproduzir', 'Play']));
  }
}
function renderPage(mode, id) {
  const isTour = mode === 'tour';
  const length = isTour ? tour.length : 5;
  if (id < 0 || id >= length || popup.classList.contains('closing')) return;
  pageIndex = id;
  const [photo, title, copy] = isTour ? tour[id] : [id, photos[id].slice(1), null];
  const prevFocus = document.activeElement?.className;
  const progress = isTour ? '<div class="progress" aria-hidden="true">' + tour.map((_, i) => '<i class="' + (i === id ? 'now' : i < id ? 'past' : '') + '"></i>').join('') + '</div>' : '';
  const last = id === length - 1;
  const previous = '<button class="prev"' + (id === 0 ? ' disabled' : '') + '>' + t(['Anterior', 'Previous']) + '</button>';
  const next = '<button class="next">' + (last ? t(['Concluir', 'Done']) : t(['Próxima', 'Next'])) + '</button>';
  const center = isTour ? '<button class="toggle"></button>' : '<span>' + (id + 1) + ' / ' + length + '</span>';
  const paragraph = copy ? '<p class="copy">' + t(copy) + '</p>' : '';
  showPopup(mode, '<div class="pop-media">' + photoTag(photo) + '</div><div class="pop-text">' + progress + '<div aria-live="polite"><h2 id="pop-title">' + t(title) + '</h2>' + paragraph + '</div><div class="controls">' + previous + center + next + '</div></div>');
  $('.prev', popup).onclick = () => renderPage(mode, id - 1);
  $('.next', popup).onclick = () => last ? closePopup() : renderPage(mode, id + 1);
  if (isTour) {
    popup.style.setProperty('--duration', Math.max(8, t(copy).split(' ').length / 3.3) + 's');
    setPlaying(playing);
    $('.toggle', popup).onclick = () => setPlaying(!playing);
    $('.now', popup).onanimationend = () => {
      if (!popup.open || !playing) return;
      if (last) { setPlaying(false); $('.toggle', popup).onclick = () => { playing = true; renderPage('tour', 0); }; }
      else renderPage(mode, id + 1);
    };
  }
  if (['prev', 'next', 'toggle'].includes(prevFocus)) {
    $('.' + (prevFocus === 'prev' && id === 0 ? 'next' : prevFocus), popup).focus({preventScroll:true});
  }
}
$('#tour').onclick = () => { playing = !reducedMotion.matches; renderPage('tour', 0); };
$('.focus-image').onclick = () => renderPage('viewer', selectedPhoto);
$('.dismiss').onclick = closePopup;
popup.addEventListener('click', event => { if (event.target === popup) closePopup(); });
popup.addEventListener('cancel', event => {
  event.preventDefault();
  closePopup();
});
popup.addEventListener('close', () => {
  if (popup.open) return;
  if (popup.dataset.mode === 'viewer') selectPhoto(pageIndex);
  setPlaying(false);
  popupBody.replaceChildren();
});
popup.addEventListener('keydown', event => {
  const {mode} = popup.dataset;
  if (!['tour', 'viewer'].includes(mode)) return;
  if (event.key === 'ArrowLeft') renderPage(mode, pageIndex - 1);
  if (event.key === 'ArrowRight') renderPage(mode, pageIndex + 1);
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches && playing) setPlaying(false);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing) setPlaying(false);
});

// Navigation and presentation language.
const mainMenu = $('#links');
const mobileToggle = $('#hamburger');
const languageToggle = $('#lang');
function menu(open) {
  mainMenu.classList.toggle('open', open);
  mobileToggle.setAttribute('aria-expanded', open);
  $('use', mobileToggle).setAttribute('href', open ? '#close' : '#menu');
}
function languages(open) {
  $('#languages').hidden = !open;
  languageToggle.setAttribute('aria-expanded', open);
}
mobileToggle.onclick = () => menu(!mainMenu.classList.contains('open'));
languageToggle.onclick = () => languages($('#languages').hidden);
document.addEventListener('click', event => {
  if (!event.target.closest('.language')) languages(false);
  if (!event.target.closest('#hamburger')) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!$('#languages').hidden) { languages(false); languageToggle.focus(); }
  if (mainMenu.classList.contains('open')) { menu(false); mobileToggle.focus(); }
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.language')) languages(false);
  if (!e.target.closest('header')) menu(false);
});
const anchors = $$('nav a');
const sections = anchors.map(a => $(a.hash));
function activeSection() {
  const threshold = Math.max(100, innerHeight * 0.32);
  let i = sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = sections.length - 1;
  anchors.forEach((anchor, id) => {
    if (id === Math.max(i, 0)) anchor.setAttribute('aria-current', 'location');
    else anchor.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', activeSection, {passive:true});
window.addEventListener('resize', activeSection);

const themeButton = $('#theme');
const root = document.documentElement;
function updateThemeButton() {
  const dark = root.dataset.theme === 'dark';
  const action = dark ? t(['Ativar modo claro', 'Switch to light mode'])
                      : t(['Ativar modo escuro', 'Switch to dark mode']);
  themeButton.title = action;
  themeButton.setAttribute('aria-label', action);
  $('meta[name="theme-color"]').content = dark ? '#0a1120' : '#ffffff';
}
function changeTheme() {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateThemeButton();
  try { localStorage.setItem('linudex.theme', root.dataset.theme); } catch {}
}
themeButton.addEventListener('click', () => {
  if (reducedMotion.matches || !document.startViewTransition) changeTheme();
  else document.startViewTransition(changeTheme);
});

const originals = new Map();
$$('[data-en], [data-alt], [data-label], .docs').forEach(el => {
  originals.set(el, {text:el.textContent, alt:el.alt, label:el.getAttribute('aria-label'), href:el.href});
});
function setLang(value) {
  lang = value === 'en' ? 'en' : 'pt';
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.title = 'Linudex — ' + t(['De celular a desktop Linux', 'From phone to Linux desktop']);
  for (const [el, initial] of originals) {
    if (el.dataset.en) el.textContent = t([initial.text, el.dataset.en]);
    if (el.dataset.alt) el.alt = t([initial.alt, el.dataset.alt]);
    if (el.dataset.label) el.setAttribute('aria-label', t([initial.label, el.dataset.label]));
    if (el.classList.contains('docs')) el.href = t([initial.href, initial.href.replace('.pt.md', '.md')]);
  }
  updateThemeButton();
  $('#lang span').textContent = lang.toUpperCase();
  $$('[data-lang]').forEach(el => el.setAttribute('aria-pressed', el.dataset.lang === lang));
  languages(false);
  populate();
  activeSection();
}
$$('[data-lang]').forEach(el => el.onclick = () => {
  setLang(el.dataset.lang);
  try { localStorage.setItem('linudex.language', lang); } catch {}
  languageToggle.focus();
});
try { lang = localStorage.getItem('linudex.language') || 'pt'; } catch {}
setLang(lang);
