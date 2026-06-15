import styles from './Button.module.css';

type Props = {
  loading?: boolean;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  loading = false,
  disabled,
  children,
  ...props
}: Props) {
  return (
    <button
      className={styles.button}
      aria-busy={loading}
      disabled={loading || disabled}
      {...props}
    >
      <span className={styles.content}>
        {loading && <span className={styles.spinner} />}
        <span>{children}</span>
      </span>
    </button>
  );
}