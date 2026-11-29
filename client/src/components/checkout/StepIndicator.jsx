const StepIndicator = ({ currentStep }) => {
  const steps = [
    { number: 1, label: 'Shipping' },
    { number: 2, label: 'Payment' },
    { number: 3, label: 'Review' },
  ];

  return (
    <div className="step-indicator">
      {steps.map((s) => {
        const isDone = currentStep > s.number;
        const isActive = currentStep === s.number;
        return (
          <div
            key={s.number}
            className={`step ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
          >
            <div className="step-circle">{isDone ? '✓' : s.number}</div>
            <div className="step-label">{s.label}</div>
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;
