import {
  Clapperboard,
  Code2,
  Compass,
  Megaphone,
  PenTool,
  Search,
  Share2,
  Workflow,
} from 'lucide-react';

export function ServiceIcon({ slug, className = 'w-5 h-5' }: { slug: string; className?: string }) {
  switch (slug) {
    case 'web-development':
      return <Code2 className={className} />;
    case 'video-editing':
      return <Clapperboard className={className} />;
    case 'seo-services':
      return <Search className={className} />;
    case 'digital-advertising':
      return <Megaphone className={className} />;
    case 'social-media-management':
      return <Share2 className={className} />;
    case 'automation-services':
      return <Workflow className={className} />;
    case 'brand-identity-design':
      return <PenTool className={className} />;
    default:
      return <Compass className={className} />;
  }
}
