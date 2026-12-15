import { Button } from '@/ui/common/button';
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

export default function EnClase() {
    const [numero1, setNumero1] = useState(0);
    const [numero2, setNumero2] = useState(0);
    const [suma, setSuma] = useState(0);

    return (
        <View className="space-y-5 p-5">
            <TextInput
                className="rounded-lg border bg-white p-2"
                placeholder="Ingrese el primer número"
                value={numero1 + ''}
                onChangeText={(text) => setNumero1(Number(text))}
            />
            <TextInput
                className="rounded-lg border bg-white p-2"
                placeholder="Ingrese el segundo número"
                value={numero2 + ''}
                onChangeText={(text) => setNumero2(Number(text))}
            />
            <Button onPress={() => setSuma(numero1 + numero2)}>Calcular</Button>
            <Text className="text-4xl text-white">Resultado: {suma}</Text>
        </View>
    );
}
