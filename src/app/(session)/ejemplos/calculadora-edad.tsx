import { CalculadoraEdad } from '@/features/session/ejemplos/calculadora-edad/calculadora-edad';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function CalculadoraEdadScreen() {
    return (
        <ExampleScreen
            title="Calculadora de edad"
            subtitle="Ingresa tu año de nacimiento para calcular tu edad en 2026."
            idea="El estado guarda el año que escribe el usuario y el resultado. Antes de calcular, comprueba que el campo tenga texto: Number('') devuelve 0."
        >
            <CalculadoraEdad />
        </ExampleScreen>
    );
}
