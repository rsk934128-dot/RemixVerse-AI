import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Music, Scissors, Video } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-[100vh]">
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40 text-center">
          <div className="container px-4 md:px-6">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-primary">
                RemixVerse AI
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                এআই-এর শক্তি দিয়ে আপনার মিউজিক এবং ভিডিও রিমিক্স করুন। সেকেন্ডের মধ্যে ম্যাশআপ, অডিও সেপারেশন এবং ভিডিও এডিটিং করুন।
              </p>
              <div className="space-x-4 pt-6">
                <Button asChild size="lg">
                  <Link href="/mashup">শুরু করুন</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-card/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">আপনার সৃজনশীলতাকে প্রকাশ করুন</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  RemixVerse AI আপনাকে প্রফেশনাল মানের কনটেন্ট তৈরি করার জন্য শক্তিশালী টুলস সরবরাহ করে, কোনো অভিজ্ঞতার প্রয়োজন ছাড়াই।
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3">
              <div className="grid gap-2 text-center p-6 rounded-lg border">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                  <Music className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">AI মিউজিক ম্যাশআপ</h3>
                <p className="text-muted-foreground">
                  একাধিক গানকে একত্রিত করে অনন্য ম্যাশআপ তৈরি করুন। AI বিট এবং মেলোডি বিশ্লেষণ করে একটি নিখুঁত মিশ্রণ তৈরি করে।
                </p>
              </div>
              <div className="grid gap-2 text-center p-6 rounded-lg border">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                  <Scissors className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">অডিও সেপারেটর</h3>
                <p className="text-muted-foreground">
                  যেকোনো গান থেকে ভোকাল, মিউজিক এবং বিটস আলাদা করে রিমিক্সিং এর জন্য ব্যবহার করুন।
                </p>
              </div>
              <div className="grid gap-2 text-center p-6 rounded-lg border">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                  <Video className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">অটো ভিডিও এডিটর</h3>
                <p className="text-muted-foreground">
                  আপনার ভিডিও ক্লিপগুলোকে গানের বিটের সাথে অটোমেটিক সিঙ্ক করে একটি ছন্দময় ভিডিও তৈরি করুন।
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                মাত্র ৩টি সহজ ধাপে শুরু করুন
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                আমাদের সহজবোধ্য ইন্টারফেস দিয়ে মিনিটের মধ্যে আপনার কনটেন্ট তৈরি করুন।
              </p>
            </div>
            <div className="mx-auto w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-lg font-bold">1</span>
                    আপলোড
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-left text-muted-foreground">আপনার অডিও বা ভিডিও ফাইল আপলোড করুন।</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-lg font-bold">2</span>
                    জেনারেট
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-left text-muted-foreground">AI-কে আপনার জন্য ম্যাশআপ বা এডিট করতে দিন।</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-lg font-bold">3</span>
                    ডাউনলোড
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-left text-muted-foreground">আপনার তৈরি করা নতুন কনটেন্ট ডাউনলোড করুন।</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-card/50 border-t border-border">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">আজই আপনার রিমিক্স তৈরি শুরু করুন</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                আমাদের শক্তিশালী AI টুলের মাধ্যমে আপনার সৃজনশীলতাকে নতুন মাত্রা দিন।
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2 pt-6">
              <Button asChild size="lg" className="w-full">
                <Link href="/mashup">বিনামূল্যে শুরু করুন</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
