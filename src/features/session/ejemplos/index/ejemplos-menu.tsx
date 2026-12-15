import { Link } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';

import { Icon } from '@/components/common/icon';
import { ThemeToggle } from '@/components/common/theme-toggle';
import { Screen, ScreenHeader } from '@/layout/common/screen';
import { cn } from '@/lib/utils';
import { Card } from '@/ui/common/card';
import { Text } from '@/ui/common/text';

import { gruposEjemplos } from './ejemplos';

export function EjemplosMenu() {
    return (
        <Screen>
            <ScreenHeader
                title="Ejemplos"
                subtitle="Programación Móvil y React Native · Unidades I y II. Elige un ejemplo para probarlo."
                action={<ThemeToggle />}
            />

            <ScrollView
                className="flex-1"
                contentContainerClassName="mx-auto w-full max-w-3xl gap-5 px-4 pt-4 pb-8"
            >
                {gruposEjemplos.map((grupo) => (
                    <View key={grupo.title} className="gap-2">
                        <Text className="px-1 text-xs font-semibold text-ink-muted uppercase dark:text-ink-muted-dark">
                            {grupo.title}
                        </Text>

                        {grupo.items.map((ejemplo) => (
                            <Link key={ejemplo.href as string} href={ejemplo.href} asChild>
                                <Pressable
                                    accessibilityRole="button"
                                    accessibilityLabel={`Abrir ejemplo: ${ejemplo.title}`}
                                    className="active:opacity-70"
                                >
                                    <Card className="flex-row items-center gap-3">
                                        <View className="h-11 w-11 items-center justify-center rounded-xl bg-brand-navy-soft dark:bg-white/10">
                                            <Icon
                                                name={ejemplo.icon}
                                                size={22}
                                                className="text-brand-navy dark:text-white"
                                            />
                                        </View>

                                        <View className="flex-1 gap-1">
                                            <Text className="text-base font-semibold text-ink dark:text-ink-dark">
                                                {ejemplo.title}
                                            </Text>
                                            <Text className="text-sm text-ink-muted dark:text-ink-muted-dark">
                                                {ejemplo.description}
                                            </Text>
                                            <View className="mt-1 flex-row">
                                                <View
                                                    className={cn(
                                                        'rounded-full px-2 py-0.5',
                                                        ejemplo.kind === 'Interactivo'
                                                            ? 'bg-brand-green-soft dark:bg-brand-green/15'
                                                            : 'bg-brand-navy-soft dark:bg-white/10',
                                                    )}
                                                >
                                                    <Text
                                                        className={cn(
                                                            'text-[10px] font-semibold uppercase',
                                                            ejemplo.kind === 'Interactivo'
                                                                ? 'text-brand-green-dark dark:text-brand-green'
                                                                : 'text-brand-navy dark:text-white',
                                                        )}
                                                    >
                                                        {ejemplo.kind}
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>

                                        <Icon
                                            name="chevron-forward"
                                            size={18}
                                            className="text-ink-muted dark:text-ink-muted-dark"
                                        />
                                    </Card>
                                </Pressable>
                            </Link>
                        ))}
                    </View>
                ))}
            </ScrollView>
        </Screen>
    );
}
