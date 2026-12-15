export const TIMEOUT_DEMO_MS = 2000;
export const DEMORA_RAPIDA_MS = 800;
export const DEMORA_LENTA_MS = 3000;

export class TimeoutError extends Error {
    constructor(timeoutMs: number) {
        super(`La solicitud superó el tiempo límite de ${timeoutMs / 1000} s.`);
        this.name = 'TimeoutError';
    }
}

function crearErrorCancelacion() {
    const error = new Error('Petición cancelada');
    error.name = 'AbortError';
    return error;
}

/**
 * Ejecuta una tarea con un tiempo máximo de espera.
 *
 * Si el temporizador vence, se aborta la señal y la promesa rechaza con
 * TimeoutError; el bloque finally limpia el temporizador en cualquier caso.
 */
export async function pedirConTimeout<T>(
    tarea: (signal: AbortSignal) => Promise<T>,
    timeoutMs: number,
): Promise<T> {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const timeout = new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
            controller.abort();
            reject(new TimeoutError(timeoutMs));
        }, timeoutMs);
    });

    try {
        return await Promise.race([tarea(controller.signal), timeout]);
    } catch (error) {
        if (controller.signal.aborted) {
            throw new TimeoutError(timeoutMs);
        }

        throw error;
    } finally {
        if (timer) {
            clearTimeout(timer);
        }
    }
}

/**
 * Simula un servidor que responde después de `demoraMs`.
 *
 * Escucha la señal de cancelación para rechazar la promesa si el timeout
 * corta la petición antes de que llegue la respuesta.
 */
export function simularServidor(demoraMs: number, signal: AbortSignal): Promise<string> {
    return new Promise((resolve, reject) => {
        if (signal.aborted) {
            reject(crearErrorCancelacion());
            return;
        }

        const alCancelar = () => {
            clearTimeout(timer);
            reject(crearErrorCancelacion());
        };

        const timer = setTimeout(() => {
            signal.removeEventListener('abort', alCancelar);
            resolve('Pedido recibido');
        }, demoraMs);

        signal.addEventListener('abort', alCancelar, { once: true });
    });
}
