import type { IoniconsIconName } from '@react-native-vector-icons/ionicons';
import { View } from 'react-native';

import { Icon } from '@/components/common/icon';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';

type TipoDeApp = {
    title: string;
    icon: IoniconsIconName;
    description: string;
    details: string[];
};

const tiposDeApp: TipoDeApp[] = [
    {
        title: 'Nativo',
        icon: 'phone-portrait-outline',
        description: 'Kotlin para Android y Swift para iOS.',
        details: ['Acceso total al hardware', 'Máximo rendimiento', 'Dos apps que mantener'],
    },
    {
        title: 'Híbrido',
        icon: 'layers-outline',
        description: 'Un solo código para Android e iOS.',
        details: ['React Native y Flutter', 'Usa componentes nativos', 'Casi todo el hardware'],
    },
    {
        title: 'Web / PWA',
        icon: 'globe-outline',
        description: 'Se abre en el navegador y se puede instalar.',
        details: ['Publicación rápida', 'Se actualiza al instante', 'Acceso limitado al hardware'],
    },
];

const comparacion = [
    { criterio: 'Rendimiento', nativo: 'Alto', hibrido: 'Alto', web: 'Medio' },
    { criterio: 'Hardware', nativo: 'Todo', hibrido: 'Casi todo', web: 'Limitado' },
    { criterio: 'Costo', nativo: 'Doble', hibrido: 'Uno', web: 'Bajo' },
    { criterio: 'Distribución', nativo: 'Tiendas', hibrido: 'Tiendas', web: 'URL' },
];

export function TiposDeApp() {
    return (
        <View className="gap-4">
            {tiposDeApp.map((tipo) => (
                <Card key={tipo.title} className="gap-3">
                    <View className="flex-row items-center gap-3">
                        <View className="h-11 w-11 items-center justify-center rounded-xl bg-brand-navy-soft dark:bg-white/10">
                            <Icon
                                name={tipo.icon}
                                size={22}
                                className="text-brand-navy dark:text-white"
                            />
                        </View>
                        <View className="flex-1 gap-1">
                            <Text className="text-lg font-bold text-ink dark:text-ink-dark">
                                {tipo.title}
                            </Text>
                            <Text className="text-sm text-ink-muted dark:text-ink-muted-dark">
                                {tipo.description}
                            </Text>
                        </View>
                    </View>

                    <View className="gap-1.5">
                        {tipo.details.map((detalle) => (
                            <View key={detalle} className="flex-row items-center gap-2">
                                <Icon
                                    name="checkmark-circle-outline"
                                    size={16}
                                    className="text-brand-green-dark dark:text-brand-green"
                                />
                                <Text className="flex-1 text-sm text-ink dark:text-ink-dark">
                                    {detalle}
                                </Text>
                            </View>
                        ))}
                    </View>
                </Card>
            ))}

            <Card className="gap-3 p-0">
                <Text className="px-4 pt-4 text-base font-bold text-ink dark:text-ink-dark">
                    ¿Cuál elegir?
                </Text>

                <View className="px-2 pb-2">
                    <View className="flex-row rounded-xl bg-surface px-2 py-2 dark:bg-white/5">
                        <Text className="flex-[1.2] text-xs font-semibold text-ink-muted dark:text-ink-muted-dark">
                            Criterio
                        </Text>
                        <Text className="flex-1 text-center text-xs font-semibold text-brand-navy dark:text-white">
                            Nativo
                        </Text>
                        <Text className="flex-1 text-center text-xs font-semibold text-brand-navy dark:text-white">
                            Híbrido
                        </Text>
                        <Text className="flex-1 text-center text-xs font-semibold text-brand-navy dark:text-white">
                            Web/PWA
                        </Text>
                    </View>

                    {comparacion.map((fila) => (
                        <View
                            key={fila.criterio}
                            className="flex-row items-center border-b border-black/5 px-2 py-2.5 last:border-b-0 dark:border-white/10"
                        >
                            <Text className="flex-[1.2] text-xs font-medium text-ink dark:text-ink-dark">
                                {fila.criterio}
                            </Text>
                            <Text className="flex-1 text-center text-xs text-ink-muted dark:text-ink-muted-dark">
                                {fila.nativo}
                            </Text>
                            <Text className="flex-1 text-center text-xs text-ink-muted dark:text-ink-muted-dark">
                                {fila.hibrido}
                            </Text>
                            <Text className="flex-1 text-center text-xs text-ink-muted dark:text-ink-muted-dark">
                                {fila.web}
                            </Text>
                        </View>
                    ))}
                </View>
            </Card>

            <Card className="flex-row items-center gap-3 bg-brand-navy-soft dark:bg-white/5">
                <Icon name="school-outline" size={22} className="text-brand-navy dark:text-white" />
                <Text className="flex-1 text-sm text-ink dark:text-ink-dark">
                    En este curso usamos el camino híbrido: React Native + Expo.
                </Text>
            </Card>
        </View>
    );
}
