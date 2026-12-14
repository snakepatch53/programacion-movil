import { PrimerComponente } from '@/features/session/ejemplos/primer-componente/primer-componente';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function PrimerComponenteScreen() {
    return (
        <ExampleScreen
            title="Tu primer componente"
            subtitle="Escribe un nombre y observa cómo cambia el saludo."
            idea="Un componente es una función que devuelve JSX. Las llaves {} evalúan JavaScript dentro del JSX; al cambiar el estado con useState, la pantalla se redibuja."
        >
            <PrimerComponente />
        </ExampleScreen>
    );
}
