import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import * as Location from 'expo-location';

import { Ubicacion } from './ubicacion';

jest.mock('@/components/common/icon', () => ({
    Icon: () => null,
}));

jest.mock('expo-location', () => ({
    Accuracy: { Balanced: 3 },
    requestForegroundPermissionsAsync: jest.fn(),
    getCurrentPositionAsync: jest.fn(),
}));

const pedirPermiso = Location.requestForegroundPermissionsAsync as jest.Mock;
const obtenerPosicion = Location.getCurrentPositionAsync as jest.Mock;

describe('<Ubicacion />', () => {
    beforeEach(() => {
        pedirPermiso.mockReset();
        obtenerPosicion.mockReset();
    });

    it('muestra las coordenadas cuando el permiso es concedido', async () => {
        pedirPermiso.mockResolvedValue({ status: 'granted' });
        obtenerPosicion.mockResolvedValue({
            coords: { latitude: -2.45, longitude: -78.13, accuracy: 12.4 },
        });

        await render(<Ubicacion />);
        await fireEvent.press(screen.getByRole('button', { name: 'Obtener mi ubicación' }));

        await waitFor(() => {
            expect(screen.getByText('Ubicación obtenida')).toBeTruthy();
        });

        expect(screen.getByText('-2.450000')).toBeTruthy();
        expect(screen.getByText('-78.130000')).toBeTruthy();
        expect(screen.getByText('± 12 m')).toBeTruthy();
        expect(obtenerPosicion).toHaveBeenCalledWith({ accuracy: 3 });
    });

    it('no consulta la posición si el permiso es denegado', async () => {
        pedirPermiso.mockResolvedValue({ status: 'denied' });

        await render(<Ubicacion />);
        await fireEvent.press(screen.getByRole('button', { name: 'Obtener mi ubicación' }));

        await waitFor(() => {
            expect(screen.getByText('Permiso denegado')).toBeTruthy();
        });

        expect(screen.getByRole('alert')).toHaveTextContent(
            'Sin permiso no podemos obtener tu ubicación. Puedes concederlo desde los ajustes del navegador o del teléfono.',
        );
        expect(obtenerPosicion).not.toHaveBeenCalled();
    });

    it('muestra un mensaje si ocurre un error al obtener la posición', async () => {
        pedirPermiso.mockResolvedValue({ status: 'granted' });
        obtenerPosicion.mockRejectedValue(new Error('Location unavailable'));

        await render(<Ubicacion />);
        await fireEvent.press(screen.getByRole('button', { name: 'Obtener mi ubicación' }));

        await waitFor(() => {
            expect(screen.getByText('No se pudo obtener la ubicación')).toBeTruthy();
        });

        expect(screen.getByRole('alert')).toHaveTextContent(
            'No se pudo obtener la ubicación. Comprueba que los servicios de ubicación estén activos.',
        );
    });
});
