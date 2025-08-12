import React from 'react';
import { Shield, Eye, Database, Lock, Phone, Mail } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-600 p-3 rounded-full">
                <Shield className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-gray-600">
              Last updated: January 1, 2025
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Eye className="h-6 w-6 mr-3 text-blue-600" />
                Information We Collect
              </h2>
              <div className="prose max-w-none text-gray-600">
                <p className="mb-4">
                  Home Magnet ("we," "our," or "us") is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, and protect your personal information 
                  when you visit our website or use our services.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Personal identification information (Name, email address, phone number)</li>
                  <li>Property preferences and search history</li>
                  <li>Communication records and inquiries</li>
                  <li>Technical information (IP address, browser type, device information)</li>
                  <li>Usage data and website analytics</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Database className="h-6 w-6 mr-3 text-blue-600" />
                How We Use Your Information
              </h2>
              <div className="prose max-w-none text-gray-600">
                <p className="mb-4">
                  We use the collected information for the following purposes:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To provide and improve our real estate services</li>
                  <li>To communicate with you about properties and services</li>
                  <li>To send you updates about new projects and opportunities</li>
                  <li>To analyze and improve our website performance</li>
                  <li>To comply with legal requirements and regulations</li>
                  <li>To protect against fraud and unauthorized access</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Lock className="h-6 w-6 mr-3 text-blue-600" />
                Data Protection & Security
              </h2>
              <div className="prose max-w-none text-gray-600">
                <p className="mb-4">
                  We implement appropriate technical and organizational measures to protect your personal data:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>SSL encryption for all data transmission</li>
                  <li>Secure servers and databases with restricted access</li>
                  <li>Regular security audits and updates</li>
                  <li>Employee training on data protection practices</li>
                  <li>Limited access to personal information on a need-to-know basis</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Information Sharing</h2>
              <div className="prose max-w-none text-gray-600">
                <p className="mb-4">
                  We do not sell, trade, or rent your personal information to third parties. 
                  We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>With our developer partners (M3M, BPTP, Smart World, Hero Homes, HCBS) when you express interest in their projects</li>
                  <li>With service providers who assist us in operating our business</li>
                  <li>When required by law or legal process</li>
                  <li>With your explicit consent</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
              <div className="prose max-w-none text-gray-600">
                <p className="mb-4">
                  You have the following rights regarding your personal information:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Right to access your personal data</li>
                  <li>Right to correct inaccurate information</li>
                  <li>Right to delete your personal data</li>
                  <li>Right to restrict processing</li>
                  <li>Right to data portability</li>
                  <li>Right to withdraw consent</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies Policy</h2>
              <div className="prose max-w-none text-gray-600">
                <p className="mb-4">
                  We use cookies and similar technologies to enhance your browsing experience:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Essential cookies for website functionality</li>
                  <li>Analytics cookies to understand user behavior</li>
                  <li>Marketing cookies for personalized content</li>
                  <li>You can manage cookie preferences in your browser settings</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <div className="prose max-w-none text-gray-600">
                <p className="mb-4">
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-gray-600">privacy@homemagnet.com</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-sm text-gray-600">+91 XXX XXX XXXX</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Updates to This Policy</h2>
              <div className="prose max-w-none text-gray-600">
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any changes 
                  by posting the new Privacy Policy on this page and updating the "last updated" date. 
                  We encourage you to review this Privacy Policy periodically for any changes.
                </p>
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-center text-gray-600">
                © 2025 Home Magnet. All rights reserved. Founded by Rishi, Guarav & Himanshu Singh.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;