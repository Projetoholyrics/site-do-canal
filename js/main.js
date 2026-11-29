document.addEventListener('DOMContentLoaded', function () {
  const existingAlert = document.getElementById('channel-alert');
  if (!existingAlert) {
    const alert = document.createElement('section');
    alert.id = 'channel-alert';
    alert.setAttribute('role', 'alert');
    alert.setAttribute('aria-label', 'Aviso importante');
    alert.innerHTML = `
      <div class="channel-alert-content">
        <span class="channel-alert-icon" aria-hidden="true">⚠️</span>
        <div>
          <strong>CANAL TEMPORARIAMENTE FORA DO AR</strong>
          <p>Nosso canal foi hackeado. Estamos trabalhando para recuperar o acesso. Os links dos vídeos não estão funcionando. Não clique em links suspeitos nem envie dados pessoais.</p>
        </div>
      </div>
    `;

    const main = document.querySelector('main');
    const heroBanner = main?.querySelector('.min-h-screen > div.mb-6');
    if (heroBanner) {
      heroBanner.insertAdjacentElement('afterend', alert);
    } else if (main?.firstElementChild) {
      main.firstElementChild.prepend(alert);
    }
  }

  const btnShare = document.getElementById('btnCompartilhar');
  if (btnShare) {
    btnShare.addEventListener('click', async function () {
      const title = document.title;
      const url = window.location.href;
      if (navigator.share) {
        try {
          await navigator.share({ title, url });
        } catch (error) {
          console.warn('Erro ao compartilhar:', error);
        }
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url);
        alert('✅ Link copiado para a área de transferência.');
      } else {
        prompt('Copie este link para compartilhar:', url);
      }
    });
  }

  const btnMenu = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (btnMenu && mobileMenu) {
    btnMenu.addEventListener('click', function () {
      mobileMenu.classList.toggle('hidden');
    });
  }

  const cookieBox = document.getElementById('cookie-box');
  if (!cookieBox) {
    return;
  }

  if (!localStorage.getItem('cookieConsent')) {
    setTimeout(function () {
      cookieBox.classList.add('show');
    }, 300);
  }

  const acceptCookies = document.getElementById('acceptCookies');
  const declineCookies = document.getElementById('declineCookies');

  if (acceptCookies) {
    acceptCookies.addEventListener('click', function () {
      localStorage.setItem('cookieConsent', 'accepted');
      cookieBox.classList.remove('show');
    });
  }

  if (declineCookies) {
    declineCookies.addEventListener('click', function () {
      localStorage.setItem('cookieConsent', 'declined');
      cookieBox.classList.remove('show');
      console.log('Cookies recusados pelo usuário.');
    });
  }
});
