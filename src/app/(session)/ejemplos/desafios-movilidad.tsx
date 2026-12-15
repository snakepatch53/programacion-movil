import { DesafiosMovilidad } from '@/features/session/ejemplos/desafios-movilidad/desafios-movilidad';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function DesafiosMovilidadScreen() {
    return (
        <ExampleScreen
            title="Desafíos de la movilidad"
            subtitle="Seis retos que aparecen cuando la app sale del laboratorio."
            idea="La movilidad no es solo «sin internet»: es una red que cambia y un dispositivo con recursos limitados. Cada desafío tiene una estrategia concreta."
        >
            <DesafiosMovilidad />
        </ExampleScreen>
    );
}
