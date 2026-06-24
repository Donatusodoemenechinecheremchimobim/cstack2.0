export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  year: string;
  tags: string[];
  features: string[];
  savings: string;
  imageColor: string; // Background color pattern for beautiful generative/geometric placeholder
  highlight?: boolean;
  imageUrl?: string;    // Direct URL to project screenshot
  projectUrl?: string;  // Active link to live system
  githubUrl?: string;   // GitHub link if open source
}

export interface Solution {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  techStack: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  typicalMarketRate: string;
  cstackRate: string;
  savingPercent: string;
  idealFor: string;
  delivery: string;
  features: string[];
  isPopular?: boolean;
}
