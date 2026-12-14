import { useSession } from '@/stores/session';

import { TasksManager } from './tasks-manager';

export function MisTareas() {
    const user = useSession((state) => state.user);

    if (!user) {
        return null;
    }

    return <TasksManager userId={user.id} />;
}
