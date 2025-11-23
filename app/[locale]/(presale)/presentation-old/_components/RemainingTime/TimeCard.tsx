type TimeCardProps = {
  time: string;
  title: string;
};

const TimeCard = (props: TimeCardProps) => {
  const { time, title } = props;

  return (
    <div className="md:win-w-auto flex min-w-[92px] flex-col items-center gap-1 rounded-2xl bg-black/5 px-4 py-3 md:gap-0 md:rounded-[32px] md:px-6 md:py-4">
      <div className="flex justify-center text-2xl font-black md:min-w-32 md:text-8xl">
        {time}
      </div>
      <p className="text-center text-xs font-semibold uppercase">{title}</p>
    </div>
  );
};

export default TimeCard;
