export function FormLayout({ title, children, step }) {
  return (
    <div className="form-card">
        <h1>Form Step - {step+1}</h1>
        <h2>{title}</h2>
        {children}
    </div>
  );
}
