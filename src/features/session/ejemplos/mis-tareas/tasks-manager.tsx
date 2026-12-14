import { ActivityIndicator, View } from 'react-native';

import { TaskItem } from '@/components/session/tasks/task-item';
import { useTasks } from '@/hooks/session/tasks/use-tasks';
import { EmptyState } from '@/ui/common/empty-state';
import { Text } from '@/ui/common/text';
import { TaskForm } from './task-form';

type TasksManagerProps = {
    userId: number;
};

export function TasksManager({ userId }: TasksManagerProps) {
    const { tasks, loading, saving, error, addTask, toggleTask, removeTask } = useTasks(userId);

    return (
        <View className="gap-3">
            <TaskForm onSubmit={addTask} saving={saving} />

            {error ? <Text className="text-sm text-red-600 dark:text-red-400">{error}</Text> : null}

            {loading ? (
                <ActivityIndicator color="#009a22" />
            ) : tasks.length === 0 ? (
                <EmptyState
                    icon="checkbox-outline"
                    title="Sin tareas"
                    description="Agrega tu primera tarea arriba."
                />
            ) : (
                tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={(current) => toggleTask(current.id, !current.done)}
                        onDelete={(current) => removeTask(current.id)}
                    />
                ))
            )}
        </View>
    );
}
