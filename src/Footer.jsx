export default function Footer() {
  return (
    <footer class="site-footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-logo">
            <img src="/logo.svg" alt="Логотип"></img>
          </div>
          <nav class="footer-nav">
            <a href="/about">О нас</a>
            <a href="/services">Услуги</a>
            <a href="/contacts">Контакты</a>
            <a href="/privacy">Политика конфиденциальности</a>
          </nav>
          <div class="footer-contacts">
            <p>+7 (916) 568-19-29</p>
            <p>danyasupa@gmail.com</p>
          </div>
        </div>
        <hr></hr>
        <p class="footer-copyright">&copy; 2025 Бондарев Александр.</p>
      </div>
    </footer>
  );
}
