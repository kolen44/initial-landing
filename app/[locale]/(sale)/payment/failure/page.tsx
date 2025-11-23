'use client';

import { useMutation } from '@tanstack/react-query';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import Alert from '@/_components/ui/Alert';
import Button from '@/_components/ui/Button';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import BillingService, {
  GetNewLinkParams,
} from '../../_services/billing.service';

import cryingCat from '/public/images/cryingCat.png';

type PageProps = {
  searchParams: {
    order_id?: string;
  };
};

const Page = (props: PageProps) => {
  const {
    searchParams: { order_id: orderId },
  } = props;

  const router = useRouter();

  const [isRetryButtonDisabled, setIsRetryButtonDisabled] =
    useState<boolean>(false);
  const [isErrorAlertOpened, setIsErrorAlertOpened] = useState<boolean>(false);

  const { mutate: getNewLink, isPending: isGetNewLinkPending } = useMutation({
    mutationKey: ['get-new-link', orderId],
    mutationFn: (params: GetNewLinkParams) => BillingService.getNewLink(params),
    onSuccess: (data) => {
      setIsRetryButtonDisabled(true);

      if (data.payment_link) {
        router.push(data.payment_link);
      }
    },
    onError: () => {
      // Show error alert for 5 seconds
      setIsErrorAlertOpened(true);
      setTimeout(() => {
        setIsErrorAlertOpened(false);
      }, 5000);
    },
  });

  const onRetryButtonClick = () => {
    if (orderId) {
      setIsErrorAlertOpened(false);
      getNewLink({ orderId });
    }
  };

  return (
    <MainWrapper>
      <section className="flex max-w-sm flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4">
          <Image
            src={cryingCat}
            className="h-[120px] w-[120px] object-contain"
            alt="Clapping hands"
          />
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-center text-2xl font-bold">
              Оплата не&nbsp;прошла
            </h1>
            <p className="text-center text-black/60">
              &nbsp;К&nbsp;сожалению, при оплате произошла ошибка, попробуйте
              еще раз
            </p>
          </div>
        </div>
        {orderId && (
          <Button
            size="lg"
            disabled={isRetryButtonDisabled}
            isLoading={isGetNewLinkPending}
            onClick={onRetryButtonClick}
            className="w-full"
          >
            Попробовать другой способ
          </Button>
        )}
      </section>

      {/* Error alert */}
      <Alert
        type="error"
        title="Ошибка"
        isOpened={isErrorAlertOpened}
        onCancel={() => setIsErrorAlertOpened(false)}
      >
        Произошла ошибка во время получения новый ссылки на&nbsp;оплату.
        Попробуйте еще раз
      </Alert>
    </MainWrapper>
  );
};

export default Page;
