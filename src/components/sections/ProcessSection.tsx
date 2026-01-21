import Icon from '@/components/ui/icon';

const ProcessSection = () => {
  const steps = [
    {
      number: '01',
      icon: 'MessageSquare',
      title: 'Оформите заказ',
      description: 'Выберите торт из каталога или создайте в конструкторе. Оставьте заявку онлайн или позвоните нам'
    },
    {
      number: '02',
      icon: 'Pencil',
      title: 'Согласование деталей',
      description: 'Наш менеджер свяжется с вами для уточнения всех деталей: дизайна, вкуса и времени доставки'
    },
    {
      number: '03',
      icon: 'ChefHat',
      title: 'Изготовление',
      description: 'Опытные кондитеры создают ваш торт из свежих ингредиентов с соблюдением всех технологий'
    },
    {
      number: '04',
      icon: 'Truck',
      title: 'Доставка',
      description: 'Доставим торт в специальной упаковке точно в указанное время и место'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Как мы работаем
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Простой и понятный процесс от заказа до доставки
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-pink via-purple to-transparent -z-10"></div>
              )}
              <div className="relative">
                <div className="text-6xl font-bold text-pink/10 mb-4">{step.number}</div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink to-purple flex items-center justify-center text-white mb-4 -mt-12 ml-12 shadow-lg">
                  <Icon name={step.icon as any} size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
