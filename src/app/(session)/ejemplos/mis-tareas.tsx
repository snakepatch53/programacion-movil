import { MisTareas } from '@/features/session/ejemplos/mis-tareas/mis-tareas';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function MisTareasScreen() {
    return (
        <ExampleScreen
            title="Mis tareas"
            subtitle="Agrega, completa y elimina tareas guardadas en tu dispositivo."
            idea="Las tareas se guardan con SQLite y la lista se redibuja cuando cambia el estado. Cada tarea puede completarse o eliminarse con un toque."
        >
            <MisTareas />
        </ExampleScreen>
    );
}
