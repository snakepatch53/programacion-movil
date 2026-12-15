import { pedirConTimeout, simularServidor, TimeoutError } from './peticion-con-timeout';

describe('pedirConTimeout', () => {
    it('devuelve la respuesta si llega antes del timeout', async () => {
        const resultado = await pedirConTimeout((signal) => simularServidor(10, signal), 200);

        expect(resultado).toBe('Pedido recibido');
    });

    it('rechaza con TimeoutError y aborta la señal si la tarea tarda demasiado', async () => {
        let abortada = false;

        await expect(
            pedirConTimeout((signal) => {
                signal.addEventListener('abort', () => {
                    abortada = true;
                });
                return new Promise<string>(() => {});
            }, 20),
        ).rejects.toBeInstanceOf(TimeoutError);

        expect(abortada).toBe(true);
    });

    it('propaga el error original si la tarea falla antes del timeout', async () => {
        await expect(
            pedirConTimeout(() => Promise.reject(new Error('Sin red')), 200),
        ).rejects.toThrow('Sin red');
    });
});

describe('simularServidor', () => {
    it('rechaza con AbortError cuando la señal ya está cancelada', async () => {
        const controller = new AbortController();
        controller.abort();

        await expect(simularServidor(100, controller.signal)).rejects.toMatchObject({
            name: 'AbortError',
        });
    });
});
