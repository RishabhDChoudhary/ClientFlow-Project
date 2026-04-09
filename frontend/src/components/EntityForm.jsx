function EntityForm({ title, fields, formData, onChange, onSubmit, onCancel, submitLabel }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <form className="entity-form" onSubmit={onSubmit}>
        {fields.map((field) => (
          <label key={field.name}>
            {field.label}
            {field.type === 'textarea' ? (
              <textarea name={field.name} value={formData[field.name] || ''} onChange={onChange} rows="4" required={field.required} />
            ) : field.type === 'select' ? (
              <select name={field.name} value={formData[field.name] || ''} onChange={onChange} required={field.required}>
                <option value="">Select</option>
                {field.options.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            ) : (
              <input type={field.type} name={field.name} value={formData[field.name] || ''} onChange={onChange} required={field.required} step={field.step} />
            )}
          </label>
        ))}
        <div className="button-row">
          <button className="button primary-button" type="submit">{submitLabel}</button>
          {onCancel ? <button className="button ghost-button" type="button" onClick={onCancel}>Cancel Edit</button> : null}
        </div>
      </form>
    </section>
  )
}

export default EntityForm
