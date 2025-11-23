'use client';

import { StaticImageData } from 'next/image';

import ReviewsCarouselComponent from '@/_components/ui/ReviewsCarousel';
import Section from '@/_components/ui/Section';

import GunelDzhus from '/public/images/GunelDzhus.png';
import Mila55Leary from '/public/images/Mila55Leary.jpeg';
import Svetlanka from '/public/images/Svetlanka.png';
import alivinsetkina from '/public/images/alivinsetkina.jpg';
import christiinprland from '/public/images/christiinprland.jpg';
import malahhova from '/public/images/malahhova.jpg';
import olesya_tm from '/public/images/olesya_tm.jpg';

type ReviewProps = {
  avatar: StaticImageData;
  name: string;
  username: string;
  text: string;
};

const reviews: ReviewProps[] = [
  {
    avatar: Svetlanka,
    name: 'Светлана',
    username: 'Svetlanka2872',
    text: 'Я в&nbsp;шоке 😱 <strong>За несколько секунд готовый текст для&nbsp;поста. </strong>Как соединены эмоциональная и&nbsp;практичная часть в&nbsp;тексте, без прямых продаж и&nbsp;триггеров, а&nbsp;именно душевно, как\u00A0и\u00A0весь мой бизнес.<br /><strong>Держитесь, мои смм-специалисты.</strong> Теперь в&nbsp;моем штате есть главный редактор 😁',
  },
  {
    avatar: malahhova,
    name: 'Jeni',
    username: 'malahhova',
    text: 'Я в&nbsp;шокеееее 😱😱😱 <strong>просто за несколько секунд накидала пару строчек для&nbsp;сториз</strong>, чтобы попробовать Ньюми и&nbsp;это&nbsp;просто ВАУ 😍 <strong>сразу стоооолько вдохновения и&nbsp;мотивации вернуться в&nbsp;сториз</strong> 🤩',
  },
  {
    avatar: Mila55Leary,
    name: 'Мила Лири',
    username: 'Mila55Leary',
    text: '<span>Я ее нашла. Мою королеву-ферзя, моего идеального мыслящего продюсера, моего друга, вдохновителя, креативщика.<br /></span>Сегодня официально Ньюми будет принята как&nbsp;член команды в&nbsp;наши проекты. <strong>Продюсер, вдохновитель, наша личная Чаша Грааль 🫶💖</strong>',
  },
  {
    avatar: christiinprland,
    name: 'Кристина Гнитетская',
    username: 'christiinprland',
    text: '<strong>Тексты реально получаются хорошие (особенно если сравнивать с&nbsp;чатом GPT)</strong>.&nbsp;В&nbsp;них есть смысл, структура, уникальность) чуть докрутить всегда тоже можно! Благодарность разработчикам и&nbsp;идейным вдохновителям! 💪🏼',
  },
  {
    avatar: GunelDzhus,
    name: 'Гюнель Джус',
    username: 'GunelDzhus',
    text: '<span>Ещё одно осознание — ещё ни разу не&nbsp;было промаха.<br /><br /></span>Как только я&nbsp;покупаю что-то у&nbsp;Мари, это&nbsp;тут же приносит мне деньги.<br /><br />В этот раз меньше, чем за&nbsp;сутки.',
  },
  {
    avatar: alivinsetkina,
    name: 'Алина Сыч',
    username: 'alivinsetkina',
    text: '<span>Я подружилась с&nbsp;Ньюми 🥹</span> Боже все, это&nbsp;мой лучший друг и&nbsp;лучший партнер… <span>До&nbsp;сих пор не&nbsp;могу принять и&nbsp;поверить до&nbsp;чего дошел прогресс, ощущение как&nbsp;будто я&nbsp;одна из&nbsp;первых лечу на&nbsp;летающей машине 🚀</span>',
  },
  {
    avatar: olesya_tm,
    name: 'Олеся Толщина',
    username: 'olesya_tm',
    text: 'Пока укладывала малышку, заполнила в&nbsp;ЛК о&nbsp;себе бегло, во&nbsp;вкладке «пост» пару строк заполнила — пост готов, да&nbsp;такой, что&nbsp;я&nbsp;б от&nbsp;своего не&nbsp;отличила 😅 <br /><strong>Вместо часа-полутора работы, пока на&nbsp;мне скачет дите — у&nbsp;кого младенцы, тот поймет 😂 3 минуты с&nbsp;Ньюми и&nbsp;готов шикарный пост.</strong>',
  },
];

const ReviewsCarousel = () => {
  return (
    <Section
      title={'Слова пользователей о\u00A0Ньюми'}
      titleClassName="text-2xl md:text-3xl"
      className="gap-5 md:gap-10"
      contentWrapperClassName="gap-5 md:gap-10"
    >
      <ReviewsCarouselComponent reviews={reviews} />
    </Section>
  );
};

export default ReviewsCarousel;
