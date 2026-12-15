import * as Crypto from 'expo-crypto';
import { useState } from 'react';
import { View } from 'react-native';

import { Icon } from '@/components/common/icon';
import { Button } from '@/ui/common/button';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';

import { enviarConReintentos, type ResultadoIntento, ServidorSimulado } from './reintentar';

const TOTAL_PEDIDO = 12.5;

type Estado = 'inactivo' | 'enviando' | 'enviado' | 'error';

export function ReintentarPedido() {
    const [servidor] = useState(() => new ServidorSimulado(2));
    const [pedidoId, setPedidoId] = useState<string | null>(null);
    const [intentos, setIntentos] = useState<ResultadoIntento[]>([]);
    const [estado, setEstado] = useState<Estado>('inactivo');
    const [mensaje, setMensaje] = useState('');
    const [registrados, setRegistrados] = useState(0);

    async function enviar(nuevoPedido: boolean) {
        if (estado === 'enviando') {
            return;
        }

        const esReenvio = !nuevoPedido && pedidoId !== null;
        const id = nuevoPedido || !pedidoId ? Crypto.randomUUID() : pedidoId;

        if (nuevoPedido || !pedidoId) {
            servidor.reiniciar(2);
            setRegistrados(0);
        }

        setPedidoId(id);
        setIntentos([]);
        setEstado('enviando');
        setMensaje('');

        const resultado = await enviarConReintentos({
            enviar: () => servidor.recibir(id, TOTAL_PEDIDO),
            onIntento: (intento) => setIntentos((previos) => [...previos, intento]),
        });

        setRegistrados(servidor.registrados);

        if (resultado.ok) {
            setEstado('enviado');
            setMensaje(
                esReenvio
                    ? 'El servidor devolvió el pedido existente: no creó otro.'
                    : 'Pedido confirmado después de los reintentos.',
            );
            return;
        }

        setEstado('error');
        setMensaje(resultado.error);
    }

    const enviando = estado === 'enviando';

    return (
        <View className="gap-4">
            <Card className="gap-4">
                <View className="flex-row items-center gap-3">
                    <View className="h-11 w-11 items-center justify-center rounded-xl bg-brand-navy-soft dark:bg-white/10">
                        <Icon
                            name="send-outline"
                            size={22}
                            className="text-brand-navy dark:text-white"
                        />
                    </View>
                    <View className="flex-1 gap-1">
                        <Text className="text-lg font-bold text-ink dark:text-ink-dark">
                            Pedido de ejemplo
                        </Text>
                        <Text className="text-sm text-ink-muted dark:text-ink-muted-dark">
                            {`Total: $${TOTAL_PEDIDO.toFixed(2)} · 2 fallos de red simulados`}
                        </Text>
                    </View>
                </View>

                {estado === 'enviado' ? (
                    <View className="flex-row gap-3">
                        <Button
                            className="flex-1"
                            variant="secondary"
                            onPress={() => enviar(false)}
                            disabled={enviando}
                        >
                            Reenviar mismo id
                        </Button>
                        <Button
                            className="flex-1"
                            variant="secondary"
                            onPress={() => enviar(true)}
                            disabled={enviando}
                        >
                            Nuevo pedido
                        </Button>
                    </View>
                ) : (
                    <Button onPress={() => enviar(true)} disabled={enviando}>
                        {enviando ? 'Enviando pedido…' : 'Enviar pedido'}
                    </Button>
                )}
            </Card>

            {pedidoId ? (
                <Card className="gap-2">
                    <Text className="text-xs font-semibold text-ink-muted uppercase dark:text-ink-muted-dark">
                        Id del pedido (se reutiliza en cada intento)
                    </Text>
                    <Text className="text-sm font-semibold text-brand-navy dark:text-white">
                        {pedidoId}
                    </Text>
                    <Text className="text-xs text-ink-muted dark:text-ink-muted-dark">
                        Se generó una sola vez con Crypto.randomUUID().
                    </Text>
                </Card>
            ) : null}

            {intentos.length > 0 ? (
                <Card className="gap-3">
                    <Text className="text-xs font-semibold text-ink-muted uppercase dark:text-ink-muted-dark">
                        Intentos
                    </Text>
                    {intentos.map((intento) => (
                        <View key={intento.intento} className="flex-row items-center gap-3">
                            <Icon
                                name={
                                    intento.ok ? 'checkmark-circle-outline' : 'close-circle-outline'
                                }
                                size={20}
                                className={
                                    intento.ok
                                        ? 'text-brand-green-dark dark:text-brand-green'
                                        : 'text-red-600 dark:text-red-400'
                                }
                            />
                            <View className="flex-1">
                                <Text className="text-sm font-semibold text-ink dark:text-ink-dark">
                                    {`Intento ${intento.intento}`}
                                </Text>
                                <Text className="text-xs text-ink-muted dark:text-ink-muted-dark">
                                    {intento.mensaje}
                                </Text>
                            </View>
                            <Text
                                className={
                                    intento.ok
                                        ? 'text-xs font-semibold text-brand-green-dark dark:text-brand-green'
                                        : 'text-xs font-semibold text-red-600 dark:text-red-400'
                                }
                            >
                                {intento.ok ? 'OK' : 'Falló'}
                            </Text>
                        </View>
                    ))}
                </Card>
            ) : null}

            {estado === 'enviado' ? (
                <Card className="gap-3 bg-brand-green-soft dark:bg-brand-green/15">
                    <View className="flex-row items-start gap-3">
                        <Icon
                            name="checkmark-circle-outline"
                            size={24}
                            className="text-brand-green-dark dark:text-brand-green"
                        />
                        <View className="flex-1 gap-1">
                            <Text className="text-sm font-bold text-brand-green-dark dark:text-brand-green">
                                Pedido registrado
                            </Text>
                            <Text className="text-sm text-ink dark:text-ink-dark">{mensaje}</Text>
                        </View>
                    </View>
                    <View className="flex-row items-center justify-between rounded-xl bg-white/70 px-3 py-2 dark:bg-white/10">
                        <Text className="text-xs font-semibold text-ink-muted dark:text-ink-muted-dark">
                            Pedidos registrados en el servidor
                        </Text>
                        <Text
                            accessibilityLabel={`Pedidos registrados en el servidor: ${registrados}`}
                            className="text-lg font-bold text-brand-navy dark:text-white"
                        >
                            {registrados}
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
                        {`No se pudo registrar el pedido: ${mensaje}`}
                    </Text>
                </Card>
            ) : null}
        </View>
    );
}
