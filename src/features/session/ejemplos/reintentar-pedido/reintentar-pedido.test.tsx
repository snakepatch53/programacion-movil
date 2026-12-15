import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { ReintentarPedido } from './reintentar-pedido';

jest.mock('@/components/common/icon', () => ({
    Icon: () => null,
}));

jest.mock('expo-crypto', () => ({
    randomUUID: jest.fn(() => 'id-unico-123'),
}));

describe('<ReintentarPedido />', () => {
    it('registra un solo pedido tras reintentar y reenviar con el mismo id', async () => {
        await render(<ReintentarPedido />);

        await fireEvent.press(screen.getByRole('button', { name: 'Enviar pedido' }));

        await waitFor(
            () => {
                expect(
                    screen.getByText('Pedido confirmado después de los reintentos.'),
                ).toBeTruthy();
            },
            { timeout: 5000 },
        );

        expect(screen.getAllByText('Pedido registrado')).toHaveLength(2);
        expect(screen.getByLabelText('Pedidos registrados en el servidor: 1')).toBeTruthy();
        expect(screen.getByText('id-unico-123')).toBeTruthy();
        expect(screen.getAllByText('Falló')).toHaveLength(2);

        await fireEvent.press(screen.getByRole('button', { name: 'Reenviar mismo id' }));

        await waitFor(() => {
            expect(
                screen.getByText('El servidor devolvió el pedido existente: no creó otro.'),
            ).toBeTruthy();
        });
        expect(screen.getByLabelText('Pedidos registrados en el servidor: 1')).toBeTruthy();
    }, 10000);
});
