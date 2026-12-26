import ProductShowcase from '../components/ProductShowcase';
import WpcColorPalette from '../components/WpcColorPalette';
import { wpcProducts } from '../data/wpcProducts';

const items = wpcProducts.map(p => ({ id: p.id, name: p.name, group: p.category.replace(/^\d+\.\s*/, ""), images: p.images.length ? p.images : [p.image], description: p.description, specs: p.specs }));

export default function WpcHplPage() {
  return (
    <ProductShowcase title="WPC Systems" intro="Louvers, panels and decking, supplied across India." items={items}>
      <WpcColorPalette />
    </ProductShowcase>
  );
}
