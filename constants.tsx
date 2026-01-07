
import React from 'react';
import { 
  Terminal, 
  Cpu, 
  Eye, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  Truck, 
  Activity,
  Layers,
  Box,
  Anchor,
  Workflow
} from 'lucide-react';
import { TeamMember, FeatureItem, FAQItem } from './types';

export const TEAM: TeamMember[] = [
  { name: 'Darin Brannan', role: 'Chief Executive Officer', bio: 'Enterprise SaaS veteran with multiple successful exits.', image: 'https://picsum.photos/400/400?random=1' },
  { name: 'Chris Brumett', role: 'Chief Product Officer', bio: 'Expert in logistics product strategy and yard automation.', image: 'https://picsum.photos/400/400?random=2' },
  { name: 'Kris Evans', role: 'Chief Technology Officer', bio: 'AI researcher and architect of Terminal’s computer vision engine.', image: 'https://picsum.photos/400/400?random=3' },
  { name: 'Corbin Howes', role: 'Chief Financial Officer', bio: 'Specialist in scaling hyper-growth technology ventures.', image: 'https://picsum.photos/400/400?random=4' },
  { name: 'Josh Kivenko', role: 'Chief Marketing Officer', bio: 'Strategic growth leader for enterprise automation solutions.', image: 'https://picsum.photos/400/400?random=5' },
  { name: 'Tristan Andrews', role: 'VP People', bio: 'Focus on building world-class engineering and ops teams.', image: 'https://picsum.photos/400/400?random=6' },
  { name: 'Jeff Martin', role: 'Head of RevOps', bio: 'Expert in enterprise sales cycles and operational efficiency.', image: 'https://picsum.photos/400/400?random=7' },
  { name: 'Imry Atzmon', role: 'Head of Delivery', bio: 'Ensuring rapid deployment and customer success at scale.', image: 'https://picsum.photos/400/400?random=8' },
];

export const FEATURES: FeatureItem[] = [
  {
    title: 'Unified AI-Native YOS',
    description: 'A single system of record for yard operations, replacing fragmented legacy tools.',
    icon: <Terminal className="w-6 h-6 text-terminal-neon" />
  },
  {
    title: 'Autonomous Workflows',
    description: 'Gate-to-dock automation that removes manual touchpoints and speeds up processing.',
    icon: <Workflow className="w-6 h-6 text-terminal-neon" />
  },
  {
    title: 'Real-Time Visibility',
    description: 'Single-pane-of-glass dashboard for monitoring every move in your yard.',
    icon: <Eye className="w-6 h-6 text-terminal-neon" />
  },
  {
    title: 'AI Computer Vision',
    description: 'Proprietary computer vision algorithms that automate asset tracking and security.',
    icon: <Cpu className="w-6 h-6 text-terminal-neon" />
  }
];

export const CAPABILITIES: FeatureItem[] = [
  { title: 'Gate Acceleration', description: 'Reduce truck idling and driver wait times by up to 80%.', icon: <Zap /> },
  { title: 'Asset Tracking', description: 'Pinpoint accuracy for trailer and container location 24/7.', icon: <Box /> },
  { title: 'Compliance Monitoring', description: 'Automated safety and regulatory checks at every gate.', icon: <ShieldCheck /> },
  { title: 'Predictive Analytics', description: 'AI-driven forecasting for yard congestion and throughput.', icon: <BarChart3 /> },
];

export const FAQS: FAQItem[] = [
  {
    question: "How does Terminal YOS integrate with existing systems?",
    answer: "Terminal YOS™ features a robust API-first architecture designed for seamless integration with major TMS (Transportation Management Systems) and WMS (Warehouse Management Systems) like SAP, Oracle, and Manhattan Associates."
  },
  {
    question: "What is the typical ROI timeline?",
    answer: "Most enterprise customers realize significant operational cost savings and throughput increases within the first 6-9 months of deployment due to reduced labor costs and optimized asset utilization."
  },
  {
    question: "Does this require extensive hardware installation?",
    answer: "Terminal is designed for low IT lift. We leverage existing camera infrastructure where possible, augmented by specialized AI edge nodes for rapid, non-disruptive deployment."
  },
  {
    question: "How does AI computer vision work in low visibility?",
    answer: "Our proprietary AI models are trained on hundreds of thousands of logistics-specific scenarios, including night operations, heavy rain, and snow, ensuring 99.9% accuracy year-round."
  }
];
