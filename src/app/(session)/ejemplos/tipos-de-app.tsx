import { TiposDeApp } from '@/features/session/ejemplos/tipos-de-app/tipos-de-app';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function TiposDeAppScreen() {
    return (
        <ExampleScreen
            title="Tipos de app móvil"
            subtitle="Nativo, híbrido y Web/PWA: tres caminos para construir apps."
            idea="Nativo, híbrido y web son tres caminos con distinto costo, alcance al hardware y forma de distribución."
        >
            <TiposDeApp />
        </ExampleScreen>
    );
}
