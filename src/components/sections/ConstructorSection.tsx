import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import Icon from '@/components/ui/icon';

const ConstructorSection = () => {
  const steps = [
    { icon: 'Layers', title: 'Выберите тип и размер', description: 'Количество ярусов и размер торта' },
    { icon: 'Palette', title: 'Дизайн и цвета', description: 'Выберите оформление и цветовую гамму' },
    { icon: 'Cookie', title: 'Вкус и начинка', description: 'Бисквит, крем, фрукты и добавки' },
    { icon: 'Sparkles', title: 'Декор и надпись', description: 'Украшения, фигурки и текст на торте' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple/5 via-pink/5 to-yellow/5">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Создайте торт своей мечты
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Воспользуйтесь нашим интерактивным конструктором и создайте уникальный торт 
              с идеальным сочетанием вкуса, размера и дизайна
            </p>

            <div className="space-y-4 mb-8">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-pink to-purple flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <Icon name={step.icon as any} size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-gradient-to-r from-pink to-purple hover:opacity-90">
                <Link to="/constructor">
                  <Icon name="Wand2" size={20} className="mr-2" />
                  Открыть конструктор
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/custom-order">
                  Индивидуальный заказ
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <Card className="p-8 bg-white shadow-2xl">
              <div className="aspect-square bg-gradient-to-br from-pink/10 to-purple/10 rounded-2xl flex items-center justify-center mb-6">
                <div className="text-center">
                  <div className="text-8xl mb-4">🎨</div>
                  <div className="text-2xl font-bold mb-2">Конструктор тортов</div>
                  <div className="text-muted-foreground">Бесконечные возможности</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-pink/10 rounded-lg">
                  <div className="text-3xl mb-2">🍰</div>
                  <div className="font-bold">12+</div>
                  <div className="text-xs text-muted-foreground">Вкусов</div>
                </div>
                <div className="text-center p-4 bg-purple/10 rounded-lg">
                  <div className="text-3xl mb-2">🎨</div>
                  <div className="font-bold">50+</div>
                  <div className="text-xs text-muted-foreground">Дизайнов</div>
                </div>
                <div className="text-center p-4 bg-yellow/10 rounded-lg">
                  <div className="text-3xl mb-2">✨</div>
                  <div className="font-bold">100+</div>
                  <div className="text-xs text-muted-foreground">Декораций</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConstructorSection;
