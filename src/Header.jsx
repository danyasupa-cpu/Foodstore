export default function Header() {
  return (
    <div>
      <div class="top-bar">
        <div class="top-bar-content">
          <div class="top-bar-text">
            <i class="fas fa-truck"></i> Бесплатная доставка при заказе от 500₽
          </div>
          <div class="top-bar-links">
            {" "}
            Выставить
            <a href="#">
              <i class="fas fa-question-circle"></i> Помощь
            </a>
            <a href="#">
              <i class="fas fa-medal"></i>
            </a>
            <a href="#">
              <i class="fas fa-map-marker-alt"></i>
            </a>
          </div>
        </div>
      </div>

      <header class="header">
        <div class="container">
          <div class="header-main">
            <div class="logo">
              <a href="#">
                <div class="logo-icon">
                  <i class="fas fa-laptop-code"></i>
                </div>
                <div class="logo-text">
                  Food<span>Store</span>
                </div>
              </a>
            </div>

            <div class="search-container">
              <form class="search-form">
                <input
                  type="text"
                  class="search-input"
                  placeholder="Поиск товаров..."
                ></input>
                <button
                  type="submit"
                  class="search-button"
                  src="https://i.pinimg.com/originals/cd/ab/85/cdab85a392e92623afa27de32443379f.png"
                >
                  <i class="fas fa-search"></i>
                </button>
              </form>
            </div>

            <div class="header-actions">
              <div class="action-item">
                <div class="action-icon">
                  <i class="far fa-user"></i>
                </div>
                <div class="action-text">Войти</div>
              </div>
              <div class="action-item">
                <div class="action-icon">
                  <i class="far fa-heart"></i>
                </div>
                <div class="action-text">Избранное</div>
              </div>
              <div class="action-item">
                <div class="action-icon">
                  <i class="fas fa-shopping-cart"></i>
                </div>
                <div class="action-text">Корзина</div>
                <div class="cart-count">3</div>
              </div>
            </div>
          </div>
        </div>

        <nav class="main-nav">
          <div class="container nav-container">
            <button class="menu-toggle">
              <i class="fas fa-bars"></i>
            </button>

            <ul class="nav-categories">
              <li>
                <a href="#">
                  <i class="fas fa-mobile-alt"></i> Мясное
                </a>
                <div class="dropdown">
                  <a href="#">Стейки</a>
                  <a href="#">Котлеты</a>
                  <a href="#">Бургеры</a>
                  <a href="#">Шаурма</a>
                  <a href="#">Салаты</a>
                </div>
              </li>
              <li>
                <a href="#">
                  <i class="fas fa-laptop"></i> Соусы
                </a>
                <div class="dropdown">
                  <a href="#">Кетчуп</a>
                  <a href="#">Сырный</a>
                  <a href="#">Чесночный</a>
                  <a href="#">Кисло-сладкий</a>
                </div>
              </li>
              <li>
                <a href="#">
                  <i class="fas fa-tv"></i> Первые блюда
                </a>
              </li>
              <li>
                <a href="#">
                  <i class="fas fa-headphones"></i> Вторые блюда
                </a>
              </li>
              <li>
                <a href="#">
                  <i class="fas fa-gamepad"></i> Десерты
                </a>
              </li>
              <li>
                <a href="#">
                  <i class="fas fa-tools"></i> Напитки
                </a>
              </li>
            </ul>

            <div class="contact-info">
              <div class="phone">
                <i class="fas fa-phone"></i> 8 (916) 568-19-29
              </div>
              <div>Круглосуточно</div>
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
}
