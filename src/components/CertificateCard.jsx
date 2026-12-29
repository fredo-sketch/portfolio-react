import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export default function CertificateCard({
  title,
  issuer,
  year,
  badgeColor = 'bg-neo-yellow',
  pdfUrl,
  credentialUrl,
}) {
  const containerRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | loading | ready | error
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    const host = containerRef.current;
    if (!pdfUrl || !host) return;
    let cancelled = false;
    let loadingTask;

    async function renderPdf() {
      setStatus('loading');
      setPageCount(0);
      host.innerHTML = '';

      try {
        // getDocument harus dikasih object, bukan string
        loadingTask = pdfjsLib.getDocument({ url: pdfUrl });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        setPageCount(pdf.numPages);
        const containerWidth = Math.max(host.clientWidth - 16, 260);
        const dpr = window.devicePixelRatio || 1; // biar tajam di HP

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const unscaledViewport = page.getViewport({ scale: 1 });
          const scale = (containerWidth / unscaledViewport.width) * dpr;
          const viewport = page.getViewport({ scale });

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.className = 'w-full h-auto border-2 border-black bg-white block';

          host.appendChild(canvas);
          await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        }

        if (!cancelled) setStatus('ready');
      } catch (err) {
        if (!cancelled) {
          console.error('PDFJS_ERROR:', err);
          setStatus('error');
        }
      }
    }

    renderPdf();

    return () => {
      cancelled = true;
      loadingTask?.destroy();
    };
  }, [pdfUrl]);

  return (
    <div className="bg-white border-4 border-black shadow-neo flex flex-col w-full transition-transform hover:-translate-y-1">
      {/* Area Scroll PDF */}
      <div className="border-b-4 border-black p-4 bg-[#E5E5DF] flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-bold uppercase">
          <span>
            {pageCount > 0 ? `PDF Preview (${pageCount} page${pageCount > 1 ? 's' : ''})` : 'PDF Preview'}
          </span>
          {pdfUrl && (
            <a href={pdfUrl} target="_blank" rel="noreferrer" className="underline">
              Open PDF &rarr;
            </a>
          )}
        </div>

        <div className="relative max-h-[380px] sm:max-h-[440px] overflow-y-auto border-2 border-black bg-white p-2">
          {status === 'loading' && (
            <p className="py-16 text-center text-sm font-bold uppercase">Loading PDF...</p>
          )}
          {status === 'error' && (
            <div className="py-12 px-4 text-center">
              <p className="text-sm font-bold uppercase mb-3">
                Preview gagal dimuat di frame
              </p>
              {pdfUrl && (
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-neo-yellow border-2 border-black px-4 py-2 text-xs font-bold uppercase"
                >
                  Buka PDF Langsung
                </a>
              )}
            </div>
          )}
          <div ref={containerRef} className="flex flex-col gap-3" />
        </div>
      </div>

      {/* Detail Sertifikat */}
      <div className="p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg md:text-2xl font-bold uppercase leading-tight">
              {title}
            </h3>
            <p className="text-gray-800 font-medium mt-1">{issuer}</p>
          </div>
          <span
            className={`${badgeColor} px-3 py-1 text-xs font-bold border-2 border-black rounded-full whitespace-nowrap`}
          >
            {year}
          </span>
        </div>

        {credentialUrl && (
          <a
            href={credentialUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full bg-white border-2 border-black px-4 py-2.5 font-bold uppercase text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all text-center block"
          >
            Verify Credential &rarr;
          </a>
        )}
      </div>
    </div>
  );
}