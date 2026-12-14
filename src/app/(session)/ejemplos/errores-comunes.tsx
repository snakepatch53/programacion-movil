import { ErroresComunes } from '@/features/session/ejemplos/errores-comunes/errores-comunes';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function ErroresComunesScreen() {
    return (
        <ExampleScreen
            title="Errores comunes"
            subtitle="Tres errores frecuentes cuando empiezas a programar componentes."
            idea="Componente = función que devuelve JSX; las llaves {} evalúan JavaScript dentro de ese JSX."
        >
            <ErroresComunes />
        </ExampleScreen>
    );
}
