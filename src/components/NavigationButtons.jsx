export function NavigationButtons({
  step,
  onNext,
  onPrev,
  isLast
}) {
  return (
    <div className="nav-buttons">
      {step > 0 && (
        <button className="secondary" onClick={onPrev}>
          Previous
        </button>
      )}

      <button className="primary" onClick={onNext}>
        {isLast ? "Submit" : "Next"}
      </button>
    </div>
  );
}
