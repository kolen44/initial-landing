import ReviewsCarousel, { ReviewProps } from '@/_components/ui/ReviewsCarousel';

import Section from '@/_components/ui/Section';

import MParamonova from '/public/images/MParamonova.png';
import nagornaya45 from '/public/images/nagornaya45.png';
import shuvalova_anastasiya from '/public/images/shuvalova_anastasiya.jpg';

const reviews: ReviewProps[] = [
  {
    avatar: MParamonova,
    name: 'Марина Парамонова',
    username: 'MParamonova',
    text: 'А\u00A0у\u00A0меня сегодня День рождения 🥳 и\u00A0я\u00A0решила продать несколько лотов которые редко продаю и\u00A0новую услугу - составление 1 месяц сторис для\u00A0эксперта\n\n1 продажа уже есть новой услуги 🔥\nС\u00A0Ньюми теперь будем другим помогать\n\nПрогрев новой услуги делала всего 3 дня, по\u00A0скриптам и\u00A0плану Ньюми',
  },
  {
    avatar: nagornaya45,
    name: 'Анастасия Морозова',
    username: 'nagornaya45',
    text: 'Ньюми посты писать помогает, возражения отрабатывать тоже, мой стиль учитывает и\u00A0как\u00A0итог 24 продажи по 7000₽ уже есть👌\n\nЭкономится время на\u00A0написание постов, да их нужно немного редактировать, но\u00A0это скорее мой косяк, так\u00A0как\u00A0даже распаковку недоделала.\n\nНа\u00A0летнее солнцестояние продавала набор практик в\u00A0виде гайда, но\u00A0почти без\u00A0упоминаний и\u00A0прогрева, тоже около 20 тыс было продаж)',
  },
  {
    avatar: shuvalova_anastasiya,
    name: 'Анастасия Шувалова',
    username: 'shuvalova_anastasiya',
    text: 'Мои собственные продажи благодаря Ньюми - 100 000р и\u00A0это я\u00A0толком не\u00A0продавала, получились, можно сказать, случайно.\n\nА главное достижение - контент в\u00A0легкости! Успеваю вести и\u00A0ИГ и\u00A0ТГ канал (фантастика!), контент стал регулярным, глубоким, интересным. Появилась структура и\u00A0четкость в\u00A0стратегии ведения, а\u00A0не\u00A0как\u00A0раньше ситуативно.',
  },
];

const Reviews = () => {
  return (
    <Section
      title={'Слова пользователей о\u00A0Ньюми'}
      titleClassName="text-2xl md:text-3xl"
      className="gap-5 md:gap-10"
    >
      <ReviewsCarousel reviews={reviews} />
    </Section>
  );
};

export default Reviews;
