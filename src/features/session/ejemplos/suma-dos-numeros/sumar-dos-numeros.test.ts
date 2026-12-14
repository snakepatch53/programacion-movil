import { sumarDosNumeros } from './sumar-dos-numeros';

describe('sumarDosNumeros', () => {
    it('suma dos números enteros', () => {
        expect(sumarDosNumeros('4', '6')).toEqual({ ok: true, total: 10 });
    });

    it('acepta números negativos y decimales con coma', () => {
        expect(sumarDosNumeros('-2', '1,5')).toEqual({ ok: true, total: -0.5 });
    });

    it('pide el primer número si falta', () => {
        expect(sumarDosNumeros('', '6')).toEqual({
            ok: false,
            error: 'Escribe el primer número.',
        });
    });

    it('pide el segundo número si falta', () => {
        expect(sumarDosNumeros('4', ' ')).toEqual({
            ok: false,
            error: 'Escribe el segundo número.',
        });
    });

    it('pide ambos números cuando los campos están vacíos', () => {
        expect(sumarDosNumeros('', '')).toEqual({
            ok: false,
            error: 'Escribe los dos números para sumar.',
        });
    });

    it('rechaza texto que no es un número', () => {
        expect(sumarDosNumeros('4', 'dos')).toEqual({
            ok: false,
            error: 'Escribe solo números válidos.',
        });
    });
});
