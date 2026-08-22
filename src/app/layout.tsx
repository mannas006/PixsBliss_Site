import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { Star, Heart } from "lucide-react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pixs-bliss-site.vercel.app"),
  title: "PixsBliss - 4K & HD Anime Wallpapers | Free Mobile Backgrounds",
  description: "Download 10,000+ free high-quality 4K & HD anime wallpapers for mobile. Explore aesthetic anime backgrounds, dark mode OLED wallpapers, and trending character fan art on PixsBliss.",
  keywords: [
    "anime wallpaper",
    "anime wallpapers",
    "4k anime wallpaper",
    "hd anime wallpaper",
    "anime aesthetic wallpaper",
    "mobile anime wallpaper",
    "free anime wallpaper app",
    "cool anime backgrounds",
    "phone anime wallpapers",
    "live anime wallpaper",
    "dark mode anime wallpapers",
    "oled anime wallpapers",
    "best anime wallpaper app"
  ],
  authors: [{ name: "PixsBliss Team" }],
  alternates: {
    canonical: "https://pixs-bliss-site.vercel.app/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "253Sy6sdVEeF1YuGPApoBdZ7p3o2a2Ftgvews0PzBWc",
  },
  openGraph: {
    title: "PixsBliss - 4K & HD Anime Wallpapers | Free Mobile Backgrounds",
    description: "Download 10,000+ free high-quality 4K & HD anime wallpapers for mobile. Transform your phone screen with aesthetic anime backgrounds and live art.",
    type: "website",
    url: "https://pixs-bliss-site.vercel.app/",
    siteName: "PixsBliss",
    locale: "en_US",
    images: [
      {
        url: "/pixs_icon.png",
        width: 512,
        height: 512,
        alt: "PixsBliss 4K & HD Anime Wallpaper App Icon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PixsBliss - 4K & HD Anime Wallpapers | Free Mobile Backgrounds",
    description: "Download 10,000+ free high-quality 4K & HD anime wallpapers for mobile. Transform your device with stunning anime art.",
    images: ["/pixs_icon.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "MobileApplication",
            "name": "PixsBliss - Anime Wallpapers 4K & HD",
            "operatingSystem": "ANDROID",
            "applicationCategory": "MultimediaApplication",
            "contentRating": "Everyone",
            "description": "The ultimate 4K & HD anime wallpaper app for Android. Explore thousands of handpicked aesthetic anime wallpapers, live backgrounds, and character fan art.",
            "downloadUrl": "https://play.google.com/store/apps/details?id=com.pixsbliss.app.mobileApp",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "ratingCount": "12500"
            }
          }
        `}</script>
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "PixsBliss",
            "url": "https://pixs-bliss-site.vercel.app/",
            "description": "Explore and download high-quality 4K and HD anime wallpapers curated for mobile devices.",
            "publisher": {
              "@type": "Organization",
              "name": "PixsBliss"
            }
          }
        `}</script>
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Where can I download free 4K anime wallpapers?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "You can download thousands of free 4K and HD anime wallpapers directly on PixsBliss! Browse curated anime categories and save wallpapers to your phone with a single tap."
                }
              },
              {
                "@type": "Question",
                "name": "What is the best anime wallpaper app for Android?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "PixsBliss is one of the highest-rated anime wallpaper apps for Android, featuring ultra HD resolution, dark mode OLED anime backgrounds, fast downloads, and daily new releases."
                }
              },
              {
                "@type": "Question",
                "name": "Are PixsBliss anime wallpapers free to use?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes! PixsBliss offers an extensive library of high-resolution anime wallpapers completely free of charge with no hidden subscriptions."
                }
              },
              {
                "@type": "Question",
                "name": "Do you support OLED and dark mode anime wallpapers?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Absolutely! PixsBliss includes dedicated OLED dark mode anime wallpapers designed to save battery life while keeping your lock screen looking sleek."
                }
              },
              {
                "@type": "Question",
                "name": "How often are new anime wallpapers added?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "New anime wallpapers and trending character fan art are added daily to keep your mobile home screen fresh and vibrant."
                }
              }
            ]
          }
        `}</script>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4991521917195620"
     crossOrigin="anonymous"></script>
      </head>
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
        <footer className="bg-gradient-to-br from-[#1E3A8A] to-[#14B8A6] text-white py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center mb-4">
                  <div className="relative w-12 h-12 mr-4">
                    <Image
                      src="/pixs_icon.png"
                      alt="PixsBliss App Icon"
                      fill
                      className="rounded-lg"
                    />
                  </div>
                  <h3 className="text-2xl font-bold">PixsBliss</h3>
                </div>
                <p className="text-white/80 mb-4 max-w-md">
                  Transform your device with stunning anime wallpapers. 
                  High-quality, curated content for anime lovers.
                </p>
                <div className="flex space-x-4">
                  <div className="flex items-center text-white/80">
                    <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">4.8/5 Rating</span>
                  </div>
                  <div className="flex items-center text-white/80">
                    <Heart className="w-4 h-4 mr-1 fill-red-400 text-red-400" />
                    <span className="text-sm">10K+ Downloads</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-white/80">
                  <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                  <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                  <li><a href="#download" className="hover:text-white transition-colors">Download</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-white/80">
                  <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                  <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                    {/* <li><Link href="/refund" className="hover:text-white transition-colors">Refund & Cancellation Policy</Link></li> */}
                </ul>
              </div>
            </div>
            <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
              <p>&copy; 2025 PixsBliss. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
