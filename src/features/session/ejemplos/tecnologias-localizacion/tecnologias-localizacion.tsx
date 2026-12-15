import type { IoniconsIconName } from '@react-native-vector-icons/ionicons';
import { View } from 'react-native';

import { Icon } from '@/components/common/icon';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';

type Tecnologia = {
    title: string;
    icon: IoniconsIconName;
    range: string;
    precision: string;
    use: string;
    consumption: string;
};

const tecnologias: Tecnologia[] = [
    {
        title: 'GPS',
        icon: 'navigate-outline',
        range: 'Global',
        precision: 'Metros (exterior)',
        use: 'Navegación y mapas',
        consumption: 'Alto',
    },
    {
        title: 'Wi-Fi',
        icon: 'wifi-outline',
        range: 'Decenas de metros',
        precision: 'Media (interior)',
        use: 'Centros comerciales y aeropuertos',
        consumption: 'Medio',
    },
    {
        title: 'Bluetooth / BLE',
        icon: 'bluetooth-outline',
        range: 'Metros',
        precision: 'Alta (proximidad)',
        use: 'Beacons y wearables',
        consumption: 'Bajo',
    },
    {
        title: 'NFC',
        icon: 'card-outline',
        range: 'Centímetros',
        precision: 'Muy alta',
        use: 'Pagos y etiquetas',
        consumption: 'Muy bajo',
    },
];

const decisiones = [
    { pregunta: '¿Estás al aire libre?', respuesta: 'GPS' },
    { pregunta: '¿Estás dentro de un edificio?', respuesta: 'Wi-Fi o BLE' },
    { pregunta: '¿Necesitas cercanía?', respuesta: 'BLE' },
    { pregunta: '¿Vas a pagar?', respuesta: 'NFC' },
];

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
    return (
        <View className="flex-1 gap-0.5">
            <Text className="text-[11px] font-semibold text-ink-muted uppercase dark:text-ink-muted-dark">
                {etiqueta}
            </Text>
            <Text className="text-sm text-ink dark:text-ink-dark">{valor}</Text>
        </View>
    );
}

export function TecnologiasLocalizacion() {
    return (
        <View className="gap-4">
            {tecnologias.map((tecnologia) => (
                <Card key={tecnologia.title} className="gap-3">
                    <View className="flex-row items-center gap-3">
                        <View className="h-11 w-11 items-center justify-center rounded-xl bg-brand-navy-soft dark:bg-white/10">
                            <Icon
                                name={tecnologia.icon}
                                size={22}
                                className="text-brand-navy dark:text-white"
                            />
                        </View>
                        <Text className="flex-1 text-lg font-bold text-ink dark:text-ink-dark">
                            {tecnologia.title}
                        </Text>
                    </View>

                    <View className="gap-3 rounded-xl bg-surface p-3 dark:bg-white/5">
                        <View className="flex-row gap-3">
                            <Dato etiqueta="Alcance" valor={tecnologia.range} />
                            <Dato etiqueta="Precisión" valor={tecnologia.precision} />
                        </View>
                        <View className="flex-row gap-3">
                            <Dato etiqueta="Uso típico" valor={tecnologia.use} />
                            <Dato etiqueta="Consumo" valor={tecnologia.consumption} />
                        </View>
                    </View>
                </Card>
            ))}

            <Card className="gap-3">
                <Text className="text-base font-bold text-ink dark:text-ink-dark">
                    ¿Cuál elegir?
                </Text>
                {decisiones.map((decision) => (
                    <View
                        key={decision.pregunta}
                        className="flex-row items-center justify-between gap-3 border-b border-black/5 pb-2 last:border-b-0 last:pb-0 dark:border-white/10"
                    >
                        <Text className="flex-1 text-sm text-ink-muted dark:text-ink-muted-dark">
                            {decision.pregunta}
                        </Text>
                        <Text className="text-sm font-bold text-brand-navy dark:text-white">
                            {decision.respuesta}
                        </Text>
                    </View>
                ))}
            </Card>

            <Card className="flex-row items-start gap-3 bg-brand-navy-soft dark:bg-white/5">
                <Icon name="map-outline" size={22} className="text-brand-navy dark:text-white" />
                <Text className="flex-1 text-sm text-ink dark:text-ink-dark">
                    Apps de navegación, delivery, flotas, deportes y turismo eligen la tecnología
                    según lo que necesitan saber.
                </Text>
            </Card>
        </View>
    );
}
