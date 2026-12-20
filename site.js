const loading = document.getElementById('loading');
const app = document.getElementById('app');
const installButton = document.getElementById('install');
let installPrompt = null;
const section = new URLSearchParams(location.search).get('seccion');
const target = new URL(app.dataset.src || app.src);
if (['tasks','viajes','salud'].includes(section)) {
  target.searchParams.set('seccion',section);
  document.querySelector('.open-direct').href=target.href;
}
if(app.dataset.src || app.src!==target.href) app.src=target.href;

app.addEventListener('load', () => {
  window.setTimeout(() => { loading.hidden = true; }, 250);
});

window.setTimeout(() => {
  if (!loading.hidden) {
    loading.querySelector('p').textContent = 'El panel está tardando en abrirse';
  }
}, 12000);

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  installButton.classList.add('show');
});

installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.classList.remove('show');
});

window.addEventListener('appinstalled', () => {
  installButton.classList.remove('show');
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));
}
