import { DateTime } from 'luxon';
import { useEffect } from 'react';
import { useCountdown } from 'usehooks-ts';

type UseCountdownTimerParams = {
  endDate: string;
  currentDate: number; // Required to avoid hydration error
  withDays?: boolean;
};

type FormattedTime = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  secondsNumber: number;
  minutesNumber: number;
  hoursNumber: number;
  daysNumber: number;
};

const padTo2Digits = (time: number) => {
  return time.toString().padStart(2, '0');
};

const formatTime = (time: number, withDays: boolean): FormattedTime => {
  let seconds = time;
  let minutes = Math.floor(seconds / 60);
  let hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  seconds = seconds % 60;
  minutes = minutes % 60;

  if (withDays) {
    hours = hours % 24;
  }

  const formattedSeconds = padTo2Digits(seconds);
  const formattedMinutes = padTo2Digits(minutes);
  const formattedHours = padTo2Digits(hours);

  const formattedTime = {
    seconds: formattedSeconds,
    minutes: formattedMinutes,
    hours: formattedHours,
    days: days.toString(),
    secondsNumber: seconds,
    minutesNumber: minutes,
    hoursNumber: hours,
    daysNumber: days,
  };

  return formattedTime;
};

const useCountdownTimer = (params: UseCountdownTimerParams) => {
  const { endDate, currentDate, withDays = false } = params;

  const endDateInMilliseconds = DateTime.fromISO(endDate, {
    zone: 'Europe/Moscow',
  }).toMillis();

  let remainingTime = endDateInMilliseconds - currentDate;

  if (remainingTime < 0) {
    remainingTime = 0;
  }

  const [time, { startCountdown }] = useCountdown({
    countStart: Math.floor(remainingTime / 1000),
  });

  useEffect(() => {
    startCountdown();
  }, []);

  return formatTime(time, withDays);
};

export default useCountdownTimer;
