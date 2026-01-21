import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import Icon from './ui/icon';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Главная', path: '/' },
    { name: 'Каталог', path: '/cakes', submenu: [
      { name: 'Свадебные торты', path: '/cakes/wedding' },
      { name: 'Торты на день рождения', path: '/cakes/birthday' },
      { name: 'Корпоративные торты', path: '/cakes/corporate' },
      { name: 'Капкейки', path: '/cupcakes' },
      { name: 'Десерты', path: '/desserts' },
    ]},
    { name: 'Конструктор', path: '/constructor' },
    { name: 'Галерея', path: '/gallery' },
    { name: 'О нас', path: '/about' },
    { name: 'Контакты', path: '/contacts' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-3xl">🎂</div>
            <span className="text-2xl font-bold bg-gradient-to-r from-pink via-purple to-yellow bg-clip-text text-transparent">
              СладкоМир
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                <Link
                  to={item.path}
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  {item.name}
                </Link>
                {item.submenu && (
                  <div className="absolute left-0 top-full pt-2 hidden group-hover:block">
                    <div className="bg-white rounded-lg shadow-lg border p-2 min-w-[200px] animate-fade-in">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.name}
                          to={subitem.path}
                          className="block px-4 py-2 text-sm hover:bg-muted rounded-md transition-colors"
                        >
                          {subitem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <Button asChild variant="ghost" size="icon">
              <Link to="/cart">
                <Icon name="ShoppingCart" size={20} />
              </Link>
            </Button>
            <Button asChild className="hidden md:inline-flex bg-gradient-to-r from-pink to-purple hover:opacity-90">
              <Link to="/custom-order">Заказать торт</Link>
            </Button>
            
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Icon name="Menu" size={24} />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col space-y-4 mt-8">
                  {navigation.map((item) => (
                    <div key={item.name}>
                      <Link
                        to={item.path}
                        className="text-lg font-medium hover:text-primary transition-colors block"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                      {item.submenu && (
                        <div className="ml-4 mt-2 space-y-2">
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.name}
                              to={subitem.path}
                              className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                              onClick={() => setIsOpen(false)}
                            >
                              {subitem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  <Button asChild className="bg-gradient-to-r from-pink to-purple">
                    <Link to="/custom-order" onClick={() => setIsOpen(false)}>
                      Заказать торт
                    </Link>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
