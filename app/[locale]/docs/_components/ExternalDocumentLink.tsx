import Link from 'next/link';

type ExternalDocumentLinkProps = { href: string };

const ExternalDocumentLink = (props: ExternalDocumentLinkProps) => {
  const { href } = props;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-black/60 underline"
    >
      Открыть HTML-версию
    </Link>
  );
};

export default ExternalDocumentLink;
