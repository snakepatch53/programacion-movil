import { fireEvent, render, screen } from '@testing-library/react-native';

import { PrimerComponente } from './primer-componente';

describe('<PrimerComponente />', () => {
    it('muestra el saludo con el nombre inicial', async () => {
        await render(<PrimerComponente />);

        expect(screen.getByText('¡Hola, Ana!')).toBeTruthy();
    });

    it('actualiza el saludo al escribir otro nombre', async () => {
        await render(<PrimerComponente />);

        await fireEvent.changeText(screen.getByLabelText('Tu nombre'), 'Luis');

        expect(screen.getByText('¡Hola, Luis!')).toBeTruthy();
    });

    it('usa un saludo genérico si el nombre está vacío', async () => {
        await render(<PrimerComponente />);

        await fireEvent.changeText(screen.getByLabelText('Tu nombre'), '   ');

        expect(screen.getByText('¡Hola, estudiante!')).toBeTruthy();
    });
});
