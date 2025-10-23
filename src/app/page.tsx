import Image from 'next/image';
import Link from 'next/link';
import {
  BrainCircuit,
  Globe,
  Handshake,
  Network,
  Rocket,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Header } from '@/components/common/header';
import { Footer } from '@/components/common/footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');
  const featureImage1 = PlaceHolderImages.find((img) => img.id === 'feature1');
  const featureImage2 = PlaceHolderImages.find((img) => img.id === 'feature2');
  const featureImage3 = PlaceHolderImages.find((img) => img.id === 'feature3');

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section id="home" className="relative w-full py-20 md:py-32 lg:py-40">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Forge Connections, Faster.
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    DiplomacyAI is your intelligent assistant for building
                    meaningful professional relationships. Turn public data into
                    personalized talking points and foster rapport instantly.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/login">Get Started</Link>
                  </Button>
                </div>
              </div>
              <div className="relative h-[300px] w-full overflow-hidden rounded-xl lg:h-auto">
                {heroImage && (
                   <Image
                     alt="Diplomacy"
                     className="object-cover"
                     src={heroImage.imageUrl}
                     data-ai-hint={heroImage.imageHint}
                     fill
                   />
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full bg-secondary py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                  Key Features
                </div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  Intelligent Diplomatic Tools
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From data collection to conversation starters, we provide the
                  tools you need to excel in diplomatic networking.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Network className="text-primary" />
                    Web Scraper
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {featureImage1 &&
                    <div className="relative h-40 w-full overflow-hidden rounded-lg">
                      <Image
                        alt="Web Scraping"
                        className="object-cover"
                        src={featureImage1.imageUrl}
                        data-ai-hint={featureImage1.imageHint}
                        fill
                      />
                    </div>
                  }
                  <p className="text-muted-foreground">
                    Automatically gather key details from public professional
                    profiles like LinkedIn to build a comprehensive view of your
                    contacts.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BrainCircuit className="text-primary" />
                    AI Bio Generator
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {featureImage2 &&
                    <div className="relative h-40 w-full overflow-hidden rounded-lg">
                       <Image
                        alt="AI Generation"
                        className="object-cover"
                        src={featureImage2.imageUrl}
                        data-ai-hint={featureImage2.imageHint}
                        fill
                      />
                    </div>
                  }
                  <p className="text-muted-foreground">
                    Our AI crafts short, natural-sounding biographies that
                    summarize a contact&apos;s professional journey, education, and
                    key achievements.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Handshake className="text-primary" />
                    Rapport Engine
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                {featureImage3 &&
                    <div className="relative h-40 w-full overflow-hidden rounded-lg">
                       <Image
                        alt="Rapport Building"
                        className="object-cover"
                        src={featureImage3.imageUrl}
                        data-ai-hint={featureImage3.imageHint}
                        fill
                      />
                    </div>
                  }
                  <p className="text-muted-foreground">
                    Generate tailored talking points by comparing shared alma
                    maters, industries, interests, and more between you and your
                    contact.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="about" className="w-full py-20 md:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
                About DiplomacyAI
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Founded on the principle that strong relationships are the bedrock
                of successful diplomacy, DiplomacyAI empowers professionals to
                connect on a more human level. We leverage cutting-edge AI to
                provide insights that foster genuine understanding and rapport.
              </p>
            </div>
            <div className="mx-auto flex max-w-sm flex-col gap-2 min-[400px]:flex-row sm:max-w-none justify-center">
              <Button asChild>
                <Link href="/login">Explore the Dashboard</Link>
              </Button>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="w-full border-t bg-secondary py-20 md:py-32"
        >
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Have questions or need support? Reach out to our team.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <form className="flex flex-col gap-4">
                <Input type="text" placeholder="Name" />
                <Input type="email" placeholder="Email" />
                <Textarea placeholder="Message" />
                <Button type="submit">Submit</Button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
