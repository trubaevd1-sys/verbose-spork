/** Фіксований фон: градієнтні плями + шум */
export function Backdrop() {
  return (
    <div className="site-backdrop" aria-hidden="true">
      <div className="noise" />
    </div>
  );
}
