import { PeticionTimeout } from '@/features/session/ejemplos/peticion-timeout/peticion-timeout';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function PeticionTimeoutScreen() {
    return (
        <ExampleScreen
            title="Petición con timeout"
            subtitle="Simula un servidor lento y observa cómo AbortController corta la petición."
            idea="Un timeout evita esperar para siempre. Si el servidor no responde a tiempo, AbortController cancela la petición y la app puede mostrar un error claro."
        >
            <PeticionTimeout />
        </ExampleScreen>
    );
}
