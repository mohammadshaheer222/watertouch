import React from "react";
import { WATERTOUCH_PRODUCT_CARDS } from "@/data/products";
import { Container } from "@/components/ui/Container";
import { MinimalProductCard } from "@/components/ui/MinimalProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

/**
 * 4-column minimalist WaterTouch product card showcase,
 * aligned to the shared Container max-w-6xl width.
 */
export function WaterTouchProductsSection() {
  return (
    <section id="products">
      <Container>
        <div className="mb-10">
          <SectionTitle lines={["OUR", "PRODUCTS"]} as="h2" size="lg" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WATERTOUCH_PRODUCT_CARDS.map((product) => (
            <MinimalProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
