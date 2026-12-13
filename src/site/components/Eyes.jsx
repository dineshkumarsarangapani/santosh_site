// A pair of eyes that follow the mouse. Purely decorative.
export default function Eyes({ className = '' }) {
  return (
    <span className={`eyes ${className}`.trim()} aria-hidden="true">
      <span className="eye" data-look><span className="pupil" /></span>
      <span className="eye" data-look><span className="pupil" /></span>
    </span>
  );
}
