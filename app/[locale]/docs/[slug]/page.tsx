import { redirect } from 'next/navigation';
import { Fragment } from 'react';

import ExternalDocumentLink from '../_components/ExternalDocumentLink';
import PDFViewer from '../_components/PDFViewer';

const legalDocsUrls = [
  'data-processing-agreement-reg',
  'data-processing-agreement-user',
  'data-processing-agreement',
  'data-processing',
  'user-agreement',
  'ads-agreement',
  'offer',
] as const;

type PageProps = {
  params: {
    slug: (typeof legalDocsUrls)[number];
  };
};

const Page = (props: PageProps) => {
  const { slug } = props.params;

  if (!legalDocsUrls.includes(slug)) redirect('/waitlist');

  const docUrl = `https://billing.newme.io/static/${slug}.pdf`;

  return (
    <Fragment>
      <ExternalDocumentLink href={docUrl} />
      <PDFViewer file={docUrl} />
    </Fragment>
  );
};

export default Page;
