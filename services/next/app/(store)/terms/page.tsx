import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-muted-foreground">
              Last updated: December 15, 2024
            </p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Agreement to Terms</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  By accessing and using ArcheryPro&apos;s website and services,
                  you accept and agree to be bound by the terms and provision of
                  this agreement. If you do not agree to abide by the above,
                  please do not use this service.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Use License</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Permission is granted to temporarily download one copy of the
                  materials on ArcheryPro&apos;s website for personal,
                  non-commercial transitory viewing only. This is the grant of a
                  license, not a transfer of title, and under this license you
                  may not:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                  <li>• Modify or copy the materials</li>
                  <li>
                    • Use the materials for any commercial purpose or for any
                    public display
                  </li>
                  <li>
                    • Attempt to reverse engineer any software contained on the
                    website
                  </li>
                  <li>
                    • Remove any copyright or other proprietary notations from
                    the materials
                  </li>
                </ul>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  This license shall automatically terminate if you violate any
                  of these restrictions and may be terminated by ArcheryPro at
                  any time.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Product Information and Pricing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We strive to provide accurate product descriptions and pricing
                  information. However, we do not warrant that product
                  descriptions, pricing, or other content is accurate, complete,
                  reliable, current, or error-free.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We reserve the right to correct any errors, inaccuracies, or
                  omissions and to change or update information at any time
                  without prior notice. In the event of a pricing error, we
                  reserve the right to cancel any orders placed at the incorrect
                  price.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Orders and Payment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Order Acceptance</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    All orders are subject to acceptance by ArcheryPro. We
                    reserve the right to refuse or cancel any order for any
                    reason, including but not limited to product availability,
                    errors in product or pricing information, or suspected
                    fraudulent activity.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Payment Terms</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Payment is due at the time of purchase. We accept major
                    credit cards, debit cards, and PayPal. By providing payment
                    information, you represent and warrant that you are
                    authorized to use the payment method.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Age Restrictions</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    You must be at least 18 years old to purchase archery
                    equipment from our website. Some products may have
                    additional age restrictions as required by law.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Shipping and Delivery</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  We will make every effort to ship your order within the
                  timeframe specified. However, delivery dates are estimates and
                  we are not responsible for delays caused by shipping carriers,
                  weather conditions, or other circumstances beyond our control.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Risk of loss and title for items purchased pass to you upon
                  delivery to the shipping carrier. We are not responsible for
                  lost, stolen, or damaged packages once they have been
                  delivered to the address you provided.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Returns and Refunds</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  We want you to be completely satisfied with your purchase. If
                  you are not satisfied, you may return most items within 30
                  days of delivery for a full refund, subject to our return
                  policy conditions.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Items must be returned in their original condition, unused,
                  and in original packaging. Some items may not be eligible for
                  return due to safety or hygiene reasons. Please refer to our
                  detailed return policy for complete terms and conditions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Safety and Proper Use</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Archery equipment can be dangerous if not used properly. By
                  purchasing archery equipment from us, you acknowledge that you
                  understand the risks involved and agree to use all products
                  safely and in accordance with manufacturer instructions.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  You are responsible for complying with all local, state, and
                  federal laws regarding the purchase, possession, and use of
                  archery equipment. We recommend proper training and
                  supervision, especially for beginners.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Limitation of Liability</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  In no event shall ArcheryPro or its suppliers be liable for
                  any damages (including, without limitation, damages for loss
                  of data or profit, or due to business interruption) arising
                  out of the use or inability to use the materials on
                  ArcheryPro&apos;s website, even if ArcheryPro or an authorized
                  representative has been notified orally or in writing of the
                  possibility of such damage. Because some jurisdictions do not
                  allow limitations on implied warranties, or limitations of
                  liability for consequential or incidental damages, these
                  limitations may not apply to you.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Privacy Policy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Your privacy is important to us. Please review our Privacy
                  Policy, which also governs your use of the website, to
                  understand our practices regarding the collection and use of
                  your personal information.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Modifications</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  ArcheryPro may revise these terms of service at any time
                  without notice. By using this website, you are agreeing to be
                  bound by the then current version of these terms of service.
                  We encourage you to periodically review these terms.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Governing Law</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  These terms and conditions are governed by and construed in
                  accordance with the laws of the United States and you
                  irrevocably submit to the exclusive jurisdiction of the courts
                  in that state or location.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  If you have any questions about these Terms of Service, please
                  contact us:
                </p>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Email:</strong> legal@archerypro.com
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
