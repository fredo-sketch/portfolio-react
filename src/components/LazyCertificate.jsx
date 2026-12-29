import { lazy, Suspense, useEffect, useRef, useState } from 'react';

// Library PDF baru diunduh waktu pengunjung sudah dekat bagian sertifikat
const CertificateCard = lazy(() => import('./CertificateCard'));

export default function LazyCertificate(props) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const placeholder = <div className="h-[560px] border-4 border-black bg-white shadow-neo" />;

  return (
    <div ref={ref}>
      {near ? <Suspense fallback={placeholder}><CertificateCard {...props} /></Suspense> : placeholder}
    </div>
  );
}
