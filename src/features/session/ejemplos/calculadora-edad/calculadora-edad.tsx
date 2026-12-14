import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/ui/common/button';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';
import { TextField } from '@/ui/common/text-field';

import { ANIO_REFERENCIA, calcularEdad } from './calcular-edad';

export function CalculadoraEdad() {
    const [anio, setAnio] = useState('');
    const [edad, setEdad] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    function cambiarAnio(texto: string) {
        setAnio(texto);
        setError(null);
        setEdad(null);
    }

    function calcular() {
        const resultado = calcularEdad(anio);

        if (!resultado.ok) {
            setEdad(null);
            setError(resultado.error);
            return;
        }

        setError(null);
        setEdad(resultado.edad);
    }

    return (
        <View className="gap-4">
            <Card className="gap-4">
                <TextField
                    label="Año de nacimiento"
                    value={anio}
                    onChangeText={cambiarAnio}
                    placeholder="Ej. 2010"
                    keyboardType="number-pad"
                    maxLength={4}
                    onSubmitEditing={calcular}
                    returnKeyType="done"
                />

                <Text className="text-xs text-ink-muted dark:text-ink-muted-dark">
                    {`La app calcula ${ANIO_REFERENCIA} menos el año que escribas.`}
                </Text>

                <Button onPress={calcular}>Calcular edad</Button>
            </Card>

            {error ? (
                <Text
                    accessibilityRole="alert"
                    className="text-sm font-medium text-red-600 dark:text-red-400"
                >
                    {error}
                </Text>
            ) : null}

            {edad !== null ? (
                <Card className="items-center gap-1 py-6">
                    <Text className="text-sm font-semibold text-ink-muted uppercase dark:text-ink-muted-dark">
                        Resultado
                    </Text>
                    <Text className="text-2xl font-bold text-brand-navy dark:text-white">
                        {`Tienes ${edad} años`}
                    </Text>
                </Card>
            ) : null}
        </View>
    );
}
