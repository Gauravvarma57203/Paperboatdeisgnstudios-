import styles from './Field.module.css';

/**
 * Text input / textarea with a floating label and an inline error.
 * The label floats when focused or filled (uses placeholder=" " + :placeholder-shown).
 */
export default function Field({ id, label, error, multiline = false, max, value, className = '', ...rest }) {
  const Tag = multiline ? 'textarea' : 'input';
  const errId = `${id}-err`;
  return (
    <div className={`${styles.field} ${multiline ? styles.multi : ''} ${error ? styles.err : ''} ${className}`}>
      <div className={styles.box}>
        <Tag
          id={id}
          placeholder=" "
          value={value}
          maxLength={max}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          {...rest}
        />
        <label htmlFor={id}>{label}</label>
        {max && (
          <span className={styles.cnt} aria-hidden="true">
            {value.length} / {max}
          </span>
        )}
      </div>
      {error && (
        <p id={errId} className={styles.msg}>
          {error}
        </p>
      )}
    </div>
  );
}
