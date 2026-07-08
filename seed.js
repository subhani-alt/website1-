import dotenv from 'dotenv';
import { connectDB } from './db.js';
import MenuItem from './models/MenuItem.js';
import BlogPost from './models/BlogPost.js';

dotenv.config();

const MENU_ITEMS = [
  {
    id: 'squash-blossoms',
    name: 'Crispy Heirloom Squash Blossoms',
    price: 18.00,
    description: 'Delicate squash blossoms stuffed with creamy cashew-based ricotta, lightly crisped in cold-pressed safflower oil, finished with micro lemon-basil.',
    category: 'small-plates',
    tags: ['vg', 'gf'],
    image: '/assets/squash_blossoms.png'
  },
  {
    id: 'mushroom-risotto',
    name: 'Wood-Fired Wild Mushroom Risotto',
    price: 28.00,
    description: 'Slow-simmered Carnaroli rice in rich wild forest broth, topped with wood-grilled chanterelles, shaved black winter truffles, and hazelnut emulsion.',
    category: 'mains',
    tags: ['vg', 'gf', 'nf'],
    image: '/assets/mushroom_risotto.png'
  },
  {
    id: 'pear-tartlet',
    name: 'Deconstructed Pear & Gelato Tartlet',
    price: 14.00,
    description: 'Artisanal flaky spelt pastry crust, caramelized Anjou pear slices glazed with maple-cardamom, served with a scoop of oat vanilla bean gelato.',
    category: 'desserts',
    tags: ['vg'],
    image: '/assets/pear_tartlet.png'
  },
  {
    id: 'coal-beets',
    name: 'Hearth-Charred Beets & Heritage Carrots',
    price: 19.50,
    description: 'Smoked organic roots roasted on cherry wood coals, served over a bed of pistachio gremolata, whipped herb cream, and toasted pumpkin seeds.',
    category: 'small-plates',
    tags: ['gf'],
    image: '/assets/hero_dish.png'
  },
  {
    id: 'lavender-kombucha',
    name: 'House-Brewed Lavender Kombucha',
    price: 8.50,
    description: 'Effervescent fermented black tea infused with local organic lavender blooms and a touch of wild mountain honey.',
    category: 'drinks',
    tags: ['gf'],
    image: '/assets/plant_based_umami.png'
  }
];

const BLOG_POSTS = [
  {
    id: 'romanesco-recipe',
    title: 'Charred Romanesco Cauliflower with Pistachio Gremolata',
    category: 'Recipe',
    date: 'July 5, 2026',
    readTime: '5 min read',
    excerpt: 'Discover the visual beauty and delicate nutty flavors of Romanesco cauliflower, roasted to crispy perfection and finished with a zesty, herbaceous pistachio crust.',
    image: '/assets/romanesco_cauliflower.png',
    content: `
      <p>Romanesco cauliflower, with its stunning chartreuse color and naturally occurring fractal geometry, is as much a visual masterpiece as it is a culinary delight. Sweeter and milder than traditional cauliflower, it develops a deep, nutty complexity when roasted under high heat.</p>
      
      <p>At <em>Herb & Hearth</em>, we believe in elevating seasonal vegetables by pairing them with elements that contrast in texture and acid. This recipe does exactly that: the charred, warm florets find their perfect match in a cold, vibrant, and crunchy pistachio gremolata.</p>
      
      <div class="blog-recipe-box" style="background-color: var(--accent-sage); padding: 24px; border-radius: var(--border-radius-md); margin: 24px 0; border-left: 4px solid var(--primary);">
        <h4 class="blog-recipe-title" style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--primary-dark); margin-bottom: 12px;">Herb & Hearth At-Home: Charred Romanesco</h4>
        <strong>Ingredients:</strong>
        <ul class="blog-ingredients" style="margin: 10px 0 20px 20px;">
          <li>1 large head of Romanesco cauliflower, cut into medium florets</li>
          <li>3 tbsp extra virgin olive oil</li>
          <li>1/2 cup roasted unsalted pistachios, finely chopped</li>
          <li>1/2 cup fresh flat-leaf parsley, finely minced</li>
          <li>1 organic lemon (zest and juice)</li>
          <li>2 cloves garlic, finely grated</li>
          <li>Flaky sea salt & cracked black pepper to taste</li>
        </ul>
        <strong>Instructions:</strong>
        <ol style="margin-left: 20px; line-height: 1.6;">
          <li>Preheat your oven to 425°F (220°C). Toss the Romanesco florets with olive oil, salt, and pepper on a baking sheet.</li>
          <li>Spread them in a single layer and roast for 20-25 minutes until the edges are beautifully charred and the stems are tender.</li>
          <li>While roasting, prepare the gremolata: In a small bowl, combine the chopped pistachios, minced parsley, lemon zest, grated garlic, and a pinch of salt. Stir in 1 tablespoon of olive oil.</li>
          <li>Transfer the warm roasted Romanesco to a serving platter, squeeze fresh lemon juice over the top, and generously spoon the pistachio gremolata over the florets. Serve immediately.</li>
        </ol>
      </div>
      
      <p><strong>Branding/Health Note:</strong> This dish is packed with dietary fiber, Vitamin C, and heart-healthy monounsaturated fats from the pistachios. It makes a beautiful main dish or a conversation-starting side plate for your family gatherings.</p>
    `
  },
  {
    id: 'plant-based-umami',
    title: 'The Art of Plant-Based Umami: Building Depth of Flavor',
    category: 'Lifestyle',
    date: 'June 28, 2026',
    readTime: '8 min read',
    excerpt: 'A deep dive into the science of savory. Learn how our culinary team utilizes natural ingredients like miso, seaweed, and wild mushrooms to create satisfying, rich flavors.',
    image: '/assets/plant_based_umami.png',
    content: `
      <p>One of the most common myths about vegetarian and plant-based cooking is that it lacks the deep, satisfying savory flavor known as <strong>umami</strong>. In Japanese, umami translates roughly to "pleasant savory taste," and it is triggered primarily by glutamate, an amino acid found in both plant and animal proteins.</p>
      
      <p>At <em>Herb & Hearth</em>, mastering the art of plant-based umami is the cornerstone of our kitchen. We do not rely on synthetic enhancers; instead, we look to nature's most glutamate-rich ingredients to create layers of complex flavor that appeal to vegetarians and meat-lovers alike.</p>
      
      <h4 style="font-family: var(--font-serif); font-size: 1.3rem; margin: 24px 0 12px; color: var(--primary-dark);">Our Three Secret Umami Pillars:</h4>
      <ul style="margin-left: 20px; line-height: 1.6; margin-bottom: 24px;">
        <li style="margin-bottom: 12px;"><strong>Dehydrated Sea Vegetables (Kombu & Wakame):</strong> We steep dried kombu in our base broths at sub-boiling temperatures. This releases abundant glutamates without releasing bitter tannins.</li>
        <li style="margin-bottom: 12px;"><strong>Fermentation (Miso & Tamari):</strong> Fermented soybean pastes are umami powerhouses. A spoonful of dark red miso in a reduction sauce provides the deep, aged character usually associated with long-simmered bone broths.</li>
        <li style="margin-bottom: 12px;"><strong>Fungi (Shiitake, Porcini, & Truffles):</strong> Mushrooms contain not only glutamates but also guanylates, another compound that amplifies umami. When mushrooms are cooked with fire or dehydrated, their savory flavors multiply.</li>
      </ul>
      
      <p>By combining these pillars, we create a synergistic effect—when glutamates and guanylates are paired together, the perceived umami flavor is up to eight times stronger than each ingredient on its own! That is the secret behind the robust depth of our signature Wood-Fired Mushroom Risotto.</p>
    `
  }
];

const seedDB = async () => {
  await connectDB();
  
  try {
    console.log('🌱 Seeding database...');
    
    // Seed Menu Items
    await MenuItem.insertMany(MENU_ITEMS);
    console.log(`🍔 Successfully seeded ${MENU_ITEMS.length} Menu Items.`);
    
    // Seed Blog Posts
    await BlogPost.insertMany(BLOG_POSTS);
    console.log(`✍️ Successfully seeded ${BLOG_POSTS.length} Blog Posts.`);
    
    console.log('✅ Database seeding process complete.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    process.exit(1);
  }
};

seedDB();
