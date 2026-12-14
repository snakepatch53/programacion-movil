export const ANIO_REFERENCIA = 2026;

export type ResultadoEdad = { ok: true; edad: number } | { ok: false; error: string };

export function calcularEdad(anioTexto: string, anioActual = ANIO_REFERENCIA): ResultadoEdad {
    const texto = anioTexto.trim();

    if (!texto) {
        return { ok: false, error: 'Escribe tu año de nacimiento.' };
    }

    if (!/^\d{4}$/.test(texto)) {
        return { ok: false, error: 'Escribe un año de 4 dígitos, por ejemplo 2010.' };
    }

    const anio = Number(texto);

    if (anio > anioActual) {
        return { ok: false, error: `El año no puede ser mayor que ${anioActual}.` };
    }

    if (anio < 1900) {
        return { ok: false, error: 'Escribe un año de nacimiento válido.' };
    }

    return { ok: true, edad: anioActual - anio };
}
