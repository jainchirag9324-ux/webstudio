import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import '../styles/FormPanel.css';

const BUSINESS_TYPES = [
  { value: 'saas', label: 'SaaS Platform' },
  { value: 'ecommerce', label: 'Ecommerce Store' },
  { value: 'newsletter', label: 'Newsletter/Blog' },
  { value: 'appointment', label: 'Appointment Booking' },
  { value: 'professional', label: 'Professional Services' },
  { value: 'agency', label: 'Digital Agency' },
];

const ESPS = [
  { value: 'mailgun', label: 'Mailgun' },
  { value: 'sendgrid', label: 'SendGrid' },
  { value: 'sparkpost', label: 'SparkPost' },
  { value: 'brevo', label: 'Brevo' },
  { value: 'mailjet', label: 'Mailjet' },
  { value: 'elasticemail', label: 'Elastic Email' },
  { value: 'mailerlite', label: 'MailerLite' },
  { value: 'moosend', label: 'Moosend' },
  { value: 'smtp2go', label: 'SMTP2GO' },
  { value: 'socketlabs', label: 'SocketLabs' },
  { value: 'amazonsses', label: 'Amazon SES' },
];

export default function FormPanel({ onGenerate, isLoading }) {
  const [domain, setDomain] = useState('');
  const [businessType, setBusinessType] = useState('saas');
  const [esp, setEsp] = useState('mailgun');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!domain.trim()) {
      newErrors.domain = 'Domain is required';
    } else if (!/^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z]{2,})+$/.test(domain)) {
      newErrors.domain = 'Please enter a valid domain (e.g., example.com)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onGenerate({
        domain: domain.trim(),
        businessType,
        esp
      });
    }
  };

  return (
    <div className="form-panel">
      <div className="form-header">
        <h2>Website Generator</h2>
        <p>Create an ESP-approval ready website in minutes</p>
      </div>

      <form onSubmit={handleSubmit} className="form">
        {/* Domain Input */}
        <div className="form-group">
          <label htmlFor="domain">Your Domain *</label>
          <input
            type="text"
            id="domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="example.com"
            className={`form-input ${errors.domain ? 'error' : ''}`}
            disabled={isLoading}
          />
          {errors.domain && <span className="error-message">{errors.domain}</span>}
          <small>Enter your domain without https:// or www</small>
        </div>

        {/* Business Type Select */}
        <div className="form-group">
          <label htmlFor="businessType">Business Type *</label>
          <select
            id="businessType"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className="form-select"
            disabled={isLoading}
          >
            {BUSINESS_TYPES.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* ESP Select */}
        <div className="form-group">
          <label htmlFor="esp">Email Service Provider *</label>
          <select
            id="esp"
            value={esp}
            onChange={(e) => setEsp(e.target.value)}
            className="form-select"
            disabled={isLoading}
          >
            {ESPS.map(provider => (
              <option key={provider.value} value={provider.value}>
                {provider.label}
              </option>
            ))}
          </select>
          <small>Select the ESP you want approval for</small>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="submit-btn"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner-small"></span>
              Generating...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Generate Website
            </>
          )}
        </button>
      </form>

      {/* Info Box */}
      <div className="info-box">
        <h4>What you'll get:</h4>
        <ul>
          <li>✓ Complete HTML/CSS/JavaScript website</li>
          <li>✓ 7 pre-built pages</li>
          <li>✓ ESP-specific compliance content</li>
          <li>✓ Responsive design</li>
          <li>✓ Ready to deploy</li>
          <li>✓ Download as ZIP file</li>
        </ul>
      </div>
    </div>
  );
}
