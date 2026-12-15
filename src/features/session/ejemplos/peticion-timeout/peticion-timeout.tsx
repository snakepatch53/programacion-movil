import { useState } from 'react';
import { View } from 'react-native';

import { Icon } from '@/components/common/icon';
import { Button } from '@/ui/common/button';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';

import {
    DEMORA_LENTA_MS,
    DEMORA_RAPIDA_MS,
    pedirConTimeout,
    simularServidor,
    TIMEOUT_DEMO_MS,
    TimeoutError,
} from './peticion-con-timeout';

type Estado = 'inactivo' | 'cargando' | 'exito' | 'timeout' | 'error';

const etiquetas = ['AbortController', 'setTimeout', 'finally'];

export function PeticionTimeout() {
    const [estado, setEstado] = useState<Estado>('inactivo');
    const [mensaje, setMensaje] = useState('');

    async function probar(demoraMs: number) {
        setEstado('cargando');
        setMensaje('');

        try {
            const respuesta = await pedirConTimeout(
                (signal) => simularServidor(demoraMs, signal),
                TIMEOUT_DEMO_MS,
            );
            setEstado('exito');
            setMensaje(respuesta);
        } catch (error) {
            if (error instanceof TimeoutError) {
                setEstado('timeout');
                setMensaje(`${error.message} La petición se canceló con AbortController.`);
                return;
            }

            setEstado('error');
            setMensaje('Ocurrió un error inesperado al pedir los datos.');
        }
    }

    const cargando = estado === 'cargando';

    return (
        <View className="gap-4">
            <Card className="gap-4">
                <View className="flex-row items-center gap-3">
                    <View className="h-11 w-11 items-center justify-center rounded-xl bg-brand-navy-soft dark:bg-white/10">
                        <Icon
                            name="timer-outline"
                            size={22}
                            className="text-brand-navy dark:text-white"
                        />
                    </View>
                    <View className="flex-1 gap-1">
                        <Text className="text-lg font-bold text-ink dark:text-ink-dark">
                            Servidor simulado
                        </Text>
                        <Text className="text-sm text-ink-muted dark:text-ink-muted-dark">
                            {`Timeout de la demo: ${TIMEOUT_DEMO_MS / 1000} s · En la app: 8 s`}
                        </Text>
                    </View>
                </View>

                <View className="gap-3">
                    <Button onPress={() => probar(DEMORA_RAPIDA_MS)} disabled={cargando}>
                        Probar respuesta rápida
                    </Button>
                    <Button
                        variant="secondary"
                        onPress={() => probar(DEMORA_LENTA_MS)}
                        disabled={cargando}
                    >
                        Simular servidor lento
                    </Button>
                </View>

                <View className="flex-row flex-wrap gap-2">
                    {etiquetas.map((etiqueta) => (
                        <View
                            key={etiqueta}
                            className="rounded-full bg-surface px-2.5 py-1 dark:bg-white/5"
                        >
                            <Text className="text-[11px] font-semibold text-brand-navy dark:text-white">
                                {etiqueta}
                            </Text>
                        </View>
                    ))}
                </View>
            </Card>

            {estado === 'cargando' ? (
                <Card className="flex-row items-center gap-3 bg-brand-navy-soft dark:bg-white/5">
                    <Icon
                        name="hourglass-outline"
                        size={22}
                        className="text-brand-navy dark:text-white"
                    />
                    <Text className="flex-1 text-sm font-medium text-ink dark:text-ink-dark">
                        Esperando respuesta del servidor…
                    </Text>
                </Card>
            ) : null}

            {estado === 'exito' ? (
                <Card className="flex-row items-start gap-3 bg-brand-green-soft dark:bg-brand-green/15">
                    <Icon
                        name="checkmark-circle-outline"
                        size={24}
                        className="text-brand-green-dark dark:text-brand-green"
                    />
                    <View className="flex-1 gap-1">
                        <Text className="text-sm font-bold text-brand-green-dark dark:text-brand-green">
                            Respuesta recibida
                        </Text>
                        <Text className="text-sm text-ink dark:text-ink-dark">
                            {`${mensaje} antes de que se cumpliera el timeout.`}
                        </Text>
                    </View>
                </Card>
            ) : null}

            {estado === 'timeout' ? (
                <Card className="flex-row items-start gap-3 bg-red-50 dark:bg-red-500/15">
                    <Icon
                        name="alert-circle-outline"
                        size={24}
                        className="text-red-600 dark:text-red-400"
                    />
                    <View className="flex-1 gap-1">
                        <Text className="text-sm font-bold text-red-600 dark:text-red-400">
                            Tiempo de espera agotado
                        </Text>
                        <Text
                            accessibilityRole="alert"
                            className="text-sm text-ink dark:text-ink-dark"
                        >
                            {mensaje}
                        </Text>
                    </View>
                </Card>
            ) : null}

            {estado === 'error' ? (
                <Card className="flex-row items-start gap-3 bg-red-50 dark:bg-red-500/15">
                    <Icon
                        name="alert-circle-outline"
                        size={24}
                        className="text-red-600 dark:text-red-400"
                    />
                    <Text
                        accessibilityRole="alert"
                        className="flex-1 text-sm text-ink dark:text-ink-dark"
                    >
                        {mensaje}
                    </Text>
                </Card>
            ) : null}
        </View>
    );
}
