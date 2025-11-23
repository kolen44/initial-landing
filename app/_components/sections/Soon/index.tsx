import Section from '@/_components/ui/Section';

import Card from './Card';

import BagOutlinedIcon from '/public/icons/bagOutlined.svg';
import CalendarOutlined from '/public/icons/calendarOutlined.svg';
import MailOutlinedIcon from '/public/icons/mailOutlined.svg';
import StarOutlinedIcon from '/public/icons/starOutlined.svg';
import SunOutlinedIcon from '/public/icons/sunOutlined.svg';
import WalletOutlinedIcon from '/public/icons/walletOutlined.svg';

const iconClassName = 'h-8 w-8 shrink-0 fill-black/30 p-0.5';

const Soon = () => {
  return (
    <Section
      title={'Скоро в\u00A0Ньюми'}
      verticalSpacing="lg"
      className="gap-8 md:gap-12"
      contentWrapperClassName="items-center gap-8 md:gap-12"
    >
      <div className="grid w-full gap-x-16 gap-y-8 md:grid-cols-2 md:gap-y-12">
        <Card
          title={'Командный доступ'}
          subtitle={
            'Создавайте контент вместе с\u00A0командой, делегируйте и\u00A0добивайтесь большего'
          }
        >
          <StarOutlinedIcon className={iconClassName} />
        </Card>
        <Card
          title={'Реферальная программа'}
          subtitle={'Получайте бонусы за\u00A0привлечение пользователей Ньюми'}
        >
          <WalletOutlinedIcon className={iconClassName} />
        </Card>
        <Card
          title={'Контент-план'}
          subtitle={
            'Получайте готовый контент-план, темы и\u00A0тексты для\u00A0рассылок по email, СМС и\u00A0в\u00A0ботах'
          }
        >
          <MailOutlinedIcon className={iconClassName} />
        </Card>
        <Card
          title={'Свои продукты'}
          subtitle={
            'Создавайте лид-магниты, марафоны, курсы и\u00A0другие продукты'
          }
        >
          <BagOutlinedIcon className={iconClassName} />
        </Card>
        <Card
          title={'Идеи для\u00A0привлечения'}
          subtitle={
            'Создавайте рекламные креативы, интеграции и\u00A0спецпроекты, которые решат задачи маркетинга'
          }
        >
          <SunOutlinedIcon className={iconClassName} />
        </Card>
        <Card
          title={'Календарь запусков'}
          subtitle={'Планируйте график и\u00A0следите за\u00A0сроками проектов'}
        >
          <CalendarOutlined className={iconClassName} />
        </Card>
      </div>
      <div className="flex w-full max-w-screen-sm flex-col items-center gap-8 md:gap-6">
        <p className="text-center font-[450] text-black/60 md:text-lg">
          &nbsp;И&nbsp;другие функции, которые помогут создавать контент
          и&nbsp;решать задачи онлайн-продвижения и&nbsp;увеличения прибыли.
        </p>
        <p className="text-center text-xs font-[450] text-black/60 md:text-sm">
          *Купившие годовой тариф получат доступ к&nbsp;ряду новых функций без
          дополнительных оплат.
        </p>
      </div>
    </Section>
  );
};

export default Soon;
