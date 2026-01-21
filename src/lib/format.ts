export const formatPrice = (price: number): string => {
  return price.toLocaleString('ru-RU') + '₽';
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatWeight = (weight: number): string => {
  if (weight >= 1000) {
    return `${(weight / 1000).toFixed(1)} кг`;
  }
  return `${weight} г`;
};
