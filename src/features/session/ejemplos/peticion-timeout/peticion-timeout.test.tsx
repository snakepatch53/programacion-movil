import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { PeticionTimeout } from './peticion-timeout';

jest.mock('@/components/common/icon', () => ({
    Icon: () => null,
}));

describe('<PeticionTimeout />', () => {
    it('muestra la respuesta cuando el servidor contesta a tiempo', async () => {
        await render(<PeticionTimeout />);

        await fireEvent.press(screen.getByRole('button', { name: 'Probar respuesta rápida' }));

        await waitFor(() => {
            expect(screen.getByText('Respuesta recibida')).toBeTruthy();
        });
        expect(screen.getByText(/Pedido recibido antes de que se cumpliera/)).toBeTruthy();
    });

    it('muestra el error de timeout cuando el servidor tarda demasiado', async () => {
        await render(<PeticionTimeout />);

        await fireEvent.press(screen.getByRole('button', { name: 'Simular servidor lento' }));

        await waitFor(() => {
            expect(screen.getByText('Tiempo de espera agotado')).toBeTruthy();
        });
        expect(screen.getByRole('alert')).toHaveTextContent(
            'La solicitud superó el tiempo límite de 2 s. La petición se canceló con AbortController.',
        );
    });
});
