import { Icon } from '@/components/common/icon';
import { Button } from '@/ui/common/button';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';
import * as Location from 'expo-location';
import { useState } from 'react';
import { View } from 'react-native';

type Estado = 'inicial' | 'pidiendo' | 'lista' | 'denegado' | 'error';

type Coordenadas = {
    latitude: number;
    longitude: number;
    accuracy: number | null;
};

function FilaDato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
    return (
        <View className="flex-row items-center justify-between gap-3">
            <Text className="text-xs font-semibold text-ink-muted dark:text-ink-muted-dark">
                {etiqueta}
            </Text>
            <Text className="text-sm font-semibold text-ink dark:text-ink-dark">{valor}</Text>
        </View>
    );
}

export function Ubicacion() {
    const [estado, setEstado] = useState<Estado>('inicial');
    const [coordenadas, setCoordenadas] = useState<Coordenadas | null>(null);
    const [mensaje, setMensaje] = useState('');

    async function obtenerUbicacion() {
        setEstado('pidiendo');
        setMensaje('');
        setCoordenadas(null);

        try {
            const { status } = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                setEstado('denegado');
                setMensaje(
                    'Sin permiso no podemos obtener tu ubicación. Puedes concederlo desde los ajustes del navegador o del teléfono.',
                );
                return;
            }

            const posicion = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            });

            setCoordenadas({
                latitude: posicion.coords.latitude,
                longitude: posicion.coords.longitude,
                accuracy: posicion.coords.accuracy ?? null,
            });
            setEstado('lista');
        } catch {
            setEstado('error');
            setMensaje(
                'No se pudo obtener la ubicación. Comprueba que los servicios de ubicación estén activos.',
            );
        }
    }

    const pidiendo = estado === 'pidiendo';

    return (
        <View className="gap-4">
            <Card className="gap-4">
                <View className="flex-row items-center gap-3">
                    <View className="h-11 w-11 items-center justify-center rounded-xl bg-brand-navy-soft dark:bg-white/10">
                        <Icon
                            name="location-outline"
                            size={22}
                            className="text-brand-navy dark:text-white"
                        />
                    </View>
                    <View className="flex-1 gap-1">
                        <Text className="text-lg font-bold text-ink dark:text-ink-dark">
                            Posición puntual
                        </Text>
                        <Text className="text-sm text-ink-muted dark:text-ink-muted-dark">
                            Permiso en primer plano y una sola lectura con Accuracy.Balanced.
                        </Text>
                    </View>
                </View>

                <Button onPress={obtenerUbicacion} disabled={pidiendo}>
                    {pidiendo ? 'Obteniendo ubicación…' : 'Obtener mi ubicación'}
                </Button>

                <View className="flex-row items-start gap-2 rounded-xl bg-surface p-3 dark:bg-white/5">
                    <Icon
                        name="shield-checkmark-outline"
                        size={16}
                        className="text-brand-green-dark dark:text-brand-green"
                    />
                    <Text className="flex-1 text-xs text-ink-muted dark:text-ink-muted-dark">
                        La ubicación solo se consulta cuando pulsas el botón; no se pide en segundo
                        plano.
                    </Text>
                </View>
            </Card>

            {estado === 'lista' && coordenadas ? (
                <Card className="gap-3 bg-brand-green-soft dark:bg-brand-green/15">
                    <View className="flex-row items-center gap-2">
                        <Icon
                            name="checkmark-circle-outline"
                            size={22}
                            className="text-brand-green-dark dark:text-brand-green"
                        />
                        <Text className="text-sm font-bold text-brand-green-dark dark:text-brand-green">
                            Ubicación obtenida
                        </Text>
                    </View>

                    <View className="gap-2 rounded-xl bg-white/70 p-3 dark:bg-white/10">
                        <FilaDato etiqueta="Latitud" valor={coordenadas.latitude.toFixed(6)} />
                        <FilaDato etiqueta="Longitud" valor={coordenadas.longitude.toFixed(6)} />
                        <FilaDato
                            etiqueta="Precisión"
                            valor={
                                coordenadas.accuracy === null
                                    ? 'No disponible'
                                    : `± ${Math.round(coordenadas.accuracy)} m`
                            }
                        />
                    </View>
                </Card>
            ) : null}

            {estado === 'denegado' ? (
                <Card className="flex-row items-start gap-3 bg-red-50 dark:bg-red-500/15">
                    <Icon
                        name="alert-circle-outline"
                        size={24}
                        className="text-red-600 dark:text-red-400"
                    />
                    <View className="flex-1 gap-1">
                        <Text className="text-sm font-bold text-red-600 dark:text-red-400">
                            Permiso denegado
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
                    <View className="flex-1 gap-1">
                        <Text className="text-sm font-bold text-red-600 dark:text-red-400">
                            No se pudo obtener la ubicación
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
        </View>
    );
}
