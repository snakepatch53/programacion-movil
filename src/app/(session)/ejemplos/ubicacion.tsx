import { Ubicacion } from '@/features/session/ejemplos/ubicacion/ubicacion';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function UbicacionScreen() {
    return (
        <ExampleScreen
            title="Ubicación actual"
            subtitle="Pide permiso y obtén tu posición con expo-location y Accuracy.Balanced."
            idea="La ubicación es un dato sensible: pide permiso, comprueba si fue concedido y elige la precisión mínima suficiente. Si el usuario lo niega, la app debe seguir funcionando."
        >
            <Ubicacion />
        </ExampleScreen>
    );
}
