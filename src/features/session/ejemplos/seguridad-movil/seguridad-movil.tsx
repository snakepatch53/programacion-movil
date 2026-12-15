import type { IoniconsIconName } from '@react-native-vector-icons/ionicons';
import { View } from 'react-native';

import { Icon } from '@/components/common/icon';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';

type Bloque = {
    title: string;
    icon: IoniconsIconName;
    description: string;
};

const bloquePeligro: Bloque[] = [
    {
        title: 'Interferencia',
        icon: 'cloud-offline-outline',
        description:
            'La señal se debilita por paredes, distancia, otras redes o clima. Se nota lento, con cortes o paquetes perdidos.',
    },
    {
        title: 'Pérdida de datos',
        icon: 'refresh-outline',
        description:
            'La información no llega completa o se duplica. El servidor recibe el pedido, pero la respuesta se pierde.',
    },
];

const estrategias = [
    'Id único por pedido para que el servidor ignore duplicados.',
    'Reintentos con espera creciente para no saturar la red.',
    'Cola offline para enviar cuando vuelva la conexión.',
    'Confirmaciones: enviado, pendiente o error.',
    'Validar los datos antes de enviarlos.',
];

const medidas = [
    { riesgo: 'HTTP sin cifrar', medida: 'Usar HTTPS siempre' },
    { riesgo: 'Token expuesto', medida: 'Guardar en almacenamiento seguro' },
    { riesgo: 'Permisos excesivos', medida: 'Pedir solo lo necesario' },
    { riesgo: 'Wi-Fi falso', medida: 'HTTPS y validar certificados' },
    { riesgo: 'Datos sin validar', medida: 'Validar en cliente y servidor' },
];

const buenasPracticas = [
    'Usar HTTPS siempre; nunca HTTP en producción.',
    'Guardar tokens en expo-secure-store, no en texto plano.',
    'No registrar contraseñas ni tokens en la consola.',
    'Pedir permisos con contexto y respetar un «no».',
];

export function SeguridadMovil() {
    return (
        <View className="gap-4">
            {bloquePeligro.map((bloque) => (
                <Card key={bloque.title} className="gap-2">
                    <View className="flex-row items-center gap-3">
                        <View className="h-10 w-10 items-center justify-center rounded-xl bg-red-50 dark:bg-red-500/15">
                            <Icon
                                name={bloque.icon}
                                size={20}
                                className="text-red-600 dark:text-red-400"
                            />
                        </View>
                        <Text className="flex-1 text-base font-bold text-ink dark:text-ink-dark">
                            {bloque.title}
                        </Text>
                    </View>
                    <Text className="text-sm text-ink-muted dark:text-ink-muted-dark">
                        {bloque.description}
                    </Text>
                </Card>
            ))}

            <Card className="gap-3">
                <Text className="text-base font-bold text-ink dark:text-ink-dark">
                    Estrategias ante la pérdida
                </Text>
                {estrategias.map((estrategia) => (
                    <View key={estrategia} className="flex-row items-start gap-2">
                        <Icon
                            name="checkmark-circle-outline"
                            size={16}
                            className="text-brand-green-dark dark:text-brand-green"
                        />
                        <Text className="flex-1 text-sm text-ink dark:text-ink-dark">
                            {estrategia}
                        </Text>
                    </View>
                ))}
            </Card>

            <Card className="gap-3">
                <Text className="text-base font-bold text-ink dark:text-ink-dark">
                    Riesgos y medidas
                </Text>
                {medidas.map((fila) => (
                    <View
                        key={fila.riesgo}
                        className="gap-1 border-b border-black/5 pb-2 last:border-b-0 last:pb-0 dark:border-white/10"
                    >
                        <Text className="text-sm font-semibold text-ink dark:text-ink-dark">
                            {fila.riesgo}
                        </Text>
                        <Text className="text-xs text-ink-muted dark:text-ink-muted-dark">
                            {fila.medida}
                        </Text>
                    </View>
                ))}
            </Card>

            <Card className="gap-3">
                <View className="flex-row items-center gap-2">
                    <Icon
                        name="shield-checkmark-outline"
                        size={20}
                        className="text-brand-navy dark:text-white"
                    />
                    <Text className="text-base font-bold text-ink dark:text-ink-dark">
                        Buenas prácticas
                    </Text>
                </View>
                {buenasPracticas.map((practica) => (
                    <View key={practica} className="flex-row items-start gap-2">
                        <Icon
                            name="checkmark-circle-outline"
                            size={16}
                            className="text-brand-green-dark dark:text-brand-green"
                        />
                        <Text className="flex-1 text-sm text-ink dark:text-ink-dark">
                            {practica}
                        </Text>
                    </View>
                ))}
            </Card>
        </View>
    );
}
