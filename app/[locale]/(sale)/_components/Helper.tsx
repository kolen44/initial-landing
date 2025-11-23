import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

import Section from '@/_components/ui/Section';

import CardShortVideoIcon from '/public/icons/cardShortVideo.svg';
import CardsSpreadIcon from '/public/icons/cardsSpread.svg';
import CardsStackIcon from '/public/icons/cardsStack.svg';
import CompasIcon from '/public/icons/compas.svg';
import MessageBubbleOutlinedIcon from '/public/icons/messageBubbleOutlined.svg';
import OpenedBookIcon from '/public/icons/openedBook.svg';
import SparklesOutlinedIcon from '/public/icons/sparklesOutlined.svg';
import TextFormatIcon from '/public/icons/textFormat.svg';

const Item = (props: HTMLAttributes<HTMLDivElement>) => {
  const { title, className, children, ...rest } = props;

  return (
    <div className={cn('flex gap-3', className)} {...rest}>
      {children}
      <p className="text-lg font-semibold md:text-xl">{title}</p>
    </div>
  );
};

const Helper = () => {
  return (
    <Section
      verticalSpacing="lg"
      title={'Ньюми — помощник с\u00A0четырьмя нейросетями внутри'}
      className="max-w-[900px] gap-8 md:gap-12"
      contentWrapperClassName="grid md:grid-cols-2 gap-6 md:gap-10"
    >
      <Item title={'Посты'}>
        <CardsSpreadIcon className="h-8 w-8 shrink-0" />
      </Item>
      <Item title={'Сторителлинг для соцсетей'}>
        <OpenedBookIcon className="h-8 w-8 shrink-0" />
      </Item>
      <Item title={'Тг-канал'}>
        <MessageBubbleOutlinedIcon className="h-8 w-8 shrink-0" />
      </Item>
      <Item title={'Строка с СhatGPT'}>
        <SparklesOutlinedIcon className="h-8 w-8 shrink-0" />
      </Item>
      <Item title={'Сториз'}>
        <CardsStackIcon className="h-8 w-8 shrink-0" />
      </Item>
      <Item title={'Чек-листы по продажам и личному бренду'}>
        <TextFormatIcon className="h-8 w-8 shrink-0" />
      </Item>
      <Item title={'Рилз, шортс, тик-ток'}>
        <CardShortVideoIcon className="h-8 w-8 shrink-0" />
      </Item>
      <Item title={'Гайд «профессия контент маркетолог Ньюми»'}>
        <CompasIcon className="h-8 w-8 shrink-0" />
      </Item>
    </Section>
  );
};

export default Helper;
