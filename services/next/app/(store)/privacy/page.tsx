import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground">
              Last updated: December 15, 2024
            </p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Information We Collect</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Personal Information</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    We collect information you provide directly to us, such as
                    when you create an account, make a purchase, subscribe to
                    our newsletter, or contact us. This may include your name,
                    email address, phone number, shipping address, billing
                    address, and payment information.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">
                    Automatically Collected Information
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    When you visit our website, we automatically collect certain
                    information about your device, including information about
                    your web browser, IP address, time zone, and some of the
                    cookies that are installed on your device. We also collect
                    information about your browsing behavior and purchase
                    history.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">
                    Cookies and Tracking Technologies
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    We use cookies and similar tracking technologies to track
                    activity on our website and store certain information. These
                    technologies help us provide you with a personalized
                    experience and improve our services.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>How We Use Your Information</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Process and fulfill your orders</li>
                  <li>• Communicate with you about your orders and account</li>
                  <li>
                    • Send you marketing communications (with your consent)
                  </li>
                  <li>• Improve our website and services</li>
                  <li>• Prevent fraud and enhance security</li>
                  <li>• Comply with legal obligations</li>
                  <li>• Provide customer support</li>
                  <li>• Analyze website usage and trends</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Information Sharing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We do not sell, trade, or otherwise transfer your personal
                  information to third parties without your consent, except in
                  the following circumstances:
                </p>

                <div>
                  <h3 className="font-semibold mb-2">Service Providers</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    We may share your information with trusted third-party
                    service providers who assist us in operating our website,
                    conducting our business, or serving you, such as payment
                    processors, shipping companies, and email service providers.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Legal Requirements</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    We may disclose your information when required by law or to
                    protect our rights, property, or safety, or that of others.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Security</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We implement appropriate technical and organizational security
                  measures to protect your personal information against
                  unauthorized access, alteration, disclosure, or destruction.
                  However, no method of transmission over the internet or
                  electronic storage is 100% secure, so we cannot guarantee
                  absolute security.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Rights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Depending on your location, you may have the following rights
                  regarding your personal information:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    • Access and receive a copy of your personal information
                  </li>
                  <li>• Rectify inaccurate personal information</li>
                  <li>• Request deletion of your personal information</li>
                  <li>
                    • Object to or restrict processing of your personal
                    information
                  </li>
                  <li>• Data portability</li>
                  <li>• Withdraw consent at any time</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Retention</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We retain your personal information for as long as necessary
                  to fulfill the purposes outlined in this privacy policy,
                  unless a longer retention period is required or permitted by
                  law. When we no longer need your personal information, we will
                  securely delete or anonymize it.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Children&apos;s Privacy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our website is not intended for children under the age of 13.
                  We do not knowingly collect personal information from children
                  under 13. If you are a parent or guardian and believe your
                  child has provided us with personal information, please
                  contact us so we can delete such information.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Changes to This Policy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We may update this privacy policy from time to time. We will
                  notify you of any changes by posting the new privacy policy on
                  this page and updating the &quot;Last updated&quot; date. We
                  encourage you to review this privacy policy periodically for
                  any changes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  If you have any questions about this privacy policy or our
                  privacy practices, please contact us:
                </p>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Email:</strong> privacy@archerypro.com
                  </p>
                  <p>
                    <strong>Phone:</strong> 1-800-ARCHERY
                  </p>
                  <p>
                    <strong>Address:</strong> 123 Archery Lane, Precision City,
                    AC 12345
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
