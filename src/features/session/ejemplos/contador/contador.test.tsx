import { fireEvent, render, screen } from '@testing-library/react-native';

import { Contador } from './contador';

describe('<Contador />', () => {
    it('empieza en cero y suma de uno en uno', async () => {
        await render(<Contador />);

        expect(screen.getByLabelText('Valor del contador: 0')).toBeTruthy();

        await fireEvent.press(screen.getByRole('button', { name: 'Sumar 1' }));
        await fireEvent.press(screen.getByRole('button', { name: 'Sumar 1' }));

        expect(screen.getByLabelText('Valor del contador: 2')).toBeTruthy();
        expect(screen.getByText('2 pulsaciones')).toBeTruthy();
    });

    it('reinicia el contador a cero', async () => {
        await render(<Contador />);

        await fireEvent.press(screen.getByRole('button', { name: 'Sumar 1' }));
        await fireEvent.press(screen.getByRole('button', { name: 'Reiniciar' }));

        expect(screen.getByLabelText('Valor del contador: 0')).toBeTruthy();
    });
});
