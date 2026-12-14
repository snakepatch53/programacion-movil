import { fireEvent, render, screen } from '@testing-library/react-native';

import { CalculadoraEdad } from './calculadora-edad';

describe('<CalculadoraEdad />', () => {
    it('calcula la edad a partir del año ingresado', async () => {
        await render(<CalculadoraEdad />);

        await fireEvent.changeText(screen.getByLabelText('Año de nacimiento'), '2010');
        await fireEvent.press(screen.getByRole('button', { name: 'Calcular edad' }));

        expect(screen.getByText('Tienes 16 años')).toBeTruthy();
    });

    it('muestra un error si el campo está vacío', async () => {
        await render(<CalculadoraEdad />);

        await fireEvent.press(screen.getByRole('button', { name: 'Calcular edad' }));

        expect(screen.getByRole('alert')).toHaveTextContent('Escribe tu año de nacimiento.');
        expect(screen.queryByText(/Tienes \d+ años/)).toBeNull();
    });
});
