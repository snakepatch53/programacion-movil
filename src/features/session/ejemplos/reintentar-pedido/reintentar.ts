export const MAX_INTENTOS = 3;
export const ESPERA_BASE_MS = 800;

export type ResultadoIntento = {
    intento: number;
    ok: boolean;
    mensaje: string;
};

export type ResultadoEnvio<T> =
    | { ok: true; dato: T; intentos: ResultadoIntento[] }
    | { ok: false; error: string; intentos: ResultadoIntento[] };

export function pausa(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

type OpcionesEnvio<T> = {
    enviar: () => Promise<T>;
    esperar?: (ms: number) => Promise<void>;
    maxIntentos?: number;
    onIntento?: (resultado: ResultadoIntento) => void;
};

/**
 * Reintenta una operación con espera creciente.
 *
 * No genera ids ni deduplica: esa responsabilidad es del cliente que envía y
 * del servidor. Aquí solo controlamos cuántas veces se intenta y cuánto se
 * espera entre intentos.
 */
export async function enviarConReintentos<T>({
    enviar,
    esperar = pausa,
    maxIntentos = MAX_INTENTOS,
    onIntento,
}: OpcionesEnvio<T>): Promise<ResultadoEnvio<T>> {
    const intentos: ResultadoIntento[] = [];

    for (let numero = 1; numero <= maxIntentos; numero++) {
        try {
            const dato = await enviar();
            const resultado: ResultadoIntento = {
                intento: numero,
                ok: true,
                mensaje: 'Pedido registrado',
            };
            intentos.push(resultado);
            onIntento?.(resultado);
            return { ok: true, dato, intentos };
        } catch (error) {
            const mensaje = error instanceof Error ? error.message : 'Error de red';
            const resultado: ResultadoIntento = {
                intento: numero,
                ok: false,
                mensaje,
            };
            intentos.push(resultado);
            onIntento?.(resultado);

            if (numero === maxIntentos) {
                return { ok: false, error: mensaje, intentos };
            }

            await esperar(ESPERA_BASE_MS * numero);
        }
    }

    return { ok: false, error: 'No hubo intentos disponibles.', intentos };
}

export type Pedido = {
    id: string;
    total: number;
    creadoEn: number;
};

/**
 * Servidor de juguete que falla las primeras veces y deduplica por id.
 *
 * El Map simula la tabla de pedidos: si el id ya existe, devuelve el pedido
 * guardado en lugar de crear otro.
 */
export class ServidorSimulado {
    private readonly pedidos = new Map<string, Pedido>();
    private fallosRestantes: number;

    constructor(fallosRestantes = 2) {
        this.fallosRestantes = fallosRestantes;
    }

    get registrados() {
        return this.pedidos.size;
    }

    reiniciar(fallosRestantes = 2) {
        this.pedidos.clear();
        this.fallosRestantes = fallosRestantes;
    }

    async recibir(id: string, total: number): Promise<Pedido> {
        if (this.fallosRestantes > 0) {
            this.fallosRestantes -= 1;
            throw new Error('La red se cortó antes de confirmar.');
        }

        const existente = this.pedidos.get(id);
        if (existente) {
            return existente;
        }

        const pedido: Pedido = { id, total, creadoEn: Date.now() };
        this.pedidos.set(id, pedido);
        return pedido;
    }
}
