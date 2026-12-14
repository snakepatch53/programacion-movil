import { useState } from 'react';
import { View } from 'react-native';

import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';
import { TextField } from '@/ui/common/text-field';

export function PrimerComponente() {
    const [nombre, setNombre] = useState('Ana');
    const nombreMostrado = nombre.trim() || 'estudiante';

    return (
        <View className="gap-4">
            <TextField
                label="Tu nombre"
                value={nombre}
                onChangeText={setNombre}
                placeholder="Escribe tu nombre"
                autoCapitalize="words"
                returnKeyType="done"
            />

            <Card className="gap-2">
                <Text className="text-xs font-semibold text-ink-muted uppercase dark:text-ink-muted-dark">
                    Sin llaves: se muestra literal
                </Text>
                <Text className="text-lg text-ink-muted dark:text-ink-muted-dark">
                    Hola, nombre
                </Text>

                <View className="my-2 h-px bg-black/5 dark:bg-white/10" />

                <Text className="text-xs font-semibold text-brand-green-dark uppercase dark:text-brand-green">
                    Con llaves: se evalúa el valor
                </Text>
                <Text className="text-2xl font-bold text-brand-navy dark:text-white">
                    {`¡Hola, ${nombreMostrado}!`}
                </Text>
            </Card>
        </View>
    );
}
