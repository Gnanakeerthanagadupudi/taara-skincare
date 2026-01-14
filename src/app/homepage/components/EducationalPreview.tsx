import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Article {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  alt: string;
  link: string;
}

const EducationalPreview = () => {
  const articles: Article[] = [
  {
    id: 1,
    category: 'Skin Science',
    title: 'Understanding Your Skin Barrier: The Foundation of Healthy Skin',
    excerpt: 'Discover how your skin barrier works and why protecting it is crucial for maintaining healthy, resilient skin.',
    readTime: '5 min read',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_161047410-1766489384923.png",
    alt: 'Close-up of healthy skin texture showing natural glow and moisture',
    link: '/science-hub'
  },
  {
    id: 2,
    category: 'Nutrition',
    title: 'The Gut-Skin Connection: Foods That Transform Your Complexion',
    excerpt: 'Learn how your diet directly impacts your skin health and which nutrients support radiant, clear skin.',
    readTime: '7 min read',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ebd6d528-1767639140437.png",
    alt: 'Colorful array of fresh fruits and vegetables on wooden table',
    link: '/nutrition-hub'
  },
  {
    id: 3,
    category: 'Ingredients',
    title: 'Decoding Skincare Labels: What Your Products Really Contain',
    excerpt: 'Navigate ingredient lists with confidence and understand which actives truly benefit your unique skin type.',
    readTime: '6 min read',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1aa67162b-1764728479559.png",
    alt: 'Skincare product bottles with ingredient labels displayed on white surface',
    link: '/product-intelligence'
  }];


  return (
    <section className="bg-card py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-foreground mb-2">
              Science-Backed Insights
            </h2>
            <p className="font-body text-base text-muted-foreground">
              Educational content to empower your skincare journey
            </p>
          </div>
          <Link
            href="/science-hub"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-body text-sm font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5">

            Explore All Articles
            <Icon name="ArrowRightIcon" size={16} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) =>
          <Link
            key={article.id}
            href={article.link}
            className="group bg-background rounded-xl overflow-hidden shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-1">

              <div className="relative h-48 overflow-hidden">
                <AppImage
                src={article.image}
                alt={article.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-primary text-primary-foreground rounded-full font-body text-xs font-medium">
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-3">
                <h3 className="font-body text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2">
                  {article.title}
                </h3>

                <p className="font-body text-sm text-muted-foreground line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Icon name="ClockIcon" size={16} />
                    <span className="font-body text-xs">{article.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1 text-primary group-hover:gap-2 transition-all duration-300">
                    <span className="font-body text-sm font-medium">Read More</span>
                    <Icon name="ArrowRightIcon" size={16} />
                  </div>
                </div>
              </div>
            </Link>
          )}
        </div>

        <div className="mt-16 bg-gradient-to-r from-accent/20 to-primary/20 rounded-2xl p-8 sm:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-foreground">
                Stay Informed with TAARA Intelligence
              </h3>
              <p className="font-body text-base text-muted-foreground">
                Get weekly insights on skin science, ingredient analysis, and personalized tips delivered to your inbox.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-background border border-border rounded-lg font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />

                <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-body text-sm font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
              <p className="font-body text-xs text-muted-foreground">
                Join 12,000+ subscribers. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default EducationalPreview;