"use client";

import { useState, type ReactNode } from "react";
import { ImageOff } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/componentes/ui/dialog";
import { cn } from "@/lib/utilidades";

interface PropsFotoConVisor {
  /** Id del Archivo. El contenido se sirve por /api/archivos/<id>/ver. */
  archivoId: string;
  alt: string;
  /**
   * Clases de la miniatura (tamaño, radio, borde). Van en la CAJA, no en la
   * imagen: la caja es la que reserva el lugar mientras la foto no llegó, así
   * que tiene que tener tamaño propio (`h-28 w-28`, `aspect-square w-full`).
   */
  className?: string;
  /**
   * Contenido opcional al lado de la miniatura (nombre, fecha) que forma parte
   * del mismo disparador: en una lista de archivos, tocar la fila entera abre
   * la foto, no solo el cuadradito.
   */
  children?: ReactNode;
}

/**
 * Miniatura de una foto que, al tocarla, se abre en grande DENTRO de la app
 * (un diálogo) en vez de una pestaña nueva del navegador.
 *
 * Ni la miniatura ni la ampliada se muestran a medio llegar: mientras baja la
 * foto se ve un espectro del tamaño que va a ocupar, y la imagen aparece con
 * un fundido recién completa. Sin eso, una foto de celular (la del diario pesa
 * lo que sacó la cámara) se dibujaba de a franjas y empujaba lo de abajo.
 */
export function FotoConVisor({
  archivoId,
  alt,
  className,
  children,
}: PropsFotoConVisor) {
  const [abierta, setAbierta] = useState(false);
  const url = `/api/archivos/${archivoId}/ver`;

  const caja = cn("relative block overflow-hidden rounded-md", className);
  // La `key` reinicia la espera si la misma miniatura pasa a otra foto.
  const capas = <CapasMiniatura key={url} url={url} alt={alt} />;
  const abrir = (): void => setAbierta(true);

  return (
    <>
      {/*
        Sin `children`, el BOTÓN es la caja. Un <button> no se estira aunque
        sea `block`: toma el ancho de su contenido, y acá el contenido es
        absoluto y no aporta ninguno. Con la caja en un <span> adentro, un
        `w-full` medía el 100 % de cero y la foto no se veía.
      */}
      {children ? (
        <button
          type="button"
          onClick={abrir}
          aria-label={`Ver ${alt} en grande`}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <span className={caja}>{capas}</span>
          {children}
        </button>
      ) : (
        <button
          type="button"
          onClick={abrir}
          aria-label={`Ver ${alt} en grande`}
          className={caja}
        >
          {capas}
        </button>
      )}

      <Dialog open={abierta} onOpenChange={setAbierta}>
        <DialogContent className="flex max-w-3xl items-center justify-center border-none bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">{alt}</DialogTitle>
          <FotoAmpliada url={url} alt={alt} />
        </DialogContent>
      </Dialog>
    </>
  );
}

type EstadoCarga = "cargando" | "lista" | "fallida";

/**
 * Sigue la carga de un `<img>`. El `ref` cubre la foto que ya estaba en la
 * caché: puede quedar completa antes de que React le cuelgue el `onLoad`, y
 * sin esto se quedaría en el espectro para siempre.
 */
function useCargaImagen(): {
  estado: EstadoCarga;
  propsImagen: {
    ref: (img: HTMLImageElement | null) => void;
    onLoad: () => void;
    onError: () => void;
  };
} {
  const [estado, setEstado] = useState<EstadoCarga>("cargando");
  return {
    estado,
    propsImagen: {
      ref: (img) => {
        if (img?.complete && img.naturalWidth > 0) setEstado("lista");
      },
      onLoad: () => setEstado("lista"),
      onError: () => setEstado("fallida"),
    },
  };
}

/**
 * Lo que va DENTRO de la caja de la miniatura, todo `absolute inset-0`: la
 * caja tiene el tamaño que le da quien la usa y esto la llena. Por eso el
 * espectro ocupa exactamente el lugar de la foto y no se mueve nada cuando
 * llega.
 */
function CapasMiniatura({ url, alt }: { url: string; alt: string }) {
  const { estado, propsImagen } = useCargaImagen();

  return (
    <>
      {estado === "cargando" && (
        <span aria-hidden className="absolute inset-0 animate-pulse bg-muted" />
      )}
      {estado === "fallida" && (
        <span className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground">
          <ImageOff className="h-5 w-5" />
        </span>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element -- ruta dinámica autorizada, no optimizable */}
      <img
        {...propsImagen}
        src={url}
        alt={alt}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
          estado === "lista" ? "opacity-100" : "opacity-0",
        )}
      />
    </>
  );
}

/**
 * La foto en el diálogo. Acá no hay un tamaño de antemano —es el de la foto,
 * hasta el 85 % del alto—, así que mientras carga el lugar lo ocupa un
 * espectro 4:3 y la imagen espera encima, invisible; al llegar pasa a ocupar
 * su propio lugar. Casi siempre ya está en caché por la miniatura: el
 * espectro se ve solo si se la tocó antes de que terminara de bajar.
 */
function FotoAmpliada({ url, alt }: { url: string; alt: string }) {
  const { estado, propsImagen } = useCargaImagen();

  return (
    <div className="relative w-full">
      {estado === "cargando" && (
        <div
          aria-hidden
          className="aspect-[4/3] max-h-[85vh] w-full animate-pulse rounded-lg bg-muted"
        />
      )}
      {estado === "fallida" && (
        <div className="flex aspect-[4/3] max-h-[85vh] w-full flex-col items-center justify-center gap-2 rounded-lg bg-muted text-sm text-muted-foreground">
          <ImageOff className="h-8 w-8" />
          No se pudo cargar la foto.
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element -- ruta dinámica autorizada, no optimizable */}
      <img
        {...propsImagen}
        src={url}
        alt={alt}
        className={cn(
          "max-h-[85vh] w-full rounded-lg object-contain transition-opacity duration-300",
          estado === "lista"
            ? "opacity-100"
            : "absolute inset-0 h-full opacity-0",
        )}
      />
    </div>
  );
}
