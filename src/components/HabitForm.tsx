import { useRef } from 'react';
import { useHabits } from '../state/HabitsContext';
import { HabitButton } from './HabitButton';
import styles from './HabitForm.module.scss';

export function HabitForm() {
  const { add, draft, setDraft, busy } = useHabits();
  const field = useRef<HTMLInputElement>(null);

  return (
    <form id="addForm" autoComplete="off" className={'tool ' + styles.form}
      onSubmit={async event => {
        event.preventDefault();
        const name = draft.trim();
        if (busy || !name) return;
        if (await add(name)) {
          setDraft(current => current === draft ? '' : current);
          field.current?.focus({ preventScroll: true });
        }
      }}>
      <input type="text" ref={field} maxLength={80}
        placeholder="Новая привычка" aria-label="Название новой привычки"
        value={draft} onChange={event => setDraft(event.currentTarget.value)} />
      <HabitButton className="btn" type="submit" disabled={busy}>Добавить</HabitButton>
    </form>
  );
}
