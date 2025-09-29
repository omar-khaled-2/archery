import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  RotateCcw,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function ReturnsPage() {
  const returnReasons = [
    { reason: "Defective/Damaged", eligible: true, timeframe: "30 days" },
    { reason: "Wrong Item Sent", eligible: true, timeframe: "30 days" },
    { reason: "Not as Described", eligible: true, timeframe: "30 days" },
    {
      reason: "Changed Mind",
      eligible: true,
      timeframe: "30 days",
      condition: "Unused condition",
    },
    {
      reason: "Size/Fit Issues",
      eligible: true,
      timeframe: "30 days",
      condition: "Unused condition",
    },
    { reason: "Better Price Found", eligible: false, timeframe: "N/A" },
  ];

  const returnProcess = [
    {
      step: 1,
      title: "Initiate Return",
      description: "Contact us or use your account to start a return request",
      icon: RotateCcw,
    },
    {
      step: 2,
      title: "Get Authorization",
      description:
        "Receive your Return Authorization (RA) number and instructions",
      icon: Shield,
    },
    {
      step: 3,
      title: "Package & Ship",
      description: "Securely package the item and ship using provided label",
      icon: Clock,
    },
    {
      step: 4,
      title: "Processing",
      description: "We inspect the item and process your refund or exchange",
      icon: CheckCircle,
    },
  ];

  return (
    <div >


      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Returns & Exchanges</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We want you to be completely satisfied with your purchase. Our
            hassle-free return policy makes it easy to return or exchange items.
          </p>
        </div>

        {/* Return Policy Overview */}
        <div className="bg-primary text-primary-foreground rounded-lg p-8 mb-12 text-center">
          <h2 className="text-3xl font-bold mb-4">30-Day Return Policy</h2>
          <p className="text-lg opacity-90 mb-6">
            Return most items within 30 days of delivery for a full refund or
            exchange.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/contact">Start a Return</Link>
          </Button>
        </div>

        {/* Return Process */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">
            How Returns Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {returnProcess.map((step, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-primary mb-2">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Return Eligibility */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8">Return Eligibility</h2>
          <Card>
            <CardHeader>
              <CardTitle>What Can Be Returned?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {returnReasons.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      {item.eligible ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                      <div>
                        <span className="font-medium">{item.reason}</span>
                        {item.condition && (
                          <p className="text-sm text-muted-foreground">
                            {item.condition}
                          </p>
                        )}
                      </div>
                    </div>
                    <Badge variant={item.eligible ? "default" : "destructive"}>
                      {item.timeframe}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Return Conditions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Returnable Items
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Bows & Equipment</h4>
                <p className="text-muted-foreground">
                  Must be in original condition with all accessories and
                  packaging.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Arrows</h4>
                <p className="text-muted-foreground">
                  Unused arrows in original packaging can be returned.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Accessories</h4>
                <p className="text-muted-foreground">
                  Arm guards, quivers, and other accessories in unused
                  condition.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Targets</h4>
                <p className="text-muted-foreground">
                  Unused targets and stands in original packaging.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-500" />
                Non-Returnable Items
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Custom Items</h4>
                <p className="text-muted-foreground">
                  Personalized or custom-made items cannot be returned unless
                  defective.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Used Arrows</h4>
                <p className="text-muted-foreground">
                  Arrows that have been shot cannot be returned for safety
                  reasons.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Consumables</h4>
                <p className="text-muted-foreground">
                  Wax, adhesives, and other consumable products once opened.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Final Sale Items</h4>
                <p className="text-muted-foreground">
                  Items marked as final sale or clearance.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Refund Information */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8">Refunds & Processing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Refund Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Refunds are processed within 3-5 business days after we
                  receive and inspect your return.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Refund Method</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Refunds are issued to the original payment method used for the
                  purchase.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Return Shipping</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We provide prepaid return labels for defective items. Customer
                  pays return shipping for other reasons.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Exchange Information */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Exchanges</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Size/Model Exchanges</h4>
              <p className="text-muted-foreground">
                Need a different size or model? We&apos;ll help you exchange
                your item for the right one. Price differences may apply.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Defective Item Exchanges</h4>
              <p className="text-muted-foreground">
                Defective items can be exchanged for the same model at no
                additional cost, including free return shipping.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Out of Stock Items</h4>
              <p className="text-muted-foreground">
                If the item you want to exchange for is out of stock, we&apos;ll
                offer a full refund or place you on a waiting list.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Need Help with a Return?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Our customer service team is here to help make your return process
              as smooth as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild>
                <Link href="/contact">Contact Support</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/account">Check Order Status</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
