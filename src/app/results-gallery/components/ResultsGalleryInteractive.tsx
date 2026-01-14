'use client';

import React, { useState, useEffect } from 'react';
import FilterBar from './FilterBar';
import ResultCard from './ResultCard';
import StatsOverview from './StatsOverview';
import DetailModal from './DetailModal';

interface TimelineItem {
  week: number;
  description: string;
  improvements: string[];
}

interface Result {
  id: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  concern: string;
  skinType: string;
  timeframe: string;
  age: number;
  improvements: string[];
  timeline: TimelineItem[];
  products: string[];
  lifestyle: string[];
}

const ResultsGalleryInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedConcern, setSelectedConcern] = useState('all');
  const [selectedSkinType, setSelectedSkinType] = useState('all');
  const [selectedTimeframe, setSelectedTimeframe] = useState('all');
  const [selectedResult, setSelectedResult] = useState<Result | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockResults: Result[] = [
  {
    id: '1',
    beforeImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1dd5a9f48-1764676378925.png",
    beforeAlt: 'Close-up of woman with acne-prone skin showing active breakouts on cheeks and forehead',
    afterImage: "https://img.rocket.new/generatedImages/rocket_gen_img_181462288-1764656209093.png",
    afterAlt: 'Same woman with clear, smooth skin showing significant reduction in acne and improved texture',
    concern: 'Acne & Breakouts',
    skinType: 'Oily',
    timeframe: '90 Days',
    age: 28,
    improvements: [
    '87% reduction in active breakouts',
    'Improved skin texture and smoothness',
    'Reduced inflammation and redness',
    'Minimized pore appearance',
    'Enhanced overall skin clarity'],

    timeline: [
    {
      week: 2,
      description: 'Initial purging phase with slight increase in breakouts as skin adjusts to new routine.',
      improvements: ['Reduced oiliness', 'Better hydration balance']
    },
    {
      week: 4,
      description: 'Visible reduction in active acne and inflammation. Skin texture beginning to improve.',
      improvements: ['50% fewer active breakouts', 'Less redness', 'Smoother texture']
    },
    {
      week: 8,
      description: 'Significant improvement in overall skin clarity. Old acne marks fading.',
      improvements: ['75% reduction in breakouts', 'Fading hyperpigmentation', 'Refined pores']
    },
    {
      week: 12,
      description: 'Dramatic transformation complete. Clear, healthy skin with minimal maintenance needed.',
      improvements: ['87% clearer skin', 'Even skin tone', 'Radiant complexion']
    }],

    products: [
    'Salicylic Acid Cleanser (2%)',
    'Niacinamide Serum (10%)',
    'Benzoyl Peroxide Spot Treatment (5%)',
    'Oil-Free Moisturizer with Ceramides',
    'Mineral Sunscreen SPF 50'],

    lifestyle: [
    'Eliminated dairy from diet',
    'Increased water intake to 8 glasses daily',
    'Reduced stress through meditation',
    'Changed pillowcases twice weekly',
    'Avoided touching face throughout day']

  },
  {
    id: '2',
    beforeImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1e4ca5d6a-1764675671531.png",
    beforeAlt: 'Middle-aged woman with visible dark spots and uneven pigmentation across cheeks and forehead',
    afterImage: "https://img.rocket.new/generatedImages/rocket_gen_img_169728607-1767622803501.png",
    afterAlt: 'Same woman with significantly reduced pigmentation and more even, luminous skin tone',
    concern: 'Pigmentation',
    skinType: 'Combination',
    timeframe: '60 Days',
    age: 42,
    improvements: [
    '73% reduction in dark spots',
    'More even skin tone',
    'Brighter, luminous complexion',
    'Reduced appearance of sun damage',
    'Improved skin radiance'],

    timeline: [
    {
      week: 2,
      description: 'Skin beginning to brighten with consistent use of vitamin C and gentle exfoliation.',
      improvements: ['Slight brightening', 'Better hydration']
    },
    {
      week: 4,
      description: 'Noticeable fading of lighter pigmentation spots. Overall tone becoming more even.',
      improvements: ['40% lighter spots', 'Improved radiance', 'Smoother texture']
    },
    {
      week: 8,
      description: 'Significant improvement in pigmentation. Deeper spots visibly fading.',
      improvements: ['73% reduction in dark spots', 'Even complexion', 'Glowing skin']
    }],

    products: [
    'Vitamin C Serum (20%)',
    'Tranexamic Acid Treatment (5%)',
    'Gentle AHA/BHA Exfoliant',
    'Brightening Moisturizer with Niacinamide',
    'Broad Spectrum SPF 50+ Sunscreen'],

    lifestyle: [
    'Strict daily sunscreen application',
    'Wore wide-brimmed hat outdoors',
    'Added antioxidant-rich foods to diet',
    'Consistent sleep schedule (8 hours)',
    'Reduced alcohol consumption']

  },
  {
    id: '3',
    beforeImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1f51273f1-1764644109751.png",
    beforeAlt: 'Mature woman with visible fine lines, wrinkles around eyes and mouth, and loss of skin firmness',
    afterImage: "https://img.rocket.new/generatedImages/rocket_gen_img_181462288-1764656209093.png",
    afterAlt: 'Same woman with reduced wrinkles, firmer skin, and more youthful appearance with improved elasticity',
    concern: 'Anti-Aging',
    skinType: 'Dry',
    timeframe: '90+ Days',
    age: 55,
    improvements: [
    '62% reduction in fine lines',
    'Improved skin firmness and elasticity',
    'Enhanced hydration levels',
    'Reduced appearance of wrinkles',
    'More youthful, plump appearance'],

    timeline: [
    {
      week: 2,
      description: 'Skin feeling more hydrated and plump. Initial adjustment to retinol treatment.',
      improvements: ['Better hydration', 'Softer texture']
    },
    {
      week: 6,
      description: 'Fine lines beginning to soften. Skin texture improving with consistent retinol use.',
      improvements: ['30% reduction in fine lines', 'Firmer skin', 'Better elasticity']
    },
    {
      week: 12,
      description: 'Significant improvement in wrinkle depth and skin firmness. Radiant, youthful glow.',
      improvements: ['62% fewer fine lines', 'Plumper skin', 'Improved tone']
    }],

    products: [
    'Retinol Serum (0.5%)',
    'Peptide Complex Treatment',
    'Hyaluronic Acid Serum',
    'Rich Moisturizer with Ceramides',
    'Anti-Aging Eye Cream'],

    lifestyle: [
    'Increased collagen-rich foods',
    'Daily facial massage routine',
    'Improved sleep quality',
    'Reduced sun exposure',
    'Added vitamin supplements']

  },
  {
    id: '4',
    beforeImage: "https://img.rocket.new/generatedImages/rocket_gen_img_11629af27-1764777190300.png",
    beforeAlt: 'Young woman with red, irritated sensitive skin showing visible inflammation and discomfort',
    afterImage: "https://img.rocket.new/generatedImages/rocket_gen_img_169728607-1767622803501.png",
    afterAlt: 'Same woman with calm, balanced skin showing reduced redness and healthy, comfortable appearance',
    concern: 'Sensitivity',
    skinType: 'Sensitive',
    timeframe: '60 Days',
    age: 31,
    improvements: [
    '81% reduction in redness',
    'Strengthened skin barrier',
    'Reduced irritation and reactivity',
    'Improved comfort and hydration',
    'Balanced, calm complexion'],

    timeline: [
    {
      week: 2,
      description: 'Skin beginning to calm with gentle, barrier-supporting products. Less daily irritation.',
      improvements: ['Reduced daily redness', 'Less stinging sensation']
    },
    {
      week: 4,
      description: 'Significant improvement in skin barrier function. Fewer reactive episodes.',
      improvements: ['50% less redness', 'Better tolerance', 'Improved hydration']
    },
    {
      week: 8,
      description: 'Skin barrier fully restored. Calm, balanced complexion with minimal sensitivity.',
      improvements: ['81% reduction in redness', 'Strong barrier', 'Comfortable skin']
    }],

    products: [
    'Gentle Cream Cleanser',
    'Centella Asiatica Serum',
    'Barrier Repair Moisturizer',
    'Mineral Sunscreen for Sensitive Skin',
    'Calming Face Mist'],

    lifestyle: [
    'Eliminated fragrance from routine',
    'Reduced hot water temperature',
    'Simplified skincare routine',
    'Managed stress levels',
    'Avoided harsh environmental triggers']

  },
  {
    id: '5',
    beforeImage: "https://images.unsplash.com/photo-1567854143419-b38292f838c5",
    beforeAlt: 'Close-up of skin with rough texture, enlarged pores, and uneven surface appearance',
    afterImage: "https://img.rocket.new/generatedImages/rocket_gen_img_171d601a0-1765201625207.png",
    afterAlt: 'Same skin area with refined texture, minimized pores, and smooth, even surface',
    concern: 'Texture & Pores',
    skinType: 'Combination',
    timeframe: '90 Days',
    age: 35,
    improvements: [
    '68% reduction in pore visibility',
    'Smoother, refined skin texture',
    'Improved skin clarity',
    'Reduced sebum production',
    'More even surface appearance'],

    timeline: [
    {
      week: 3,
      description: 'Initial improvement in texture with regular exfoliation and pore-refining treatments.',
      improvements: ['Smoother feel', 'Less congestion']
    },
    {
      week: 6,
      description: 'Noticeable reduction in pore size. Skin texture becoming more refined.',
      improvements: ['40% smaller pores', 'Better texture', 'Clearer skin']
    },
    {
      week: 12,
      description: 'Dramatic improvement in overall texture and pore appearance. Smooth, refined complexion.',
      improvements: ['68% refined pores', 'Smooth texture', 'Radiant finish']
    }],

    products: [
    'BHA Exfoliating Toner (2%)',
    'Niacinamide Pore Treatment',
    'Clay Mask (Weekly)',
    'Lightweight Gel Moisturizer',
    'Pore-Minimizing Primer'],

    lifestyle: [
    'Double cleansing at night',
    'Regular facial steaming',
    'Reduced makeup usage',
    'Cleaned makeup brushes weekly',
    'Balanced diet with less sugar']

  },
  {
    id: '6',
    beforeImage: "https://img.rocket.new/generatedImages/rocket_gen_img_18c421006-1767458675982.png",
    beforeAlt: 'Young man with active acne breakouts and oily skin showing inflammation on cheeks',
    afterImage: "https://img.rocket.new/generatedImages/rocket_gen_img_15d7ce908-1767438567867.png",
    afterAlt: 'Same man with clear, balanced skin showing significant acne reduction and healthy complexion',
    concern: 'Acne & Breakouts',
    skinType: 'Oily',
    timeframe: '60 Days',
    age: 24,
    improvements: [
    '79% reduction in breakouts',
    'Controlled oil production',
    'Faded acne scars',
    'Improved skin confidence',
    'Clearer, healthier complexion'],

    timeline: [
    {
      week: 2,
      description: 'Adjustment period with some purging. Oil control beginning to improve.',
      improvements: ['Better oil control', 'Less new breakouts']
    },
    {
      week: 4,
      description: 'Significant reduction in active acne. Skin healing and clearing.',
      improvements: ['60% fewer breakouts', 'Fading marks', 'Balanced oil']
    },
    {
      week: 8,
      description: 'Clear, confident skin achieved. Minimal maintenance needed for upkeep.',
      improvements: ['79% clearer skin', 'Even tone', 'Healthy glow']
    }],

    products: [
    'Foaming Salicylic Acid Cleanser',
    'Adapalene Gel (0.1%)',
    'Oil-Control Moisturizer',
    'Spot Treatment with Tea Tree',
    'Mattifying Sunscreen SPF 50'],

    lifestyle: [
    'Consistent morning and night routine',
    'Reduced processed food intake',
    'Regular exercise routine',
    'Better sleep hygiene',
    'Stress management techniques']

  }];


  const filteredResults = mockResults.filter((result) => {
    const concernMatch = selectedConcern === 'all' || result.concern.toLowerCase().includes(selectedConcern);
    const skinTypeMatch = selectedSkinType === 'all' || result.skinType.toLowerCase() === selectedSkinType;
    const timeframeMatch = selectedTimeframe === 'all' ||
    selectedTimeframe === '30days' && result.timeframe.includes('30') ||
    selectedTimeframe === '60days' && result.timeframe.includes('60') ||
    selectedTimeframe === '90days' && (result.timeframe.includes('90') || result.timeframe.includes('+'));

    return concernMatch && skinTypeMatch && timeframeMatch;
  });

  const handleViewDetails = (id: string) => {
    if (!isHydrated) return;
    const result = mockResults.find((r) => r.id === id);
    setSelectedResult(result || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    if (!isHydrated) return;
    setIsModalOpen(false);
    setTimeout(() => setSelectedResult(null), 300);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-8">
            <div className="h-32 bg-card rounded-lg" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) =>
              <div key={i} className="h-40 bg-card rounded-lg" />
              )}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="h-96 bg-card rounded-lg" />
              <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) =>
                <div key={i} className="h-96 bg-card rounded-lg" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <>
      <div className="mb-12">
        <div className="text-center mb-8">
          <h1 className="font-headline text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Real Results, Real People
          </h1>
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore authentic transformation journeys from our community. Every story represents a unique path to healthier, more confident skin through personalized, science-backed care.
          </p>
        </div>

        <StatsOverview />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <FilterBar
            selectedConcern={selectedConcern}
            selectedSkinType={selectedSkinType}
            selectedTimeframe={selectedTimeframe}
            onConcernChange={setSelectedConcern}
            onSkinTypeChange={setSelectedSkinType}
            onTimeframeChange={setSelectedTimeframe} />

        </div>

        <div className="lg:col-span-3">
          {filteredResults.length > 0 ?
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredResults.map((result) =>
            <ResultCard
              key={result.id}
              {...result}
              onViewDetails={handleViewDetails} />

            )}
            </div> :

          <div className="bg-card rounded-lg p-12 text-center shadow-soft">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔍</span>
              </div>
              <h3 className="font-headline text-xl font-semibold text-foreground mb-2">
                No Results Found
              </h3>
              <p className="font-body text-muted-foreground mb-6">
                Try adjusting your filters to see more transformation journeys.
              </p>
              <button
              onClick={() => {
                setSelectedConcern('all');
                setSelectedSkinType('all');
                setSelectedTimeframe('all');
              }}
              className="px-6 py-2.5 bg-primary text-primary-foreground rounded-md font-body text-sm font-medium shadow-soft hover:shadow-warm transition-all duration-300">

                Reset Filters
              </button>
            </div>
          }
        </div>
      </div>

      <DetailModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        result={selectedResult} />

    </>);

};

export default ResultsGalleryInteractive;