import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Icon from '@/components/ui/icon';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pink/10 via-purple/10 to-yellow/10 py-20 md:py-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple/20 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-yellow/20 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block">
              <span className="bg-gradient-to-r from-pink to-purple text-white px-4 py-2 rounded-full text-sm font-medium">
                🎉 Акция: -20% на первый заказ
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Торты вашей
              <span className="bg-gradient-to-r from-pink via-purple to-yellow bg-clip-text text-transparent"> мечты</span>
            </h1>
            
            <p className="text-xl text-muted-foreground">
              Создаём уникальные торты на заказ с доставкой по Москве. 
              Натуральные ингредиенты, авторский дизайн и вкус, который запоминается.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-gradient-to-r from-pink to-purple hover:opacity-90 text-lg px-8">
                <Link to="/constructor">
                  <Icon name="Sparkles" size={20} className="mr-2" />
                  Создать свой торт
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8">
                <Link to="/cakes">
                  Каталог тортов
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-pink">500+</div>
                <div className="text-sm text-muted-foreground">Довольных клиентов</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple">4.9</div>
                <div className="text-sm text-muted-foreground">Средний рейтинг</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow">24ч</div>
                <div className="text-sm text-muted-foreground">Срок изготовления</div>
              </div>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-pink/20 to-purple/20 p-8 backdrop-blur">
              <div className="w-full h-full bg-white rounded-2xl shadow-2xl flex items-center justify-center text-9xl">
                🎂
              </div>
            </div>
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 animate-float">
              <div className="flex items-center gap-3">
                <div className="text-3xl">⭐</div>
                <div>
                  <div className="font-bold">4.9/5</div>
                  <div className="text-xs text-muted-foreground">250+ отзывов</div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 animate-float" style={{animationDelay: '1s'}}>
              <div className="flex items-center gap-3">
                <div className="text-3xl">🚚</div>
                <div>
                  <div className="font-bold">Бесплатно</div>
                  <div className="text-xs text-muted-foreground">от 3000₽</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
