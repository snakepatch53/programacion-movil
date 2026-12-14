export type ResultadoSuma = { ok: true; total: number } | { ok: false; error: string };

function parsearNumero(texto: string): number | null {
    const limpio = texto.trim().replace(',', '.');

    if (!limpio) {
        return null;
    }

    const numero = Number(limpio);
    return Number.isFinite(numero) ? numero : null;
}

export function sumarDosNumeros(primerTexto: string, segundoTexto: string): ResultadoSuma {
    const primerNumero = primerTexto.trim();
    const segundoNumero = segundoTexto.trim();

    if (!primerNumero && !segundoNumero) {
        return { ok: false, error: 'Escribe los dos números para sumar.' };
    }

    if (!primerNumero) {
        return { ok: false, error: 'Escribe el primer número.' };
    }

    if (!segundoNumero) {
        return { ok: false, error: 'Escribe el segundo número.' };
    }

    const primero = parsearNumero(primerNumero);
    const segundo = parsearNumero(segundoNumero);

    if (primero === null || segundo === null) {
        return { ok: false, error: 'Escribe solo números válidos.' };
    }

    const total = Math.round((primero + segundo) * 1e10) / 1e10;

    return { ok: true, total };
}
