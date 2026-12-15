import { SeguridadMovil } from '@/features/session/ejemplos/seguridad-movil/seguridad-movil';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function SeguridadMovilScreen() {
    return (
        <ExampleScreen
            title="Seguridad móvil"
            subtitle="Interferencia, pérdida de datos, HTTPS, permisos e idempotencia."
            idea="La seguridad de una app móvil combina transporte cifrado (HTTPS), almacenamiento seguro de credenciales, permisos mínimos e idempotencia para no duplicar pedidos."
        >
            <SeguridadMovil />
        </ExampleScreen>
    );
}
