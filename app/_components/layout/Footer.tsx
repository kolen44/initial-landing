'use client';

import Link, { LinkProps } from 'next/link';
import { AnchorHTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

import useSupportUrl from '@/_hooks/useSupportUrl';

type NavLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

const NavLink = (props: NavLinkProps) => {
  const { className, children, ...rest } = props;

  return (
    <Link
      {...rest}
      className={cn(
        'w-fit cursor-pointer text-xs text-black/60 duration-200 hover:underline',
        className
      )}
    >
      {children}
    </Link>
  );
};

const Footer = () => {
  const supportUrl = useSupportUrl();

  const footerLinks = [
    {
      title: 'Оферта',
      url: '/html/offer',
    },
    {
      title: 'Политика обработки ПД',
      url: '/html/data-processing',
    },
    {
      title: 'Порядок оформления подписки',
      url: '/html/auto-renewal',
    },
  ];

  return (
    <footer className="mt-auto flex w-full max-w-screen-xl flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-4">
      <p className="order-2 px-5 py-6 text-xs text-black/60 lg:order-1 lg:p-6">
        © {new Date().getFullYear()}, общество с ограниченной ответственностью
        &laquo;НЬЮ МИ&raquo;, ИНН 9706045828. Все&nbsp;права защищены
        <br />
        г. Москва, наб. Якиманская, д. 2 к. 1, кв./оф. помещ. 1/1
      </p>
      <div className="order-1 flex flex-col flex-wrap justify-center gap-4 px-5 py-6 lg:order-2 lg:flex-row lg:items-center lg:justify-end lg:p-6">
        <NavLink href={supportUrl} target="_blank" rel="noopener noreferrer">
          Связаться с&nbsp;поддержкой
        </NavLink>
        {footerLinks.map((link, index) => (
          <NavLink key={index} href={link.url}>
            {link.title}
          </NavLink>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
