import JSZip from 'jszip';
import { getESPContent } from '../utils/espContent';
import { getPageContent } from '../utils/pageContent';

class WebsiteGenerator {
  static async generate(formData) {
    const { domain, businessType, esp } = formData;
    
    // Generate all pages
    const pages = {
      'index.html': this.generateIndexHTML(domain, businessType, esp),
      'features.html': getPageContent('features', domain, businessType, esp),
      'signup.html': getPageContent('signup', domain, businessType, esp),
      'privacy.html': getPageContent('privacy', domain, businessType, esp),
      'terms.html': getPageContent('terms', domain, businessType, esp),
      'contact.html': getPageContent('contact', domain, businessType, esp),
      'unsubscribe.html': getPageContent('unsubscribe', domain, businessType, esp),
    };

    // Generate CSS
    const css = this.generateCSS();

    // Generate JavaScript
    const js = this.generateJS();

    return {
      pages,
      css,
      js,
      domain,
      businessType,
      esp
    };
  }

  static generateIndexHTML(domain, businessType, esp) {
    const espInfo = getESPContent(esp);
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${domain} - Professional Email Marketing Platform</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <nav class="navbar">
        <div class="container">
            <div class="nav-brand">${domain.split('.')[0].charAt(0).toUpperCase() + domain.split('.')[0].slice(1)}</div>
            <ul class="nav-menu">
                <li><a href="features.html">Features</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="privacy.html">Privacy</a></li>
                <li><a href="signup.html" class="btn-primary">Get Started</a></li>
            </ul>
        </div>
    </nav>

    <header class="hero">
        <div class="container">
            <h1>Permission-Based Email Marketing Made Simple</h1>
            <p>${domain} helps you send compliant, permission-based email campaigns with confidence.</p>
            <div class="hero-buttons">
                <a href="signup.html" class="btn-primary">Start Free Trial</a>
                <a href="features.html" class="btn-secondary">Learn More</a>
            </div>
        </div>
    </header>

    <section class="features-grid">
        <div class="container">
            <h2>Why Choose ${domain.split('.')[0]}</h2>
            <div class="grid">
                <div class="feature-card">
                    <h3>✓ Permission-Based</h3>
                    <p>Only send to subscribers who explicitly opted in.</p>
                </div>
                <div class="feature-card">
                    <h3>✓ ${esp.toUpperCase()} Compliant</h3>
                    <p>Built with ${esp} approval requirements in mind.</p>
                </div>
                <div class="feature-card">
                    <h3>✓ Automation</h3>
                    <p>Set up automated campaigns and workflows.</p>
                </div>
                <div class="feature-card">
                    <h3>✓ Verified Delivery</h3>
                    <p>Ensure your emails reach the inbox.</p>
                </div>
            </div>
        </div>
    </section>

    <section class="cta-section">
        <div class="container">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of businesses sending compliant emails.</p>
            <a href="signup.html" class="btn-primary">Create Your Account</a>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div>
                    <h4>${domain.split('.')[0]}</h4>
                    <p>Permission-based email marketing for modern businesses.</p>
                </div>
                <div>
                    <h4>Product</h4>
                    <ul>
                        <li><a href="features.html">Features</a></li>
                    </ul>
                </div>
                <div>
                    <h4>Company</h4>
                    <ul>
                        <li><a href="contact.html">Contact</a></li>
                        <li><a href="privacy.html">Privacy</a></li>
                    </ul>
                </div>
                <div>
                    <h4>Legal</h4>
                    <ul>
                        <li><a href="terms.html">Terms of Service</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 ${domain}. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`;
  }

  static generateCSS() {
    return `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #fff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Navigation */
.navbar {
  background: #fff;
  border-bottom: 1px solid #eee;
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-brand {
  font-size: 1.5rem;
  font-weight: bold;
  color: #1e40af;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 2rem;
  align-items: center;
}

.nav-menu a {
  text-decoration: none;
  color: #333;
  transition: color 0.3s;
}

.nav-menu a:hover {
  color: #1e40af;
}

/* Hero Section */
.hero {
  background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
  color: white;
  padding: 6rem 0;
  text-align: center;
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

/* Buttons */
.btn-primary, .btn-secondary {
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
  display: inline-block;
  border: none;
  cursor: pointer;
  font-size: 1rem;
}

.btn-primary {
  background: #1e40af;
  color: white;
}

.btn-primary:hover {
  background: #1e3a8a;
  transform: translateY(-2px);
}

.hero .btn-primary {
  background: white;
  color: #1e40af;
}

.hero .btn-primary:hover {
  background: #f0f9ff;
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: white;
  color: #1e40af;
}

/* Features Grid */
.features-grid {
  padding: 4rem 0;
  background: #f9fafb;
}

.features-grid h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 3rem;
  color: #1f2937;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
  transition: all 0.3s;
}

.feature-card:hover {
  border-color: #1e40af;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.feature-card h3 {
  color: #1e40af;
  margin-bottom: 0.5rem;
}

.feature-card p {
  color: #6b7280;
}

/* CTA Section */
.cta-section {
  background: #1e40af;
  color: white;
  padding: 4rem 0;
  text-align: center;
}

.cta-section h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.cta-section p {
  font-size: 1.1rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

/* Footer */
.footer {
  background: #1f2937;
  color: white;
  padding: 3rem 0 1rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer h4 {
  margin-bottom: 1rem;
}

.footer ul {
  list-style: none;
}

.footer ul li {
  margin-bottom: 0.5rem;
}

.footer a {
  color: #d1d5db;
  text-decoration: none;
  transition: color 0.3s;
}

.footer a:hover {
  color: white;
}

.footer-bottom {
  border-top: 1px solid #374151;
  padding-top: 2rem;
  text-align: center;
  color: #9ca3af;
}

/* Forms */
.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #1f2937;
}

.form-input, .form-select, textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s;
}

.form-input:focus, .form-select:focus, textarea:focus {
  outline: none;
  border-color: #1e40af;
  box-shadow: 0 0 0 3px rgba(30, 64, 175, 0.1);
}

textarea {
  resize: vertical;
  min-height: 150px;
}

.form-input.error {
  border-color: #ef4444;
}

.error-message {
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: block;
}

/* Checkbox */
input[type="checkbox"] {
  margin-right: 0.5rem;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

/* Responsive */
@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }

  .nav-menu {
    gap: 1rem;
    font-size: 0.9rem;
  }

  .hero-buttons {
    flex-direction: column;
  }

  .hero-buttons a {
    width: 100%;
    text-align: center;
  }

  .grid {
    grid-template-columns: 1fr;
  }
}`;
  }

  static generateJS() {
    return `// Simple form validation and interactions
document.addEventListener('DOMContentLoaded', function() {
  // Add smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Form submission
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your submission! We will get back to you soon.');
      this.reset();
    });
  });

  // Add active state to navigation
  const currentLocation = location.pathname;
  const menuItems = document.querySelectorAll('.nav-menu a');
  menuItems.forEach(item => {
    if (item.getAttribute('href') === currentLocation) {
      item.classList.add('active');
    }
  });
});`;
  }

  static async downloadAsZip(website, domain) {
    const zip = new JSZip();
    
    // Add HTML files
    Object.entries(website.pages).forEach(([filename, content]) => {
      zip.file(filename, content);
    });

    // Add CSS
    zip.file('styles.css', website.css);

    // Add JavaScript
    zip.file('script.js', website.js);

    // Add README
    const readme = this.generateREADME(domain, website.esp);
    zip.file('README.md', readme);

    // Generate ZIP and download
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${domain.replace(/\./g, '-')}-website.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  static generateREADME(domain, esp) {
    return `# ${domain} Website

This website was generated by WebStudio for ${esp.toUpperCase()} approval.

## Files Included

- \`index.html\` - Home page
- \`features.html\` - Features page
- \`signup.html\` - Signup page with opt-in consent
- \`privacy.html\` - Privacy policy
- \`terms.html\` - Terms of service
- \`contact.html\` - Contact page
- \`unsubscribe.html\` - Unsubscribe page
- \`styles.css\` - Stylesheet
- \`script.js\` - JavaScript functionality

## Getting Started

1. Extract this ZIP file
2. Open \`index.html\` in your browser to preview
3. Update the domain name and content as needed
4. Deploy to your hosting provider

## ${esp.toUpperCase()} Compliance

This website includes all necessary compliance elements for ${esp.toUpperCase()} account approval:

- ✓ Privacy Policy
- ✓ Terms of Service
- ✓ Contact Information
- ✓ Opt-in Consent Checkbox
- ✓ Unsubscribe Functionality
- ✓ Permission-Based Email Messaging

## Deployment

You can deploy this website to:
- Netlify
- Vercel
- GitHub Pages
- Any web hosting provider

## Support

For questions about ${esp.toUpperCase()} approval requirements, visit their official documentation.

---

Generated by WebStudio - https://webstudio.app`;
  }
}

export default WebsiteGenerator;
