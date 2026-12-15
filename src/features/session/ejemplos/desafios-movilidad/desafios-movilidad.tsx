import type { IoniconsIconName } from '@react-native-vector-icons/ionicons';
import { View } from 'react-native';

import { Icon } from '@/components/common/icon';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';

type Desafio = {
    title: string;
    icon: IoniconsIconName;
    description: string;
    strategy: string;
};

const desafios: Desafio[] = [
    {
        title: 'Ancho de banda limitado',
        icon: 'speedometer-outline',
        description: 'Pocos datos por segundo para descargar o subir.',
        strategy: 'Comprimir, paginar y cachear.',
    },
    {
        title: 'Conectividad intermitente',
        icon: 'cloud-offline-outline',
        description: 'La red aparece y desaparece en un bus o un ascensor.',
        strategy: 'Cola offline y reintentos con espera.',
    },
    {
        title: 'Latencia',
        icon: 'time-outline',
        description: 'La respuesta del servidor tarda en llegar.',
        strategy: 'Estado de carga, timeout y caché.',
    },
    {
        title: 'Seguridad',
        icon: 'lock-closed-outline',
        description: 'Los datos viajan por redes públicas o desconocidas.',
        strategy: 'HTTPS y tokens guardados de forma segura.',
    },
    {
        title: 'Privacidad',
        icon: 'shield-checkmark-outline',
        description: 'La ubicación y los permisos son datos sensibles.',
        strategy: 'Pedir solo lo necesario y explicar para qué.',
    },
    {
        title: 'Compatibilidad',
        icon: 'phone-portrait-outline',
        description: 'Distintos equipos, versiones del sistema y pantallas.',
        strategy: 'Probar en dispositivos reales.',
    },
];

export function DesafiosMovilidad() {
    return (
        <View className="gap-4">
            {desafios.map((desafio) => (
                <Card key={desafio.title} className="gap-3">
                    <View className="flex-row items-center gap-3">
                        <View className="h-11 w-11 items-center justify-center rounded-xl bg-brand-navy-soft dark:bg-white/10">
                            <Icon
                                name={desafio.icon}
                                size={22}
                                className="text-brand-navy dark:text-white"
                            />
                        </View>
                        <Text className="flex-1 text-base font-bold text-ink dark:text-ink-dark">
                            {desafio.title}
                        </Text>
                    </View>

                    <Text className="text-sm text-ink-muted dark:text-ink-muted-dark">
                        {desafio.description}
                    </Text>

                    <View className="flex-row items-start gap-2 rounded-xl bg-brand-green-soft p-3 dark:bg-brand-green/15">
                        <Icon
                            name="bulb-outline"
                            size={16}
                            className="text-brand-green-dark dark:text-brand-green"
                        />
                        <View className="flex-1">
                            <Text className="text-[11px] font-semibold text-brand-green-dark uppercase dark:text-brand-green">
                                Estrategia
                            </Text>
                            <Text className="text-sm text-ink dark:text-ink-dark">
                                {desafio.strategy}
                            </Text>
                        </View>
                    </View>
                </Card>
            ))}

            <Card className="flex-row items-center gap-3 bg-brand-navy-soft dark:bg-white/5">
                <Icon name="school-outline" size={22} className="text-brand-navy dark:text-white" />
                <Text className="flex-1 text-sm text-ink dark:text-ink-dark">
                    La red cambia y el dispositivo tiene límites: el primer paso es identificar el
                    desafío.
                </Text>
            </Card>
        </View>
    );
}
