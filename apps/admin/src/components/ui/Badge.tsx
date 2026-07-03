import styles from './Badge.module.css';

type Tone = 'green' | 'red' | 'amber' | 'accent' | 'neutral';

interface BadgeProps {
  children: React.ReactNode;
  tone?: Tone;
  uppercase?: boolean;
}

export function Badge({ children, tone = 'neutral', uppercase = false }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[tone]} ${uppercase ? styles.uppercase : ''}`}>
      {children}
    </span>
  );
}
