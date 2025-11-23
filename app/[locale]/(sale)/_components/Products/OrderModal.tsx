'use client';

import Cookies from 'js-cookie';
import { useSearchParams } from 'next/navigation';

import prepareCookieValue from '@/_utils/helpers/prepareCookieValue';

import Modal from '@/_components/ui/Modal';

import OrderForm from '../OrderForm';

type PurchaseModalProps = {
  onClose: () => void;
  productKey?: string;
};

const OrderModal = (props: PurchaseModalProps) => {
  const { onClose, productKey } = props;

  const searchParams = useSearchParams();

  // Data from url
  const nameFromUrl = searchParams.get('name');
  const phoneFromUrl = searchParams.get('phone');
  const emailFromUrl = searchParams.get('email');

  // Data from Cookies
  const nameFromCookies = Cookies.get('name');
  const phoneFromCookies = Cookies.get('phone');
  const emailFromCookies = Cookies.get('email');

  // Initial user data that is necessary for form
  const initialName = nameFromUrl || prepareCookieValue(nameFromCookies);
  const initialPhone = phoneFromUrl || prepareCookieValue(phoneFromCookies);
  const initialEmail = emailFromUrl || prepareCookieValue(emailFromCookies);

  return (
    <Modal
      onClose={onClose}
      className="relative w-full max-w-xl overflow-hidden rounded-[20px] bg-white lg:max-w-6xl"
    >
      <OrderForm
        name={initialName}
        phone={initialPhone}
        email={initialEmail}
        productKey={productKey}
        insideModal={true}
        onClose={onClose}
      />
    </Modal>
  );
};

export default OrderModal;
