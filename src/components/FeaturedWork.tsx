import DepthCarousel, { type Slide } from './DepthCarousel';

export default function FeaturedWork({ items }: { items: Slide[] }) {
  return <DepthCarousel items={items} />;
}
