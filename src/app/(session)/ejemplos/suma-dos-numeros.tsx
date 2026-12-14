import { SumaDosNumeros } from '@/features/session/ejemplos/suma-dos-numeros/suma-dos-numeros';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function SumaDosNumerosScreen() {
    return (
        <ExampleScreen
            title="Suma de dos números"
            subtitle="Reto en clase: escribe dos números y muestra el resultado."
            idea="Un componente con estado puede leer datos, calcular un resultado y mostrarlo en pantalla. Este es el mismo patrón de la calculadora de edad."
        >
            <SumaDosNumeros />
        </ExampleScreen>
    );
}
