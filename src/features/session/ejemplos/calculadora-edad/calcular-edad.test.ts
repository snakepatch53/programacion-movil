import { calcularEdad } from './calcular-edad';

describe('calcularEdad', () => {
    it('resta el año ingresado a 2026', () => {
        expect(calcularEdad('2010')).toEqual({ ok: true, edad: 16 });
    });

    it('acepta el año actual y devuelve 0 años', () => {
        expect(calcularEdad('2026')).toEqual({ ok: true, edad: 0 });
    });

    it('rechaza el campo vacío sin calcular 2026 años', () => {
        expect(calcularEdad('')).toEqual({
            ok: false,
            error: 'Escribe tu año de nacimiento.',
        });
        expect(calcularEdad('   ')).toEqual({
            ok: false,
            error: 'Escribe tu año de nacimiento.',
        });
    });

    it('rechaza años con formato inválido', () => {
        expect(calcularEdad('2010.5')).toEqual({
            ok: false,
            error: 'Escribe un año de 4 dígitos, por ejemplo 2010.',
        });
        expect(calcularEdad('abc')).toEqual({
            ok: false,
            error: 'Escribe un año de 4 dígitos, por ejemplo 2010.',
        });
    });

    it('rechaza años futuros', () => {
        expect(calcularEdad('2030')).toEqual({
            ok: false,
            error: 'El año no puede ser mayor que 2026.',
        });
    });
});
