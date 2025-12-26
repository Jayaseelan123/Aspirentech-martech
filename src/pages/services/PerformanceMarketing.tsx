import { useState } from "react";
import { PopupModal } from "react-calendly";
import {
  ArrowRight,
  Target,
  BarChart3,
  DollarSign,
  Zap,
  TrendingUp,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router-dom";

const PerformanceMarketing = () => {
  const [open, setOpen] = useState(false);

  const metrics = [
    { value: "300%", label: "Average ROI Increase" },
    { value: "85%", label: "Cost Reduction" },
    { value: "250%", label: "Lead Generation Boost" },
    { value: "95%", label: "Client Satisfaction" },
  ];

  const services = [
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "PPC Advertising",
      description:
        "Strategic pay-per-click campaigns that maximize your advertising spend and drive qualified traffic",
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-primary" />,
      title: "Conversion Optimization",
      description:
        "Optimize every touchpoint to increase conversion rates and maximize revenue from existing traffic",
    },
    {
      icon: <DollarSign className="h-8 w-8 text-primary" />,
      title: "ROI Tracking",
      description:
        "Advanced attribution modeling and analytics to track every dollar spent and revenue generated",
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: "Growth Hacking",
      description:
        "Innovative strategies and rapid testing to identify high-impact growth opportunities",
    },
  ];

  const benefits = [
    "Measurable results with clear ROI tracking",
    "Reduced customer acquisition costs",
    "Faster time to market and results",
    "Data-driven decision making",
    "Scalable marketing campaigns",
    "Real-time optimization and adjustments",
  ];

  const platforms = [
    "Google Ads",
    "Facebook Ads",
    "LinkedIn Ads",
    "Microsoft Ads",
    "Amazon Ads",
    "TikTok Ads",
  ];

  return (
    <div className="min-h-screen">
      {/* Calendly Modal */}
      <PopupModal
        url="https://calendly.com/salmanabs1512/30min"
        onModalClose={() => setOpen(false)}
        open={open}
        rootElement={document.getElementById("root")!}
      />

      {/* Hero Section */}
      <section className="bg-gradient-primary py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Performance Marketing That Delivers
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Drive measurable results with data-driven performance marketing
            strategies. Every campaign is optimized for maximum ROI and
            sustainable growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Get Performance Audit → Contact */}
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="font-semibold">
                Get Performance Audit
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            {/* Book Demo → Calendly */}
          
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-16 px-4 bg-background">
        <div className="flex justify-center">
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-6 leading-[1.28]">
            Our Performance in{" "}
            <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
              Marketing
            </span>
          </h2>
        </div>
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <Card
                key={index}
                className="text-center bg-gradient-card border-0 shadow-card text-black"
              >
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold mb-2">{metric.value}</div>
                  <div className="opacity-90">{metric.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Performance Marketing Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive performance marketing solutions designed to maximize
              your return on investment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-gradient-card border-0 shadow-card hover:shadow-glow transition-all duration-300"
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Multi-Platform Expertise
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              We optimize campaigns across all major advertising platforms for
              maximum reach and efficiency
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {platforms.map((platform, index) => (
                <div
                  key={index}
                  className="px-6 py-3 bg-gradient-card rounded-full text-black font-medium"
                >
                  {platform}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Performance Marketing Works
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Performance marketing focuses on measurable outcomes, ensuring
                every marketing dollar contributes to your bottom line with
                transparent tracking and optimization.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-4 bg-gradient-card rounded-lg hover:shadow-glow transition-all"
                  >
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-primary rounded-2xl p-8 text-white hover:shadow-glow transition-all">
                <Zap className="h-12 w-12 mb-6" />
                <h3 className="text-2xl font-bold mb-4">
                  Accelerate Your Growth
                </h3>
                <p className="mb-6 opacity-90">
                  Get a custom performance marketing strategy that delivers
                  measurable results from day one.
                </p>
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full"
                  onClick={() => setOpen(true)}
                >
                  Book Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-background text-center">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Maximize Your Marketing ROI?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Let's create performance marketing campaigns that deliver measurable
            results and drive sustainable growth.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-gradient-primary hover:shadow-glow font-semibold text-white inline-flex items-center justify-center"
            >
              Get Performance Audit
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PerformanceMarketing;
