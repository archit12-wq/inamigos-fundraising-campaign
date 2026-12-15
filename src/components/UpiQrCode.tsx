import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface UpiQrCodeProps {
  upiUri: string;
  amountLabel: string;
}

export function UpiQrCode({ upiUri, amountLabel }: UpiQrCodeProps) {
  const [dataUrl, setDataUrl] = useState<string>('');
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#1C1917',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (!cancelled) {
          setDataUrl(url);
          setError(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [upiUri]);

  if (error) {
    return (
      <div className="w-[216px] h-[216px] bg-white border border-stone-300 rounded flex items-center justify-center p-4 text-center text-xs text-stone-600">
        Scan QR from the official poster or copy UPI ID below.
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center bg-white border border-stone-300 rounded-md p-3">
      {dataUrl ? (
        <img
          src={dataUrl}
          alt={`Scannable UPI QR code for InAmigos Foundation (${amountLabel})`}
          width={216}
          height={216}
          className="w-[216px] h-[216px] block"
        />
      ) : (
        <div
          aria-label="Generating QR code"
          className="w-[216px] h-[216px] bg-stone-100 animate-pulse rounded"
        />
      )}
      <span className="mt-2 font-mono text-[11px] text-stone-600 tabular-nums">
        {amountLabel}
      </span>
    </div>
  );
}
