import Check from '/public/icons/check.svg';

export type AchievementCardProps = {
  title: string;
  list: Array<string>;
};

const AchievementCard = (props: AchievementCardProps) => {
  const { title, list } = props;

  return (
    <div className="flex flex-col gap-4 rounded-[32px] bg-black/5 p-6 md:min-w-[320px]">
      <p className="mx-auto text-center text-lg font-bold">{title}</p>
      <ul className="flex flex-col">
        {list.map((item, index) => (
          <li key={index} className="flex gap-3 py-2">
            <Check className="h-6 w-6 shrink-0 fill-black/60 p-0.5" />
            <p className="text-sm font-medium text-black/60">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AchievementCard;
