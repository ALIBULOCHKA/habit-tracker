import { useRef, useState } from 'react';
import type { Habit } from '../state/types';
import { useHabits } from '../state/HabitsContext';
import { HabitButton } from './HabitButton';
import styles from './HabitForm.module.scss';

interface Props {
  habit: Habit;
  onClose: () => void;
}

export function EditForm({ habit, onClose }: Props) {
  const [name, setName] = useState(habit.name);
  const { rename } = useHabits();
  const submitting = useRef(false);

  async function finish(commit: boolean) {
    if (submitting.current) return;
    const next = name.trim();
    submitting.current = true;
    if (commit && next && next !== habit.name && !(await rename(habit.id, next))) {
      submitting.current = false;
      return;
    }
    onClose();
  }

  return (
    <form className={styles.edit} data-id={habit.id}
      style={{ margin: 0 }} onSubmit={event => {
        event.preventDefault();
        void finish(true);
      }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          event.preventDefault();
          void finish(false);
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) void finish(true);
      }}>
      <input type="text" autoFocus maxLength={80} aria-label="Изменить название"
        className="edit-input" value={name} onFocus={event => event.currentTarget.select()}
        onChange={event => setName(event.currentTarget.value)} />
      <HabitButton type="submit" className="btn">Сохранить</HabitButton>
      <HabitButton className="btn g" data-act="cancel"
        onMouseDown={event => event.preventDefault()} onClick={() => void finish(false)}>
        Отмена
      </HabitButton>
    </form>
  );
}
