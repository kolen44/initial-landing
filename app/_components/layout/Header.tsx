'use client';

import Link, { LinkProps } from 'next/link';
import { useTranslations } from 'next-intl';
import { AnchorHTMLAttributes, useState } from 'react';

import cn from '@/_utils/basic/cn';
import scrollToElement from '@/_utils/helpers/scrollToElement';

import useSupportUrl from '@/_hooks/useSupportUrl';

import { buttonVariants } from '@/_components/ui/Button';

import BurgerMenu from '/public/icons/burgerMenu.svg';
import LogoRu from '/public/icons/logoRu.svg';

type HeaderProps = {
  logoLink?: string;
  withButtons?: boolean;
  withLogin?: boolean;
  loginButtonText?: string;
  isSticky?: boolean;
};

type NavlinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

const Navlink = (props: NavlinkProps) => {
  const { className, children, ...rest } = props;

  return (
    <Link
      className={cn(
        'flex items-center justify-center rounded-[41px] px-4 py-2 text-[15px] font-semibold leading-[24px] duration-300',
        className
      )}
      {...rest}
    >
      {children}
    </Link>
  );
};

const Header = (props: HeaderProps) => {
  const {
    logoLink = '/',
    withButtons = false,
    isSticky = true,
    withLogin = false,
    loginButtonText = 'Войти',
  } = props;

  const t = useTranslations();

  const supportUrl = useSupportUrl();

  const [isNavOpened, setIsNavOpened] = useState<boolean>(false);

  return (
    <header
      id="header"
      className={cn('inset-x-0 top-0 z-30 flex w-full flex-col', {
        'fixed bottom-0 h-full': isNavOpened,
        'sticky': !isNavOpened && isSticky,
      })}
    >
      {/* Header with navigation menu itself */}
      <div
        className={cn('flex w-full flex-1 flex-col items-center', {
          'bg-white': isNavOpened,
          'bg-white/60 backdrop-blur-xl': !isNavOpened && isSticky,
        })}
      >
        <div className="flex h-16 w-full max-w-7xl shrink-0 justify-between gap-4 px-5 md:px-6">
          <div className="relative z-50 flex items-center justify-center gap-3">
            {withButtons && (
              <button
                onClick={() => setIsNavOpened((prev) => !prev)}
                className="h-fit w-fit md:hidden"
              >
                <BurgerMenu />
              </button>
            )}
            {logoLink ? (
              <Link href={logoLink}>
                <LogoRu />
              </Link>
            ) : (
              <LogoRu />
            )}
          </div>
          {withLogin && (
            <div className="flex items-center justify-center gap-2">
              <Link
                href="https://salebot.site/54b6334b01eb95840883e9cfdebd3afa_1"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: 'sm' }),
                  'flex items-center justify-center rounded-full',
                  {
                    'hidden md:flex': isNavOpened,
                  }
                )}
              >
                {loginButtonText}
              </Link>
            </div>
          )}
          {withButtons && (
            <div className="relative z-50 flex items-center justify-center gap-2">
              <Link
                href="#tariffs"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToElement('tariffs');
                }}
                className={cn(
                  buttonVariants({ size: 'sm' }),
                  'flex items-center justify-center rounded-full',
                  {
                    'hidden md:flex': isNavOpened,
                  }
                )}
              >
                <p className="line-clamp-1 hidden xs:block">Получить доступ</p>
                <p className="line-clamp-1 block xs:hidden">Доступ</p>
              </Link>
            </div>
          )}
        </div>

        {/* Full screen dropdown menu for mobile devices */}
        {isNavOpened && (
          <nav className="flex h-full w-full flex-col items-center justify-between px-5">
            <div className="flex w-full flex-col items-center gap-2">
              <Link
                href="#tariffs"
                onClick={(e) => {
                  e.preventDefault();
                  setIsNavOpened(false);
                  setTimeout(() => {
                    scrollToElement('tariffs');
                  }, 100);
                }}
                className={cn(buttonVariants({ size: 'sm' }), 'w-full')}
              >
                Получить доступ
              </Link>
            </div>
            <div className="flex flex-col items-center">
              <Navlink
                href="/html/user-agreement"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('common.user-agreement')}
              </Navlink>
              <Navlink
                href={supportUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('common.contact-support')}
              </Navlink>
              <p className="pb-10 pt-6 text-[13px] leading-[20px] text-[#A3A3A3]">
                {new Date().getFullYear()}, {t('common.app-name')}.{' '}
                {t('common.rights-reserved')}
              </p>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
