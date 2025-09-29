import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Award, Users, Truck, Shield, Heart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  const stats = [
    { label: "Years in Business", value: "15+" },
    { label: "Happy Customers", value: "50K+" },
    { label: "Products Sold", value: "200K+" },
    { label: "Expert Staff", value: "25+" },
  ];

  const values = [
    {
      icon: Target,
      title: "Precision",
      description:
        "We believe in the pursuit of accuracy and excellence in every product we offer.",
    },
    {
      icon: Award,
      title: "Quality",
      description:
        "Only the finest materials and craftsmanship meet our standards for archery equipment.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Building a supportive community of archers from beginners to professionals.",
    },
    {
      icon: Heart,
      title: "Passion",
      description:
        "Our love for archery drives everything we do, from product selection to customer service.",
    },
  ];

  const team = [
    {
      name: "Omar Elsetouhy",
      role: "Founder & CEO",
      experience: "Olympic archer with 20+ years experience",
      image: "/professional-woman-archer-ceo.jpg",
    },
  ];

  return (
    <>
      <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Est. 2009</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Dedicated to Archery Excellence
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              For over 15 years, ArcheryPro has been the trusted partner for
              archers worldwide, providing premium equipment and expert guidance
              to help you hit your mark every time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/products">Shop Now</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  ArcheryPro was born from a simple belief: every archer
                  deserves access to the finest equipment and expert guidance.
                  Founded in 2009 by Olympic archer Sarah Johnson, we started as
                  a small shop with a big vision.
                </p>
                <p>
                  What began as a passion project has grown into one of the most
                  trusted names in archery. We&apos;ve helped thousands of
                  archers—from weekend enthusiasts to Olympic competitors—find
                  their perfect equipment and achieve their goals.
                </p>
                <p>
                  Today, we continue to uphold the same principles that guided
                  us from day one: uncompromising quality, expert knowledge, and
                  genuine care for the archery community.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/archery-shop-history-vintage-equipment.jpg"
                alt="ArcheryPro history"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do and shape our
              commitment to the archery community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our passionate team of archery experts is here to help you succeed
              in your archery journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">
                    {member.experience}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose ArcheryPro?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <Truck className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Fast & Free Shipping
                </h3>
                <p className="text-muted-foreground">
                  Free shipping on orders over $100. Most orders ship within 24
                  hours.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-2">Expert Support</h3>
                <p className="text-muted-foreground">
                  Our team of certified archery experts is here to help you make
                  the right choice.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Award className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Quality Guarantee
                </h3>
                <p className="text-muted-foreground">
                  We stand behind every product with our comprehensive warranty
                  and return policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Archery Journey?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied customers who trust ArcheryPro for their
            archery needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/products">Browse Products</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/contact">Get Expert Advice</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
