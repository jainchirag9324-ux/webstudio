import { useState } from 'react';
import { Download, Loader } from 'lucide-react';
import './App.css';
import WebsiteGenerator from './components/WebsiteGenerator';
import FormPanel from './components/FormPanel';

function App() {
  const [formData, setFormData] = useState({
    domain: '',
    businessType: 'saas',
    esp: 'mailgun'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedWebsite, setGeneratedWebsite] = useState(null);

  const handleGenerate = async (data) => {
    setFormData(data);
    setIsGenerating(true);
    
    try {
      // Generate website
      const website = await WebsiteGenerator.generate(data);
      setGeneratedWebsite(website);
    } catch (error) {
      console.error('Error generating website:', error);
      alert('Error generating website. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async () => {
    if (generatedWebsite) {
      try {
        await WebsiteGenerator.downloadAsZip(generatedWebsite, formData.domain);
      } catch (error) {
        console.error('Error downloading website:', error);
        alert('Error downloading website. Please try again.');
      }
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>🎨 WebStudio</h1>
          <p>Generate ESP-Approval Ready Websites in Seconds</p>
        </div>
      </header>

      <main className="main-container">
        <div className="container">
          <div className="content-grid">
            {/* Left Panel - Form */}
            <div className="form-section">
              <FormPanel 
                onGenerate={handleGenerate}
                isLoading={isGenerating}
              />
            </div>

            {/* Right Panel - Preview */}
            <div className="preview-section">
              {isGenerating ? (
                <div className="loading-state">
                  <Loader className="spinner" />
                  <p>Generating your website...</p>
                </div>
              ) : generatedWebsite ? (
                <div className="preview-content">
                  <div className="preview-header">
                    <h3>✅ Website Generated!</h3>
                    <p className="domain-display">{formData.domain}</p>
                  </div>
                  
                  <div className="preview-info">
                    <div className="info-item">
                      <strong>Business Type:</strong>
                      <span>{formData.businessType.toUpperCase()}</span>
                    </div>
                    <div className="info-item">
                      <strong>ESP:</strong>
                      <span>{formData.esp.toUpperCase()}</span>
                    </div>
                    <div className="info-item">
                      <strong>Pages Included:</strong>
                      <span>7 pages (Home, Features, Signup, Privacy, Terms, Contact, Unsubscribe)</span>
                    </div>
                  </div>

                  <div className="preview-features">
                    <h4>Included Features:</h4>
                    <ul>
                      <li>✓ Professional responsive design</li>
                      <li>✓ {formData.esp} compliance optimized</li>
                      <li>✓ Privacy Policy & Terms of Service</li>
                      <li>✓ Signup form with opt-in consent</li>
                      <li>✓ Contact & Unsubscribe pages</li>
                      <li>✓ Modern UI with Tailwind CSS</li>
                      <li>✓ Ready to deploy</li>
                    </ul>
                  </div>

                  <button 
                    className="download-btn"
                    onClick={handleDownload}
                  >
                    <Download size={20} />
                    Download as ZIP
                  </button>
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">📦</div>
                  <h3>Ready to Generate?</h3>
                  <p>Fill in the form on the left and click "Generate Website" to create your ESP-approval ready website.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2026 WebStudio. Generate professional websites for any ESP.</p>
      </footer>
    </div>
  );
}

export default App;
