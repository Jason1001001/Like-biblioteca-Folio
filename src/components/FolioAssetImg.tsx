import { useEffect, useState } from 'react';
import { resolverAssetFolio, type TipoAssetFolio } from '../lib/data';

interface FolioAssetImgProps {
  slugOrTitulo: string;
  tipo: TipoAssetFolio;
  alt: string;
  className?: string;
}

export function FolioAssetImg({
  slugOrTitulo,
  tipo,
  alt,
  className = '',
}: FolioAssetImgProps) {
  const primaria = resolverAssetFolio(slugOrTitulo, tipo);
  const [src, setSrc] = useState(primaria);
  const [pasoFallback, setPasoFallback] = useState(0);

  useEffect(() => {
    setSrc(primaria);
    setPasoFallback(0);
  }, [primaria]);

  const manejarError = () => {
    if (pasoFallback === 0 && src.endsWith('.jpg')) {
      setPasoFallback(1);
      setSrc(src.replace(/\.jpg$/i, '.jpeg'));
      return;
    }
    if (pasoFallback === 1) {
      setPasoFallback(2);
      setSrc(src.replace(/\.jpeg$/i, '.png'));
      return;
    }
    if (pasoFallback < 3) {
      setPasoFallback(3);
      setSrc(
        tipo === 'libro'
          ? '/assets/libros/el-principito.jpg'
          : '/assets/manuales/guia-el-principito.jpg'
      );
    }
  };

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={manejarError}
      className={className}
    />
  );
}
