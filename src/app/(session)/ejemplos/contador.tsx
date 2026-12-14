import { Contador } from '@/features/session/ejemplos/contador/contador';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function ContadorScreen() {
    return (
        <ExampleScreen
            title="Contador con useState"
            subtitle="Pulsa el botón y observa cómo React vuelve a dibujar la pantalla."
            idea="useState guarda un valor que cambia. Al actualizarlo con su función, React redibuja el componente con el nuevo valor."
        >
            <Contador />
        </ExampleScreen>
    );
}
