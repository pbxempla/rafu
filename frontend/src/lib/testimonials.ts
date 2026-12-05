// PLACEHOLDER content. Replace every entry with a real customer review (with the customer's permission)
// before launch. `productSlug` links the card to the product the customer bought.
export type Testimonial = {
  id: number;
  quote: string;
  name: string;
  location: string;
  productSlug: string;
};

const placeholder = "Add a real customer review here. Short, specific quotes about the fabric, fit or delivery work best.";

export const testimonials: Testimonial[] = [
  { id: 1, quote: placeholder, name: "Customer name", location: "City, State", productSlug: "jamdani-saree-indigo" },
  { id: 2, quote: placeholder, name: "Customer name", location: "City, State", productSlug: "gamcha-wrap-dress" },
  { id: 3, quote: placeholder, name: "Customer name", location: "City, State", productSlug: "jamdani-dupatta" },
  { id: 4, quote: placeholder, name: "Customer name", location: "City, State", productSlug: "gamcha-kurta-set" },
  { id: 5, quote: placeholder, name: "Customer name", location: "City, State", productSlug: "jamdani-saree-maroon-border" },
];
