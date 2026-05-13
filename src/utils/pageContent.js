import { getESPSpecificContent } from './espContent';

export const getPageContent = (page, domain, businessType, esp) => {
  const espContent = getESPSpecificContent(esp, businessType);
  const companyName = domain.split('.')[0].charAt(0).toUpperCase() + domain.split('.')[0].slice(1);

  const pages = {
    features: generateFeaturesPage(domain, companyName, businessType, esp),
    signup: generateSignupPage(domain, companyName, esp, espContent),
    privacy: generatePrivacyPage(domain, companyName, esp, espContent),
    terms: generateTermsPage(domain, companyName, esp),
    contact: generateContactPage(domain, companyName),
    unsubscribe: generateUnsubscribePage(domain, companyName)
  };

  return pages[page] || '';
};

function generateFeaturesPage(domain, companyName, businessType, esp) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Features - ${domain}</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <nav class="navbar">
        <div class="container">
            <a href="index.html" class="nav-brand">${companyName}</a>
            <ul class="nav-menu">
                <li><a href="index.html">Home</a></li>
                <li><a href="features.html" class="active">Features</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="privacy.html">Privacy</a></li>
                <li><a href="signup.html" class="btn-primary">Get Started</a></li>
            </ul>
        </div>
    </nav>

    <header class="hero">
        <div class="container">
            <h1>Powerful Email Marketing Features</h1>
            <p>Everything you need to run compliant, permission-based email campaigns.</p>
        </div>
    </header>

    <section class="features-section">
        <div class="container">
            <div class="feature-item">
                <h2>✓ Campaign Management</h2>
                <p>Create, schedule, and send professional email campaigns with an intuitive editor.</p>
                <ul>
                    <li>Drag-and-drop editor</li>
                    <li>Pre-built templates</li>
                    <li>Scheduled sending</li>
                    <li>A/B testing</li>
                </ul>
            </div>

            <div class="feature-item">
                <h2>✓ Automation Workflows</h2>
                <p>Set up automated email sequences triggered by subscriber actions.</p>
                <ul>
                    <li>Subscriber segmentation</li>
                    <li>Behavioral triggers</li>
                    <li>Workflow automation</li>
                    <li>Personalization tokens</li>
                </ul>
            </div>

            <div class="feature-item">
                <h2>✓ Advanced Analytics</h2>
                <p>Track opens, clicks, bounces, and conversions with real-time dashboards.</p>
                <ul>
                    <li>Open and click tracking</li>
                    <li>Bounce management</li>
                    <li>Complaint tracking</li>
                    <li>Custom reports</li>
                </ul>
            </div>

            <div class="feature-item">
                <h2>✓ Compliance & Privacy</h2>
                <p>Built with GDPR, CAN-SPAM, and CASL compliance in mind.</p>
                <ul>
                    <li>Double opt-in support</li>
                    <li>Preference management</li>
                    <li>Unsubscribe handling</li>
                    <li>Compliance monitoring</li>
                </ul>
            </div>
        </div>
    </section>

    <section class="cta-section">
        <div class="container">
            <h2>Ready to get started?</h2>
            <a href="signup.html" class="btn-primary">Create Your Free Account</a>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2026 ${domain}. All rights reserved.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`;
}

function generateSignupPage(domain, companyName, esp, espContent) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign Up - ${domain}</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <nav class="navbar">
        <div class="container">
            <a href="index.html" class="nav-brand">${companyName}</a>
            <ul class="nav-menu">
                <li><a href="index.html">Home</a></li>
                <li><a href="features.html">Features</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="privacy.html">Privacy</a></li>
            </ul>
        </div>
    </nav>

    <section class="signup-section">
        <div class="container">
            <div class="signup-form">
                <h1>Create Your Account</h1>
                <p>Start sending permission-based emails today.</p>

                <form>
                    <div class="form-group">
                        <label for="email">Email Address *</label>
                        <input type="email" id="email" name="email" placeholder="you@company.com" required>
                    </div>

                    <div class="form-group">
                        <label for="company">Company Name *</label>
                        <input type="text" id="company" name="company" placeholder="Your Company" required>
                    </div>

                    <div class="form-group">
                        <label class="checkbox-label">
                            <input type="checkbox" name="terms" required>
                            I agree to the <a href="terms.html">Terms of Service</a> and <a href="privacy.html">Privacy Policy</a> *
                        </label>
                    </div>

                    <div class="form-group">
                        <label class="checkbox-label">
                            <input type="checkbox" name="marketing">
                            I would like to receive product updates and promotional emails. I can unsubscribe at any time.
                        </label>
                    </div>

                    <div style="background: #f3f4f6; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1.5rem; font-size: 0.875rem;">
                        <p>By signing up, you agree to receive a verification email. We will only send you emails you have explicitly requested. You can manage your preferences or unsubscribe anytime from our <a href="unsubscribe.html">unsubscribe page</a>.</p>
                    </div>

                    <button type="submit" class="btn-primary" style="width: 100%; padding: 0.75rem;">Create Account</button>
                </form>

                <p style="text-align: center; margin-top: 1.5rem;">
                    Already have an account? <a href="index.html">Sign in</a>
                </p>
            </div>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2026 ${domain}. All rights reserved.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`;
}

function generatePrivacyPage(domain, companyName, esp, espContent) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Privacy Policy - ${domain}</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <nav class="navbar">
        <div class="container">
            <a href="index.html" class="nav-brand">${companyName}</a>
            <ul class="nav-menu">
                <li><a href="index.html">Home</a></li>
                <li><a href="features.html">Features</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="privacy.html" class="active">Privacy</a></li>
            </ul>
        </div>
    </nav>

    <section class="content-section">
        <div class="container">
            <h1>Privacy Policy</h1>
            <p><em>Last updated: May 2026</em></p>

            <h2>1. Introduction</h2>
            <p>${companyName} is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information.</p>

            <h2>2. Information We Collect</h2>
            <ul>
                <li>Email address and name when you create an account</li>
                <li>Company information and contact details</li>
                <li>Email content and subscriber data you upload</li>
                <li>Communication preferences and marketing consent</li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <ul>
                <li>Provide and maintain our email marketing services</li>
                <li>Process your account registration</li>
                <li>Send transactional emails (account verification, password reset)</li>
                <li>Send marketing communications (only if you opted in)</li>
                <li>Improve our platform</li>
            </ul>

            <h2>4. Email Marketing Consent</h2>
            <p>${espContent.privacyNote}</p>
            <p>We only send marketing emails to users who have explicitly opted in. You can manage your preferences or unsubscribe anytime by visiting our <a href="unsubscribe.html">unsubscribe page</a>.</p>

            <h2>5. Data Security</h2>
            <p>We implement appropriate technical and organizational measures to protect your personal information.</p>

            <h2>6. Your Rights</h2>
            <ul>
                <li>Right to access your personal information</li>
                <li>Right to correct inaccurate information</li>
                <li>Right to delete your information</li>
                <li>Right to opt out of marketing communications</li>
            </ul>

            <h2>7. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please <a href="contact.html">contact us</a>.</p>

            <h2>8. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page.</p>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2026 ${domain}. All rights reserved.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`;
}

function generateTermsPage(domain, companyName, esp) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Terms of Service - ${domain}</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <nav class="navbar">
        <div class="container">
            <a href="index.html" class="nav-brand">${companyName}</a>
            <ul class="nav-menu">
                <li><a href="index.html">Home</a></li>
                <li><a href="features.html">Features</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="privacy.html">Privacy</a></li>
            </ul>
        </div>
    </nav>

    <section class="content-section">
        <div class="container">
            <h1>Terms of Service</h1>
            <p><em>Last updated: May 2026</em></p>

            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using this website and services, you accept and agree to be bound by these terms.</p>

            <h2>2. Use License</h2>
            <p>Permission is granted to temporarily download materials for personal, non-commercial viewing only.</p>

            <h2>3. Acceptable Use Policy</h2>
            <p>Users agree not to:</p>
            <ul>
                <li>Send unsolicited bulk email or spam</li>
                <li>Send emails to addresses obtained without explicit consent</li>
                <li>Use purchased, rented, or scraped email lists</li>
                <li>Violate CAN-SPAM, GDPR, CASL, or other email laws</li>
                <li>Engage in unlawful or fraudulent activity</li>
            </ul>

            <h2>4. Account Termination</h2>
            <p>We reserve the right to terminate or suspend your account immediately for any reason, including breach of these terms.</p>

            <h2>5. Disclaimer</h2>
            <p>The materials on this website are provided on an 'as is' basis. We make no warranties, expressed or implied.</p>

            <h2>6. Limitation of Liability</h2>
            <p>In no event shall ${companyName} be liable for any damages arising out of the use or inability to use the materials.</p>

            <h2>7. Governing Law</h2>
            <p>These terms are governed by applicable law.</p>

            <h2>8. Contact Information</h2>
            <p>For questions about these Terms of Service, please <a href="contact.html">contact us</a>.</p>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2026 ${domain}. All rights reserved.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`;
}

function generateContactPage(domain, companyName) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact - ${domain}</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <nav class="navbar">
        <div class="container">
            <a href="index.html" class="nav-brand">${companyName}</a>
            <ul class="nav-menu">
                <li><a href="index.html">Home</a></li>
                <li><a href="features.html">Features</a></li>
                <li><a href="contact.html" class="active">Contact</a></li>
                <li><a href="privacy.html">Privacy</a></li>
            </ul>
        </div>
    </nav>

    <section class="content-section">
        <div class="container">
            <h1>Get in Touch</h1>
            <p>Have questions? We'd love to hear from you.</p>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 2rem;">
                <div>
                    <h3>Contact Information</h3>
                    <p><strong>Email:</strong> support@${domain}</p>
                    <p><strong>Response Time:</strong> We typically respond within 24 business hours.</p>
                </div>

                <form>
                    <div class="form-group">
                        <label for="name">Name *</label>
                        <input type="text" id="name" name="name" required>
                    </div>

                    <div class="form-group">
                        <label for="contact-email">Email *</label>
                        <input type="email" id="contact-email" name="email" required>
                    </div>

                    <div class="form-group">
                        <label for="message">Message *</label>
                        <textarea id="message" name="message" required></textarea>
                    </div>

                    <button type="submit" class="btn-primary">Send Message</button>
                </form>
            </div>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2026 ${domain}. All rights reserved.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`;
}

function generateUnsubscribePage(domain, companyName) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Unsubscribe - ${domain}</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <nav class="navbar">
        <div class="container">
            <a href="index.html" class="nav-brand">${companyName}</a>
            <ul class="nav-menu">
                <li><a href="index.html">Home</a></li>
                <li><a href="features.html">Features</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="privacy.html">Privacy</a></li>
            </ul>
        </div>
    </nav>

    <section class="content-section">
        <div class="container">
            <h1>Manage Your Preferences</h1>
            <p>We're sorry to see you go. You can unsubscribe from our mailing list below.</p>

            <form style="max-width: 400px; margin: 2rem auto;">
                <div class="form-group">
                    <label for="unsub-email">Email Address *</label>
                    <input type="email" id="unsub-email" name="email" placeholder="you@email.com" required>
                </div>

                <div style="background: #f3f4f6; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1.5rem; font-size: 0.875rem;">
                    <p>By unsubscribing, you will be removed from our marketing email list. You will no longer receive promotional emails or newsletters. However, we may still send transactional emails related to your account.</p>
                </div>

                <button type="submit" class="btn-primary" style="width: 100%; padding: 0.75rem;">Unsubscribe</button>
            </form>

            <div style="background: #f9fafb; padding: 2rem; border-radius: 0.5rem; text-align: center; margin-top: 2rem;">
                <h3>Prefer to stay connected?</h3>
                <p>Instead of unsubscribing, you can manage your email preferences to receive only the content you care about.</p>
                <a href="contact.html" class="btn-secondary">Manage Preferences</a>
            </div>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2026 ${domain}. All rights reserved.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`;
}
