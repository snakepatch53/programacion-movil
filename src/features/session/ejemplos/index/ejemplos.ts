import type { IoniconsIconName } from '@react-native-vector-icons/ionicons';
import type { Href } from 'expo-router';

export type Ejemplo = {
    href: Href;
    title: string;
    description: string;
    icon: IoniconsIconName;
    kind: 'Interactivo' | 'Referencia';
};

export type GruposEjemplos = {
    title: string;
    items: Ejemplo[];
};

export const gruposEjemplos: GruposEjemplos[] = [
    {
        title: 'Ejercicios prácticos',
        items: [
            {
                href: '/ejemplos/primer-componente',
                title: 'Tu primer componente',
                description:
                    'Un saludo que cambia con tu nombre y muestra cómo funcionan las llaves {} en JSX.',
                icon: 'code-slash-outline',
                kind: 'Interactivo',
            },
            {
                href: '/ejemplos/contador',
                title: 'Contador con useState',
                description:
                    'Suma y reinicia un contador para ver cómo React redibuja la pantalla.',
                icon: 'add-circle-outline',
                kind: 'Interactivo',
            },
            {
                href: '/ejemplos/calculadora-edad',
                title: 'Calculadora de edad',
                description: 'Escribe tu año de nacimiento y calcula tu edad.',
                icon: 'calendar-outline',
                kind: 'Interactivo',
            },
            {
                href: '/ejemplos/suma-dos-numeros',
                title: 'Suma de dos números',
                description: 'Reto en clase: escribe dos números y muestra el resultado.',
                icon: 'calculator-outline',
                kind: 'Interactivo',
            },
        ],
    },
    {
        title: 'De la app',
        items: [
            {
                href: '/ejemplos/mis-tareas',
                title: 'Mis tareas',
                description: 'Agrega, completa y elimina tareas guardadas en SQLite.',
                icon: 'checkbox-outline',
                kind: 'Interactivo',
            },
        ],
    },
    {
        title: 'Material de apoyo',
        items: [
            {
                href: '/ejemplos/tipos-de-app',
                title: 'Tipos de app móvil',
                description: 'Compara apps nativas, híbridas y web/PWA.',
                icon: 'phone-portrait-outline',
                kind: 'Referencia',
            },
            {
                href: '/ejemplos/errores-comunes',
                title: 'Errores comunes',
                description: 'Tres errores frecuentes al empezar con componentes y JSX.',
                icon: 'warning-outline',
                kind: 'Referencia',
            },
        ],
    },
];
