import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Truck,
  Package,
  Clock,
  MapPin,
  Shield,
  CreditCard,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function ShippingPage() {
  const shippingOptions = [
    {
      name: "Standard Shipping",
      time: "5-7 business days",
      cost: "$9.99",
      description: "Reliable ground shipping for most orders",
      icon: Truck,
    },
    {
      name: "Express Shipping",
      time: "2-3 business days",
      cost: "$19.99",
      description: "Faster delivery for urgent orders",
      icon: Package,
    },
    {
      name: "Overnight Shipping",
      time: "1 business day",
      cost: "$39.99",
      description: "Next-day delivery for time-sensitive orders",
      icon: Clock,
    },
  ];

  const internationalZones = [
    { zone: "Canada", time: "7-14 business days", cost: "$24.99" },
    { zone: "Europe", time: "10-21 business days", cost: "$49.99" },
    { zone: "Australia/NZ", time: "14-28 business days", cost: "$59.99" },
    { zone: "Rest of World", time: "14-35 business days", cost: "$69.99" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Shipping Information</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Fast, reliable shipping to get your archery equipment to you quickly
            and safely.
          </p>
        </div>

        {/* Free Shipping Banner */}
        <div className="bg-primary text-primary-foreground rounded-lg p-6 mb-12 text-center">
          <h2 className="text-2xl font-bold mb-2">
            Free Shipping on Orders Over $100!
          </h2>
          <p className="text-lg opacity-90">
            Enjoy complimentary standard shipping on all qualifying orders
            within the continental US.
          </p>
        </div>

        {/* Domestic Shipping Options */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8">Domestic Shipping (US)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shippingOptions.map((option, index) => (
              <Card key={index} className="relative">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <option.icon className="w-6 h-6 text-primary" />
                    <CardTitle className="text-xl">{option.name}</CardTitle>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{option.time}</Badge>
                    <span className="text-2xl font-bold text-primary">
                      {option.cost}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{option.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* International Shipping */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8">International Shipping</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Shipping Zones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {internationalZones.map((zone, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-3 border-b last:border-0"
                  >
                    <div>
                      <h4 className="font-semibold">{zone.zone}</h4>
                      <p className="text-sm text-muted-foreground">
                        {zone.time}
                      </p>
                    </div>
                    <span className="text-lg font-bold text-primary">
                      {zone.cost}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> International orders may be subject to
                  customs duties and taxes imposed by the destination country.
                  These charges are the responsibility of the recipient.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Processing & Handling */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Processing Time
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Standard Items</h4>
                <p className="text-muted-foreground">
                  Most in-stock items ship within 1-2 business days.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Custom Orders</h4>
                <p className="text-muted-foreground">
                  Custom or made-to-order items may take 2-4 weeks depending on
                  specifications.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Backorders</h4>
                <p className="text-muted-foreground">
                  Items on backorder will ship as soon as they become available.
                  We&apos;ll notify you of any delays.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Packaging & Protection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Secure Packaging</h4>
                <p className="text-muted-foreground">
                  All items are carefully packaged with protective materials to
                  ensure safe delivery.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Fragile Items</h4>
                <p className="text-muted-foreground">
                  Bows and delicate equipment receive extra padding and
                  reinforced packaging.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Tracking Included</h4>
                <p className="text-muted-foreground">
                  All shipments include tracking information so you can monitor
                  your order&apos;s progress.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Shipping Restrictions */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Shipping Restrictions & Important Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Address Requirements</h4>
              <p className="text-muted-foreground">
                We ship to residential and commercial addresses. PO Boxes are
                accepted for smaller items only.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Hazardous Materials</h4>
              <p className="text-muted-foreground">
                Some adhesives and maintenance products may have shipping
                restrictions and can only be shipped via ground service.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Large Items</h4>
              <p className="text-muted-foreground">
                Oversized items like target stands may require freight shipping.
                Additional charges and extended delivery times may apply.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Weather Delays</h4>
              <p className="text-muted-foreground">
                Severe weather conditions may cause shipping delays. We&apos;ll
                keep you informed of any significant delays.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Order Tracking */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Order Tracking & Support
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Track Your Order</h4>
              <p className="text-muted-foreground">
                Once your order ships, you&apos;ll receive a tracking number via
                email. You can also track your order by logging into your
                account.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Delivery Issues</h4>
              <p className="text-muted-foreground">
                If you experience any delivery issues, please contact our
                customer service team immediately. We&apos;ll work with the
                carrier to resolve any problems.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Signature Required</h4>
              <p className="text-muted-foreground">
                High-value orders (over $500) may require a signature upon
                delivery for security purposes.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
