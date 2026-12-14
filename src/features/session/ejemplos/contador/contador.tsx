import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/ui/common/button';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';

export function Contador() {
    const [cuenta, setCuenta] = useState(0);

    return (
        <View className="gap-4">
            <Card className="items-center gap-2 py-8">
                <Text className="text-sm font-semibold text-ink-muted uppercase dark:text-ink-muted-dark">
                    Cuenta actual
                </Text>
                <Text
                    accessibilityLabel={`Valor del contador: ${cuenta}`}
                    className="text-6xl font-bold text-brand-navy dark:text-white"
                >
                    {cuenta}
                </Text>
                <Text className="text-sm text-ink-muted dark:text-ink-muted-dark">
                    {cuenta === 1 ? '1 pulsación' : `${cuenta} pulsaciones`}
                </Text>
            </Card>

            <View className="flex-row gap-3">
                <Button className="flex-1" onPress={() => setCuenta((valor) => valor + 1)}>
                    Sumar 1
                </Button>
                <Button
                    className="flex-1"
                    variant="secondary"
                    onPress={() => setCuenta(0)}
                    disabled={cuenta === 0}
                >
                    Reiniciar
                </Button>
            </View>
        </View>
    );
}
