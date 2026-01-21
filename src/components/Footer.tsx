import { Link } from 'react-router-dom';
import Icon from './ui/icon';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-purple/5 via-pink/5 to-yellow/5 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-3xl">🎂</div>
              <span className="text-xl font-bold bg-gradient-to-r from-pink via-purple to-yellow bg-clip-text text-transparent">
                СладкоМир
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Создаём торты, которые делают ваши праздники незабываемыми
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Icon name="Instagram" size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Icon name="Facebook" size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Icon name="Phone" size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Каталог</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/cakes/wedding" className="text-muted-foreground hover:text-primary transition-colors">Свадебные торты</Link></li>
              <li><Link to="/cakes/birthday" className="text-muted-foreground hover:text-primary transition-colors">Торты на ДР</Link></li>
              <li><Link to="/cakes/corporate" className="text-muted-foreground hover:text-primary transition-colors">Корпоративные</Link></li>
              <li><Link to="/cupcakes" className="text-muted-foreground hover:text-primary transition-colors">Капкейки</Link></li>
              <li><Link to="/desserts" className="text-muted-foreground hover:text-primary transition-colors">Десерты</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Информация</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">О нас</Link></li>
              <li><Link to="/delivery" className="text-muted-foreground hover:text-primary transition-colors">Доставка</Link></li>
              <li><Link to="/payment" className="text-muted-foreground hover:text-primary transition-colors">Оплата</Link></li>
              <li><Link to="/faq" className="text-muted-foreground hover:text-primary transition-colors">Вопросы и ответы</Link></li>
              <li><Link to="/reviews" className="text-muted-foreground hover:text-primary transition-colors">Отзывы</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Icon name="Phone" size={16} className="mt-0.5 text-primary" />
                <div>
                  <a href="tel:+79991234567" className="text-muted-foreground hover:text-primary transition-colors">
                    +7 (999) 123-45-67
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="Mail" size={16} className="mt-0.5 text-primary" />
                <div>
                  <a href="mailto:info@sladkomir.ru" className="text-muted-foreground hover:text-primary transition-colors">
                    info@sladkomir.ru
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="MapPin" size={16} className="mt-0.5 text-primary" />
                <div className="text-muted-foreground">
                  г. Москва, ул. Сладкая, д. 1
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="Clock" size={16} className="mt-0.5 text-primary" />
                <div className="text-muted-foreground">
                  Ежедневно: 9:00 - 21:00
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2024 СладкоМир. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
