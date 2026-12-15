import { enviarConReintentos, ServidorSimulado } from './reintentar';

describe('enviarConReintentos', () => {
    it('reintenta con espera creciente y devuelve el éxito del tercer intento', async () => {
        const esperas: number[] = [];
        let llamadas = 0;

        const resultado = await enviarConReintentos({
            enviar: async () => {
                llamadas += 1;
                if (llamadas < 3) {
                    throw new Error('Sin conexión');
                }
                return 'ok';
            },
            esperar: async (ms) => {
                esperas.push(ms);
            },
        });

        expect(resultado.ok).toBe(true);
        if (resultado.ok) {
            expect(resultado.dato).toBe('ok');
        }
        expect(resultado.intentos).toHaveLength(3);
        expect(resultado.intentos.map((intento) => intento.ok)).toEqual([false, false, true]);
        expect(esperas).toEqual([800, 1600]);
    });

    it('devuelve error después de agotar los intentos', async () => {
        const resultado = await enviarConReintentos({
            enviar: async () => {
                throw new Error('Red caída');
            },
            esperar: async () => {},
        });

        expect(resultado.ok).toBe(false);
        expect(resultado.intentos).toHaveLength(3);
        if (!resultado.ok) {
            expect(resultado.error).toBe('Red caída');
        }
    });
});

describe('ServidorSimulado', () => {
    it('registra un pedido una sola vez aunque llegue el mismo id dos veces', async () => {
        const servidor = new ServidorSimulado(0);

        const primero = await servidor.recibir('pedido-1', 12.5);
        const segundo = await servidor.recibir('pedido-1', 12.5);

        expect(servidor.registrados).toBe(1);
        expect(segundo).toEqual(primero);
    });

    it('registra dos pedidos distintos', async () => {
        const servidor = new ServidorSimulado(0);

        await servidor.recibir('pedido-1', 12.5);
        await servidor.recibir('pedido-2', 8);

        expect(servidor.registrados).toBe(2);
    });

    it('falla las dos primeras veces y luego acepta el pedido', async () => {
        const servidor = new ServidorSimulado(2);

        await expect(servidor.recibir('pedido-1', 12.5)).rejects.toThrow('La red se cortó');
        await expect(servidor.recibir('pedido-1', 12.5)).rejects.toThrow('La red se cortó');
        await expect(servidor.recibir('pedido-1', 12.5)).resolves.toMatchObject({
            id: 'pedido-1',
        });
        expect(servidor.registrados).toBe(1);
    });
});
