import { View } from 'react-native';

import { Icon } from '@/components/common/icon';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';

const errores = [
    {
        numero: '01',
        title: 'Olvidar importar',
        description: 'Si usas View, Text o useState, impórtalos antes de usarlos.',
        tip: 'Revisa los imports al inicio del archivo.',
    },
    {
        numero: '02',
        title: 'Confundir () y {}',
        description:
            'Los paréntesis agrupan el JSX que se devuelve; las llaves evalúan JavaScript dentro del JSX.',
        tip: 'Dentro del JSX, usa llaves para calcular valores.',
    },
    {
        numero: '03',
        title: 'No devolver JSX',
        description: 'La función del componente debe tener un return con JSX válido.',
        tip: 'Verifica que tu componente retorne algo.',
    },
];

export function ErroresComunes() {
    return (
        <View className="gap-4">
            {errores.map((error) => (
                <Card key={error.numero} className="gap-3">
                    <View className="flex-row items-center gap-3">
                        <View className="h-10 w-10 items-center justify-center rounded-xl bg-red-50 dark:bg-red-500/15">
                            <Text className="text-sm font-bold text-red-600 dark:text-red-400">
                                {error.numero}
                            </Text>
                        </View>
                        <Text className="flex-1 text-lg font-bold text-ink dark:text-ink-dark">
                            {error.title}
                        </Text>
                        <Icon
                            name="warning-outline"
                            size={22}
                            className="text-red-500 dark:text-red-400"
                        />
                    </View>

                    <Text className="text-sm text-ink dark:text-ink-dark">{error.description}</Text>

                    <View className="flex-row items-start gap-2 rounded-xl bg-surface p-3 dark:bg-white/5">
                        <Icon
                            name="bulb-outline"
                            size={16}
                            className="text-brand-green-dark dark:text-brand-green"
                        />
                        <Text className="flex-1 text-xs font-medium text-ink-muted dark:text-ink-muted-dark">
                            {error.tip}
                        </Text>
                    </View>
                </Card>
            ))}
        </View>
    );
}
