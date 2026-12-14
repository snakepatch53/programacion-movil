import { router } from 'expo-router';
import type { PropsWithChildren } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Icon } from '@/components/common/icon';
import { ThemeToggle } from '@/components/common/theme-toggle';
import { Screen } from '@/layout/common/screen';
import { Text } from '@/ui/common/text';

type ExampleScreenProps = PropsWithChildren<{
    title: string;
    subtitle: string;
    idea: string;
}>;

export function ExampleScreen({ title, subtitle, idea, children }: ExampleScreenProps) {
    return (
        <Screen>
            <View className="mx-auto w-full max-w-3xl flex-row items-center gap-3 px-4 pt-6">
                <Pressable
                    onPress={() => router.back()}
                    accessibilityRole="button"
                    accessibilityLabel="Volver al menú de ejemplos"
                    className="h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-white/80 active:opacity-70 dark:border-white/10 dark:bg-white/10"
                >
                    <Icon name="chevron-back" size={20} className="text-ink dark:text-ink-dark" />
                </Pressable>

                <Text className="flex-1 text-2xl font-bold text-brand-navy dark:text-white">
                    Ejemplos
                </Text>

                <ThemeToggle />
            </View>

            <ScrollView
                className="flex-1"
                contentContainerClassName="mx-auto w-full max-w-3xl gap-4 px-4 pt-4 pb-8"
                keyboardShouldPersistTaps="handled"
            >
                <View className="gap-1">
                    <Text className="text-3xl font-bold text-brand-navy dark:text-white">
                        {title}
                    </Text>
                    <Text className="text-sm text-ink-muted dark:text-ink-muted-dark">
                        {subtitle}
                    </Text>
                </View>

                {children}

                <View className="flex-row gap-3 rounded-2xl bg-brand-green-soft p-4 dark:bg-brand-green/15">
                    <Icon
                        name="bulb-outline"
                        size={20}
                        className="text-brand-green-dark dark:text-brand-green"
                    />
                    <View className="flex-1 gap-1">
                        <Text className="text-xs font-semibold text-brand-green-dark uppercase dark:text-brand-green">
                            Idea clave
                        </Text>
                        <Text className="text-sm text-ink dark:text-ink-dark">{idea}</Text>
                    </View>
                </View>
            </ScrollView>
        </Screen>
    );
}
