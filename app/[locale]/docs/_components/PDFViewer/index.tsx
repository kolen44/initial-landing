'use client';

import type { PDFDocumentProxy } from 'pdfjs-dist';
import { useRef, useState } from 'react';
import { pdfjs, Document, Page } from 'react-pdf';
import { useResizeObserver } from 'usehooks-ts';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

import Spinner from '@/_components/ui/Spinner';

import './styles.css';

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const options = {
  cMapUrl: '/cmaps/',
  standardFontDataUrl: '/standard_fonts/',
};

const maxWidth = 800;

type PDFViewerProps = { file: string };

const PDFViewer = (props: PDFViewerProps) => {
  const { file } = props;

  const [numPages, setNumPages] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const size = useResizeObserver({ ref: containerRef });

  function onDocumentLoadSuccess({
    numPages: nextNumPages,
  }: PDFDocumentProxy): void {
    setNumPages(nextNumPages);
  }

  return (
    <div
      className="pdf-document-container flex min-h-full flex-1 items-center justify-center"
      ref={containerRef}
    >
      <Document
        file={file}
        onLoadSuccess={onDocumentLoadSuccess}
        options={options}
        loading={<Spinner color="black" />}
      >
        {Array.from({ length: numPages }).map((_, index) => (
          <Page
            key={`page_${index + 1}`}
            pageNumber={index + 1}
            width={size.width && size.width <= maxWidth ? size.width : maxWidth}
          />
        ))}
      </Document>
    </div>
  );
};

export default PDFViewer;
