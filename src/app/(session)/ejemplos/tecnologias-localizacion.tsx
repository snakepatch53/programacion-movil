import { TecnologiasLocalizacion } from '@/features/session/ejemplos/tecnologias-localizacion/tecnologias-localizacion';
import { ExampleScreen } from '@/layout/session/example-screen';

export default function TecnologiasLocalizacionScreen() {
    return (
        <ExampleScreen
            title="Tecnologías de localización"
            subtitle="GPS, Wi-Fi, Bluetooth y NFC: alcance, precisión, uso y consumo."
            idea="No hay una tecnología de localización mejor para todo: depende de dónde estés, cuánta precisión necesites y cuánta batería puedas gastar."
        >
            <TecnologiasLocalizacion />
        </ExampleScreen>
    );
}
