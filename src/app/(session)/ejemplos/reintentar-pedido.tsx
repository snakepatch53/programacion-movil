import { ReintentarPedido } from '@/features/session/ejemplos/reintentar-pedido/reintentar-pedido';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function ReintentarPedidoScreen() {
    return (
        <ExampleScreen
            title="Reintentar sin duplicar"
            subtitle="Reintenta un pedido con un id único y comprueba que el servidor no lo registra dos veces."
            idea="La idempotencia evita duplicados: el cliente genera un id con Crypto.randomUUID() y lo reutiliza en cada reintento. Si el servidor ya lo registró, devuelve el pedido existente."
        >
            <ReintentarPedido />
        </ExampleScreen>
    );
}
