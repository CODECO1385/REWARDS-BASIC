// Demo: cualquier dato (o ninguno) permite entrar. No se guarda nada.
const login = document.getElementById('login');
if (login) {
  login.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.href = 'dashboard.html';
  });
}

document.querySelectorAll('article button').forEach((boton) => {
  boton.addEventListener('click', () => {
    boton.textContent = 'Promoción activada';
    boton.disabled = true;
  });
});
