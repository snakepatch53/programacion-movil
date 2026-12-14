import { fireEvent, render, screen } from '@testing-library/react-native';

import { SumaDosNumeros } from './suma-dos-numeros';

describe('<SumaDosNumeros />', () => {
    it('suma dos números y muestra el resultado', async () => {
        await render(<SumaDosNumeros />);

        await fireEvent.changeText(screen.getByLabelText('Primer número'), '4');
        await fireEvent.changeText(screen.getByLabelText('Segundo número'), '6');
        await fireEvent.press(screen.getByRole('button', { name: 'Sumar' }));

        expect(screen.getByText('El resultado es 10')).toBeTruthy();
    });

    it('muestra un error cuando falta un número', async () => {
        await render(<SumaDosNumeros />);

        await fireEvent.changeText(screen.getByLabelText('Primer número'), '4');
        await fireEvent.press(screen.getByRole('button', { name: 'Sumar' }));

        expect(screen.getByRole('alert')).toHaveTextContent('Escribe el segundo número.');
    });

    it('limpia los campos y el resultado', async () => {
        await render(<SumaDosNumeros />);

        await fireEvent.changeText(screen.getByLabelText('Primer número'), '4');
        await fireEvent.changeText(screen.getByLabelText('Segundo número'), '6');
        await fireEvent.press(screen.getByRole('button', { name: 'Sumar' }));
        await fireEvent.press(screen.getByRole('button', { name: 'Limpiar' }));

        expect(screen.queryByText('El resultado es 10')).toBeNull();
        expect(screen.getByLabelText('Primer número').props.value).toBe('');
        expect(screen.getByLabelText('Segundo número').props.value).toBe('');
    });
});
