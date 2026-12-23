import { useState, type FormEvent } from "react";
import { useObrasStore } from "@/hooks/use-obras-store";
import { GENEROS, publicarObraSchema, type ErroresObra } from "@/lib/publicar-schema";

const campoClass =
  "mt-1 w-full rounded-md border border-foreground/30 bg-background px-3 py-2 text-foreground";

function MensajeError({ id, mensajes }: { id: string; mensajes: string[] | undefined }) {
  if (!mensajes?.length) return null;
  return (
    <p
      id={id}
      className="mt-1 text-sm font-medium text-destructive [[data-theme=nocturno]_&]:text-red-400"
    >
      {mensajes[0]}
    </p>
  );
}

export function FormularioPublicar() {
  const enviar = useObrasStore((state) => state.enviar);
  const [errores, setErrores] = useState<ErroresObra>({});
  const [aviso, setAviso] = useState("");

  const manejarEnvio = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = new FormData(formulario);

    const resultado = publicarObraSchema.safeParse({
      titulo: datos.get("titulo"),
      autor: datos.get("autor"),
      genero: datos.get("genero"),
      precioClp: datos.get("precioClp"),
      declaracionAutoria: datos.get("declaracionAutoria") === "on",
    });

    if (!resultado.success) {
      setErrores(resultado.error.flatten().fieldErrors);
      setAviso("");
      return;
    }

    enviar(resultado.data);
    setErrores({});
    setAviso(`"${resultado.data.titulo}" quedó pendiente de revisión.`);
    formulario.reset();
  };

  const accesible = (campo: keyof ErroresObra) => ({
    id: campo,
    name: campo,
    "aria-invalid": Boolean(errores[campo]),
    "aria-describedby": errores[campo] ? `error-${campo}` : undefined,
  });

  return (
    <form onSubmit={manejarEnvio} noValidate className="rounded-lg border bg-card p-6">
      <h2 className="text-2xl font-semibold">Envía tu historia</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Demostración: los datos se guardan solo en este navegador y no se suben archivos.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="titulo" className="text-sm font-medium">
            Título
          </label>
          <input {...accesible("titulo")} type="text" className={campoClass} />
          <MensajeError id="error-titulo" mensajes={errores.titulo} />
        </div>
        <div>
          <label htmlFor="autor" className="text-sm font-medium">
            Nombre o seudónimo
          </label>
          <input {...accesible("autor")} type="text" className={campoClass} />
          <MensajeError id="error-autor" mensajes={errores.autor} />
        </div>
        <div>
          <label htmlFor="genero" className="text-sm font-medium">
            Género
          </label>
          <select {...accesible("genero")} defaultValue="" className={campoClass}>
            <option value="">Elige un género</option>
            {GENEROS.map((genero) => (
              <option key={genero} value={genero}>
                {genero}
              </option>
            ))}
          </select>
          <MensajeError id="error-genero" mensajes={errores.genero} />
        </div>
        <div>
          <label htmlFor="precioClp" className="text-sm font-medium">
            Precio en pesos (0 si es gratis)
          </label>
          <input
            {...accesible("precioClp")}
            type="text"
            inputMode="numeric"
            className={campoClass}
          />
          <MensajeError id="error-precioClp" mensajes={errores.precioClp} />
        </div>
      </div>

      <div className="mt-4">
        <label className="flex items-start gap-2 text-sm">
          <input {...accesible("declaracionAutoria")} type="checkbox" className="mt-1" />
          <span>Declaro que soy autor o autora de esta obra (Ley N° 17.336).</span>
        </label>
        <MensajeError id="error-declaracionAutoria" mensajes={errores.declaracionAutoria} />
      </div>

      <button
        type="submit"
        className="mt-6 rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground hover:opacity-90"
      >
        Enviar a revisión
      </button>
      <p role="status" className="mt-3 text-sm font-medium">
        {aviso}
      </p>
    </form>
  );
}
