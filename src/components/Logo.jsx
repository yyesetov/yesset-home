// Словесный знак YESSET home: буква E собрана из трёх брусков, как на вывеске.
const E = () => (
  <span className="wm-e" aria-hidden="true">
    <i /><i /><i />
  </span>
);

export default function Logo({ size = 'md' }) {
  return (
    <span className={`wordmark wordmark--${size}`} role="img" aria-label="YESSET home">
      <span className="wm-main" aria-hidden="true">
        Y<E />SS<E />T
      </span>
      <span className="wm-sub" aria-hidden="true">home</span>
    </span>
  );
}
