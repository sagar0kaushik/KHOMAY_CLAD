import ProductShowcase from '../components/ProductShowcase';
import CompletedMetalGallery from '../components/CompletedMetalGallery';
import { metalSystems } from '../data/metalSystems';

const items = metalSystems.map(p => ({ id: p.id, name: p.name, group: p.category, images: p.galleryImages?.length ? p.galleryImages : [p.image], description: p.description, specs: p.specs }));

export default function MetalFacadesPage() {
  return (
    <ProductShowcase title="Metal Façades" intro="Expressive metal skins, made for projects across India and abroad." items={items}>
      <CompletedMetalGallery />
    </ProductShowcase>
  );
}
