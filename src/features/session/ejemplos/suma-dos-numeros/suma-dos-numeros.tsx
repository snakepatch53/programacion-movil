import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/ui/common/button';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';
import { TextField } from '@/ui/common/text-field';

import { sumarDosNumeros } from './sumar-dos-numeros';

export function SumaDosNumeros() {
    const [primerNumero, setPrimerNumero] = useState('');
    const [segundoNumero, setSegundoNumero] = useState('');
    const [total, setTotal] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    const camposVacios = !primerNumero.trim() && !segundoNumero.trim();

    function limpiarResultado() {
        setError(null);
        setTotal(null);
    }

    function cambiarPrimerNumero(texto: string) {
        setPrimerNumero(texto);
        limpiarResultado();
    }

    function cambiarSegundoNumero(texto: string) {
        setSegundoNumero(texto);
        limpiarResultado();
    }

    function sumar() {
        const resultado = sumarDosNumeros(primerNumero, segundoNumero);

        if (!resultado.ok) {
            setTotal(null);
            setError(resultado.error);
            return;
        }

        setError(null);
        setTotal(resultado.total);
    }

    function limpiar() {
        setPrimerNumero('');
        setSegundoNumero('');
        limpiarResultado();
    }

    return (
        <View className="gap-4">
            <Card className="gap-4">
                <View className="flex-row gap-3">
                    <View className="flex-1">
                        <TextField
                            label="Primer número"
                            value={primerNumero}
                            onChangeText={cambiarPrimerNumero}
                            placeholder="Ej. 4"
                            keyboardType="decimal-pad"
                            returnKeyType="next"
                        />
                    </View>

                    <View className="flex-1">
                        <TextField
                            label="Segundo número"
                            value={segundoNumero}
                            onChangeText={cambiarSegundoNumero}
                            placeholder="Ej. 6"
                            keyboardType="decimal-pad"
                            onSubmitEditing={sumar}
                            returnKeyType="done"
                        />
                    </View>
                </View>

                <View className="flex-row gap-3">
                    <Button className="flex-1" onPress={sumar}>
                        Sumar
                    </Button>
                    <Button
                        className="flex-1"
                        variant="secondary"
                        onPress={limpiar}
                        disabled={camposVacios && total === null && error === null}
                    >
                        Limpiar
                    </Button>
                </View>
            </Card>

            {error ? (
                <Text
                    accessibilityRole="alert"
                    className="text-sm font-medium text-red-600 dark:text-red-400"
                >
                    {error}
                </Text>
            ) : null}

            {total !== null ? (
                <Card className="items-center gap-1 py-6">
                    <Text className="text-sm font-semibold text-ink-muted uppercase dark:text-ink-muted-dark">
                        Resultado
                    </Text>
                    <Text className="text-2xl font-bold text-brand-navy dark:text-white">
                        {`El resultado es ${total}`}
                    </Text>
                </Card>
            ) : null}
        </View>
    );
}
