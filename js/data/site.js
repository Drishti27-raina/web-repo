export const brand = {
  name: "Drishya Luxe",
  logo: ["Drishya", "Luxe"],
  tagline: "Your one-stop shop for the latest trends, gadgets and everyday essentials.",
  announcement: "Free shipping on orders over ₹999 · Use code SAVE10 for 10% off"
};

export const author = {
  name: "Drishti Raina",
  url: "https://github.com/Drishti27-raina"
};

export const navLinks = [
  { label: "Home", href: "index.html", page: "home" },
  { label: "Products", href: "products.html", page: "products" },
  { label: "Categories", href: "index.html#categories", page: "categories" },
  { label: "About Us", href: "about.html", page: "about" },
  { label: "Contact Us", href: "contact.html", page: "contact" }
];

export const categories = [
  { id: "electronics", label: "Electronics", image: "images/cat-electronics.jpg", blurb: "Smart gadgets & audio" },
  { id: "clothing", label: "Clothing", image: "images/cat-clothing.jpg", blurb: "Everyday fits & layers" },
  { id: "accessories", label: "Accessories", image: "images/handbag.jpg", blurb: "Bags, watches & more" },
  { id: "footwear", label: "Footwear", image: "images/cat-footwear.jpg", blurb: "Sneakers for every step" },
  { id: "home", label: "Home & Living", image: "images/cat-home.jpg", blurb: "Decor, lighting & comfort" },
  { id: "beauty", label: "Beauty", image: "images/cat-beauty.jpg", blurb: "Skincare & makeup essentials" }
];

export const categorySpecs = {
  electronics: [["Warranty", "1 year manufacturer warranty"], ["In the box", "Device, USB-C cable, quick-start guide"], ["Connectivity", "Bluetooth 5.3 / Wi-Fi"]],
  clothing: [["Material", "Premium cotton blend"], ["Fit", "Regular fit"], ["Care", "Machine wash cold, tumble dry low"]],
  accessories: [["Material", "Premium, long-lasting finish"], ["Packaging", "Complimentary gift box"], ["Care", "Wipe clean with a soft cloth"]],
  footwear: [["Upper", "Breathable premium materials"], ["Sole", "Cushioned, slip-resistant rubber"], ["Care", "Spot clean only"]],
  home: [["Material", "Responsibly sourced materials"], ["Assembly", "No assembly required"], ["Care", "Dust with a dry cloth"]],
  beauty: [["Skin type", "Suitable for all skin types"], ["Cruelty free", "Yes, never tested on animals"], ["Shelf life", "24 months unopened"]]
};

export const reviewers = [
  { name: "Aarav Kapoor", city: "Pune", text: "Exactly as described and the quality feels premium. Delivery was super quick too." },
  { name: "Meera Iyer", city: "Chennai", text: "Beautiful finish and great value for money. Would definitely buy again." },
  { name: "Kabir Singh", city: "Jaipur", text: "Packaging was lovely and the product exceeded my expectations." },
  { name: "Ishita Rao", city: "Hyderabad", text: "Really happy with this purchase — it looks even better in person." },
  { name: "Vihaan Malhotra", city: "Delhi", text: "Solid build and works perfectly. Customer support was very helpful." },
  { name: "Sara Thomas", city: "Kochi", text: "Fits perfectly into my daily routine. Highly recommended!" }
];

export const getCategory = (id) => categories.find((category) => category.id === id);

export const perks = [
  { icon: "truck", title: "Free Shipping", text: "On orders over ₹999" },
  { icon: "shield", title: "Secure Payment", text: "100% protected checkout" },
  { icon: "rotate", title: "Easy Returns", text: "7-day hassle-free returns" },
  { icon: "headset", title: "24/7 Support", text: "Always here to help" }
];

export const brands = ["Aura", "Pulse", "Nova", "Orbit", "Velocity", "Boom", "Glide", "Heritage", "Snap", "Trail"];

export const testimonials = [
  { name: "Ananya Sharma", city: "Delhi", rating: 5, quote: "Super quick delivery and the headphones sound amazing. Drishya Luxe is now my go-to store!" },
  { name: "Rohan Mehta", city: "Mumbai", rating: 5, quote: "Loved the clean website and how easy it was to find what I needed. The hoodie fits perfectly." },
  { name: "Priya Nair", city: "Bengaluru", rating: 4, quote: "Great prices and the return process was genuinely hassle-free. Highly recommended." }
];

export const contactInfo = [
  { icon: "pin", label: "Address", value: "123 Shopping Street, Connaught Place, New Delhi 110001" },
  { icon: "mail", label: "Email", value: "support@drishyaluxe.com", href: "mailto:support@drishyaluxe.com" },
  { icon: "phone", label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: "clock", label: "Working Hours", value: "Mon – Sat, 9:00 AM – 8:00 PM" }
];

export const socials = [
  { icon: "facebook", label: "Facebook", href: "https://facebook.com" },
  { icon: "instagram", label: "Instagram", href: "https://instagram.com" },
  { icon: "twitter", label: "Twitter", href: "https://x.com" },
  { icon: "youtube", label: "YouTube", href: "https://youtube.com" }
];

export const footerLinks = {
  "Customer Service": ["FAQs", "Shipping Policy", "Return Policy", "Track Order", "Help & Support"]
};
