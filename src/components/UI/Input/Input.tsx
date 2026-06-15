import styles from './Input.module.css';

type Props = {
  label?: string;
  error?: string;
  id?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function Input({
  label,
  error,
  id,
  ...props
}: Props) {
  const inputId = id || props.name;

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}

      <input
        id={inputId}
        className={`${styles.input} ${error ? styles.errorInput : ''}`}
        aria-invalid={!!error}
        {...props}
      />

      {error && (
        <span className={styles.errorText} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}