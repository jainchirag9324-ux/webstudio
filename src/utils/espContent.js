export const getESPContent = (esp) => {
  const espData = {
    mailgun: {
      name: 'Mailgun',
      compliance: 'Mailgun Compliance',
      requirements: [
        'Permission-based sending only',
        'Valid privacy policy',
        'Unsubscribe mechanism',
        'Bounce and complaint handling'
      ]
    },
    sendgrid: {
      name: 'SendGrid',
      compliance: 'SendGrid Compliance',
      requirements: [
        'Double opt-in recommended',
        'Clear sender identification',
        'Unsubscribe link in every email',
        'Bounce and complaint management'
      ]
    },
    sparkpost: {
      name: 'SparkPost',
      compliance: 'SparkPost Compliance',
      requirements: [
        'Explicit consent required',
        'Privacy policy',
        'Unsubscribe functionality',
        'Complaint handling'
      ]
    },
    brevo: {
      name: 'Brevo',
      compliance: 'Brevo Compliance',
      requirements: [
        'GDPR compliant',
        'Opt-in consent',
        'Privacy policy',
        'Unsubscribe option'
      ]
    },
    mailjet: {
      name: 'Mailjet',
      compliance: 'Mailjet Compliance',
      requirements: [
        'Permission-based lists',
        'Privacy policy',
        'Unsubscribe link',
        'Bounce management'
      ]
    },
    elasticemail: {
      name: 'Elastic Email',
      compliance: 'Elastic Email Compliance',
      requirements: [
        'Valid sender information',
        'Privacy policy',
        'Unsubscribe mechanism',
        'Complaint handling'
      ]
    },
    mailerlite: {
      name: 'MailerLite',
      compliance: 'MailerLite Compliance',
      requirements: [
        'Double opt-in support',
        'Privacy policy',
        'Unsubscribe functionality',
        'GDPR compliance'
      ]
    },
    moosend: {
      name: 'Moosend',
      compliance: 'Moosend Compliance',
      requirements: [
        'Explicit consent',
        'Privacy policy',
        'Unsubscribe option',
        'Domain verification'
      ]
    },
    smtp2go: {
      name: 'SMTP2GO',
      compliance: 'SMTP2GO Compliance',
      requirements: [
        'Permission-based sending',
        'Privacy policy',
        'Unsubscribe link',
        'Account review process'
      ]
    },
    socketlabs: {
      name: 'SocketLabs',
      compliance: 'SocketLabs Compliance',
      requirements: [
        'Consent verification',
        'Privacy policy',
        'Unsubscribe mechanism',
        'Bounce handling'
      ]
    },
    amazonsses: {
      name: 'Amazon SES',
      compliance: 'Amazon SES Compliance',
      requirements: [
        'Sandbox to production request',
        'Website URL required',
        'Bounce/complaint handling',
        'Email type disclosure'
      ]
    }
  };

  return espData[esp] || espData.mailgun;
};

export const getESPSpecificContent = (esp, businessType) => {
  const espSpecific = {
    mailgun: {
      privacyNote: 'This website uses Mailgun for email delivery. We are committed to Mailgun\'s acceptable use policy and only send emails to subscribers who have explicitly opted in.',
      termsNote: 'By using our services, you agree that we will only send emails through Mailgun to subscribers who have given explicit permission.'
    },
    sendgrid: {
      privacyNote: 'This website uses SendGrid for email marketing. We comply with SendGrid\'s sending requirements and only send to opted-in subscribers.',
      termsNote: 'We adhere to SendGrid\'s policies and maintain proper list hygiene with bounce and complaint management.'
    },
    sparkpost: {
      privacyNote: 'This website uses SparkPost for email delivery. We follow SparkPost\'s compliance guidelines for permission-based sending.',
      termsNote: 'All emails sent through SparkPost are from subscribers who have explicitly consented to receive communications.'
    },
    brevo: {
      privacyNote: 'This website uses Brevo for email campaigns. We are GDPR compliant and only send to subscribers with explicit consent.',
      termsNote: 'We maintain compliance with Brevo\'s anti-spam policy and GDPR regulations.'
    },
    mailjet: {
      privacyNote: 'This website uses Mailjet for email delivery. All subscribers have explicitly opted in to receive communications.',
      termsNote: 'We comply with Mailjet\'s sending policy and maintain proper subscriber consent records.'
    },
    elasticemail: {
      privacyNote: 'This website uses Elastic Email for email services. We send only to subscribers with valid consent.',
      termsNote: 'We follow Elastic Email\'s anti-spam policy and maintain subscriber preferences.'
    },
    mailerlite: {
      privacyNote: 'This website uses MailerLite for email marketing. We support double opt-in and maintain GDPR compliance.',
      termsNote: 'All subscribers have explicitly consented to receive emails from us.'
    },
    moosend: {
      privacyNote: 'This website uses Moosend for email campaigns. We require explicit consent for all communications.',
      termsNote: 'We comply with Moosend\'s acceptable use policy and maintain subscriber consent records.'
    },
    smtp2go: {
      privacyNote: 'This website uses SMTP2GO for email delivery. We are committed to permission-based sending.',
      termsNote: 'All emails are sent only to subscribers who have explicitly opted in.'
    },
    socketlabs: {
      privacyNote: 'This website uses SocketLabs for email services. We verify consent before sending any communications.',
      termsNote: 'We maintain compliance with SocketLabs\' sending policies and subscriber consent requirements.'
    },
    amazonsses: {
      privacyNote: 'This website uses Amazon SES for email delivery. We handle bounces and complaints properly.',
      termsNote: 'We comply with Amazon SES requirements and only send transactional and marketing emails to opted-in subscribers.'
    }
  };

  return espSpecific[esp] || espSpecific.mailgun;
};
