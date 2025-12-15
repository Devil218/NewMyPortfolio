import React, { useMemo, useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});

  const disabled = useMemo(() =>
    !form.name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ||
    form.message.length < 10,
    [form]
  );

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Basic Validation
    const newErrors = {};
    if (!form.name) newErrors.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Enter a valid email';
    if (form.message.length < 10)
      newErrors.message = 'Message should be at least 10 characters';

    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    setStatus('Sending...');

    try {
      // API CALL to Node backend
      const res = await fetch("http://localhost:5000/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (data.success) {
        setStatus('Thanks! I will get back to you soon.');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('Failed to send email. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('Server error, please try again later.');
    }
  }

  return (
    <div className="section">
      <div className="container grid grid-2">
        <div>
          <h2>Contact</h2>
          <p className="muted">Have a project or opportunity? Let's talk.</p>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ display: 'grid', gap: 12 }}>
          <label>
            Name
            <input className="input" name="name" value={form.name} onChange={handleChange} />
            {errors.name && <div className="error">{errors.name}</div>}
          </label>

          <label>
            Email
            <input className="input" type="email" name="email" value={form.email} onChange={handleChange} />
            {errors.email && <div className="error">{errors.email}</div>}
          </label>

          <label>
            Message
            <textarea className="input" name="message" value={form.message} onChange={handleChange} rows="4" />
            {errors.message && <div className="error">{errors.message}</div>}
          </label>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              className="btn primary"
              type="submit"
              disabled={disabled}
              aria-disabled={disabled}
              style={disabled ? { opacity: 0.7, cursor: 'not-allowed' } : undefined}
            >
              Send
            </button>
            <span className="muted" aria-live="polite">{status}</span>
          </div>
        </form>

        <div className="card" style={{ display: 'grid', gap: 12 }}>
          <h3 style={{ margin: 0 }}>Also find me on</h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {/* <a className="btn" href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a> */}
            <a className="btn" href="https://www.linkedin.com/in/parmar-anand-aba476212/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href="apharij25@gmail.com">Email</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
