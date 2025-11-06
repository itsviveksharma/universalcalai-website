
import React from 'react';

const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-gray-800/50 p-8 rounded-lg border border-gray-700 animate-fade-in">
      <h1 className="text-3xl font-bold text-purple-400 mb-6">Privacy Policy</h1>
      <div className="space-y-4 text-gray-300">
        <p><strong>Last Updated:</strong> {new Date().toLocaleDateString()}</p>
        
        <p>Universal Cal Ai ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we handle information in connection with our website and services.</p>

        <h2 className="text-2xl font-semibold text-white pt-4">1. Information We Do Not Collect</h2>
        <p>We do not require user accounts, and we do not collect or store any personal identifiable information (PII) such as your name, email address, or physical address. Your use of the calculator is anonymous.</p>

        <h2 className="text-2xl font-semibold text-white pt-4">2. Information You Provide</h2>
        <p><strong>Calculator Queries:</strong> The text or voice queries you enter to generate a calculator (e.g., "BMI calculator") are sent to the Google Gemini API to process your request. We do not log or store these queries on our servers. Your interaction with the Gemini API is subject to Google's Privacy Policy.</p>
        <p><strong>Contact Form:</strong> If you choose to contact us via our contact form, we will collect the information you provide, such as your name and email address, solely for the purpose of responding to your inquiry. We do not use this information for marketing purposes.</p>
        <p><strong>Voice Input:</strong> If you use the voice input feature, your browser's speech recognition service will process your voice data. This data is handled by your browser and is not stored by us. We only receive the transcribed text.</p>

        <h2 className="text-2xl font-semibold text-white pt-4">3. Cookies and Analytics</h2>
        <p>We use Google Tag Manager to manage analytics and potentially advertising snippets. This may include Google Analytics, which helps us understand how users interact with our site. Google Analytics collects anonymous data such as your device type, browser, and general location to provide aggregated statistics. This helps us improve our service. It does not track your personal identity. For more information, please review the Google Analytics privacy policy.</p>

        <h2 className="text-2xl font-semibold text-white pt-4">4. Third-Party Services</h2>
        <p>Our core functionality relies on the Google Gemini API. We are not responsible for the data practices of Google. We encourage you to review Google's Privacy Policy to understand how they handle data.</p>
        
        <h2 className="text-2xl font-semibold text-white pt-4">5. Data Security</h2>
        <p>We take reasonable measures to protect the information transmitted through our website, including using HTTPS encryption. However, no internet transmission is ever 100% secure.</p>

        <h2 className="text-2xl font-semibold text-white pt-4">6. Children's Privacy</h2>
        <p>Our service is not directed to individuals under the age of 13. We do not knowingly collect personal information from children.</p>

        <h2 className="text-2xl font-semibold text-white pt-4">7. Changes to This Policy</h2>
        <p>We may update this Privacy Policy from time to time. The "Last Updated" date at the top of this policy will indicate the latest revision. We encourage you to review this policy periodically.</p>
      </div>
    </div>
  );
};

export default PrivacyPage;
