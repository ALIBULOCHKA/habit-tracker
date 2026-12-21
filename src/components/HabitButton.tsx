import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

export function HabitButton(props: HTMLMotionProps<'button'>) {
  return <motion.button type="button" whileHover={{ scale: 1.025 }}
    whileTap={{ scale: 0.96 }} {...props} />;
}
