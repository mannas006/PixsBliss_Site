'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Download, 
  Shield, 
  CheckCircle
} from 'lucide-react';
import Gallery from './Gallery';
import FeaturesSection from './FeaturesSection';

export default function Home() {
  const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.pixsbliss.app.mobileApp';
  const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleDownload = async () => {
    if (downloadState === 'loading') return;
    setDownloadState('loading');
    setTimeout(() => {
      window.open(playStoreUrl, '_blank');
      setDownloadState('success');
      setTimeout(() => setDownloadState('idle'), 1200);
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#F9FAFB] to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/10 to-[#14B8A6]/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold text-[#1E3A8A] mb-6 tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Free 4K & HD <span className="text-[#14B8A6]">Anime Wallpapers</span> for Mobile
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Explore 10,000+ handpicked aesthetic anime wallpapers, live backgrounds, and OLED dark themes curated just for anime lovers. Download PixsBliss and customize your device today.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <button
                onClick={handleDownload}
                disabled={downloadState === 'loading'}
                className="group relative w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#14B8A6] rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Download PixsBliss Anime Wallpaper App from Play Store"
              >
                {downloadState === 'loading' ? (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center"
                  >
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Opening Play Store...
                  </motion.span>
                ) : downloadState === 'success' ? (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center text-white"
                  >
                    <CheckCircle className="w-5 h-5 mr-2 text-white" />
                    Redirected to Play Store!
                  </motion.span>
                ) : (
                  <span className="flex items-center">
                    <Download className="w-5 h-5 mr-2" />
                    Download Free Anime Wallpapers
                  </span>
                )}
              </button>
              
              <p className="text-sm text-gray-500 mt-4 flex items-center justify-center">
                <Shield className="w-4 h-4 mr-1 text-[#14B8A6]" />
                Available Free on Google Play Store &bull; 100% Safe & Fast
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <Gallery />

      {/* SEO Keyword & Category Section */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">
              Discover the Ultimate Anime Wallpaper Library
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              PixsBliss is engineered for anime enthusiasts looking for ultra-high-definition wallpapers, vibrant aesthetics, and seamless Android lock screen customization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-3">
                4K & Ultra HD Quality
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Every anime wallpaper in PixsBliss is handpicked and optimized for high-density phone screens (Full HD, 2K, and 4K UHD). Sharp detail, crisp lines, and vivid colors bring your favorite anime characters to life.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-3">
                OLED & Dark Mode Backgrounds
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Save battery on AMOLED and OLED phone displays with our dedicated collection of dark mode anime wallpapers. Deep blacks paired with striking anime character highlights create a stunning visual contrast.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-3">
                Daily New Anime Art Releases
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Never run out of wallpaper options. Our library is continuously updated with fresh anime fan art, seasonal anime releases, aesthetic scenery, minimal vector wallpapers, and trending action wallpapers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-8">
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <h3 className="text-xl font-semibold text-[#1E3A8A] mb-2">Where can I download free 4K anime wallpapers?</h3>
              <p className="text-gray-700">You can download thousands of free 4K and HD anime wallpapers directly through the PixsBliss mobile app on the Google Play Store. Simply select your favorite wallpaper and tap download to save it to your gallery or set it as your lock screen.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <h3 className="text-xl font-semibold text-[#1E3A8A] mb-2">What makes PixsBliss the best anime wallpaper app?</h3>
              <p className="text-gray-700">PixsBliss offers high-resolution 4K and HD wallpapers, smooth pull-to-refresh browsing, dedicated OLED dark mode categories, one-tap downloads, and zero clutter—giving you the fastest and cleanest wallpaper customization experience.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <h3 className="text-xl font-semibold text-[#1E3A8A] mb-2">Are all wallpapers on PixsBliss free to use?</h3>
              <p className="text-gray-700">Yes! PixsBliss provides free access to thousands of high-quality anime wallpapers. You can download and apply any wallpaper without hidden fees.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <h3 className="text-xl font-semibold text-[#1E3A8A] mb-2">Do you have OLED dark mode anime wallpapers?</h3>
              <p className="text-gray-700">Yes, PixsBliss features a specialized OLED dark mode category that features deep dark backgrounds tailored to preserve battery life while highlighting your favorite anime characters.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <h3 className="text-xl font-semibold text-[#1E3A8A] mb-2">How frequently is new anime wallpaper added?</h3>
              <p className="text-gray-700">New wallpapers are uploaded daily, covering popular anime series, aesthetic landscapes, minimalist designs, and fan art favorites.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="download" className="py-20 bg-gradient-to-br from-[#1E3A8A] to-[#14B8A6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get the Best 4K Anime Wallpapers Today
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of anime fans who trust PixsBliss to personalize their mobile home screens and lock screens.
            </p>
            <button
              onClick={handleDownload}
              disabled={downloadState === 'loading'}
              className="group w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold text-[#1E3A8A] bg-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Download PixsBliss Anime Wallpaper App Now"
            >
              {downloadState === 'loading' ? (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center"
                >
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#1E3A8A] mr-2"></div>
                  Opening Play Store...
                </motion.span>
              ) : downloadState === 'success' ? (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Redirected to Play Store!
                </motion.span>
              ) : (
                <span className="flex items-center">
                  <Download className="w-5 h-5 mr-2" />
                  Download App Free - Google Play
                </span>
              )}
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
