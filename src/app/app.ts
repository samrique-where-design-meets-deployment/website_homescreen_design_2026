import { Component, computed, signal } from '@angular/core';

type Concept = {
  id: number;
  name: string;
  category: string;
  label: string;
  title: string;
  description: string;
  image: string;
  background: string;
  ink: string;
  accent: string;
  serif?: boolean;
  layout?: string;
  links: string[];
};

const concepts: Concept[] = [
  { id: 1, name: 'Form / Field', category: 'Culture', label: 'Architecture practice', title: 'Make space for better.', description: 'An architecture studio designing places that bring everyday life into focus.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85', background: '#eaf0fa', ink: '#192b40', accent: '#315bce', layout: 'blueprint', links: ['The Assembly Hall', 'Courtyard Homes', 'A Guide to Shared Space'] },
  { id: 2, name: 'Daybreak', category: 'Food & drink', label: 'Specialty coffee · since 2018', title: 'Good things brew early.', description: 'Seasonal coffees for slow starts, big plans, and everything in between.', image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85', background: '#ffda9d', ink: '#492418', accent: '#bd5128', serif: true, links: ['First Light Blend', 'Peach Season', 'The Morning Ritual'] },
  { id: 3, name: 'Ledgerline', category: 'Technology', label: 'A calmer way to manage money', title: 'Make every dollar count.', description: 'See what comes in, where it goes, and what you can put aside next.', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85', background: '#111e31', ink: '#f0f5fb', accent: '#7ae3c4', links: ['Connected accounts', 'Flexible budgets', 'Savings goals'] },
  { id: 4, name: 'Elsewhere', category: 'Travel', label: 'Field guide 01 · the Azores', title: 'Get a little lost.', description: 'Self-guided escapes for people who prefer the long way home.', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85', background: '#e8ede5', ink: '#19342d', accent: '#245b47', serif: true, layout: 'travel', links: ['Volcanic lakes', 'Isle of Skye', 'The Kii Peninsula'] },
  { id: 5, name: 'Margin Notes', category: 'Culture', label: 'Independent journal · spring 2026', title: 'The case for paying attention.', description: 'Essays on the small, strange details that make an ordinary day worth remembering.', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85', background: '#f8f0dc', ink: '#35291d', accent: '#854330', serif: true, links: ['A room without clocks', 'On keeping lists', 'What we carry'] },
  { id: 6, name: 'Subtone', category: 'Culture', label: 'Sound design for curious ears', title: 'Sound with more depth.', description: 'Textured samples, field recordings, and synth patches made to be taken apart.', image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85', background: '#21182c', ink: '#f2eafd', accent: '#c89aff', links: ['Tectonic Drums', 'Soft Circuits', 'After the Rain'] },
  { id: 7, name: 'Open Archive', category: 'Culture', label: 'Online collection · 2026', title: 'Objects with a past.', description: 'Look closer at the everyday things that carry stories across generations.', image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1200&q=85', background: '#f5e6eb', ink: '#38203a', accent: '#9c466e', serif: true, links: ['A patchwork of places', 'Tools for the table', 'Family albums'] },
  { id: 8, name: 'Plot & Stem', category: 'Home & living', label: 'The small-space garden club', title: 'Grow where you are.', description: 'A season-by-season growing guide for balconies, windowsills, and tiny backyards.', image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=85', background: '#edf2c9', ink: '#263b20', accent: '#628333', links: ['Kitchen herbs', 'Leafy greens', 'Climbing beans'] },
  { id: 9, name: 'Pacework', category: 'Lifestyle', label: 'Independent running club · Chicago', title: 'Built for the long run.', description: 'A weekly run club for every pace, plus training plans for whatever comes next.', image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85', background: '#f8eee7', ink: '#27231f', accent: '#cd4029', links: ['Easy 5K', 'Track night', 'Lakefront long run'] },
  { id: 10, name: 'Kiln House', category: 'Home & living', label: 'Small-batch ceramics', title: 'Objects for ordinary days.', description: 'Wheel-thrown stoneware with soft glazes and shapes that feel good in the hand.', image: 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1200&q=85', background: '#f3eae4', ink: '#3b2c25', accent: '#a3633c', serif: true, links: ['Morning cup', 'Low bowl', 'Tall vessel'] },
  { id: 11, name: 'Small Hours', category: 'Education', label: 'Creative learning, at your own pace', title: 'Make time for a little curiosity.', description: 'Short, hands-on courses for fitting more creativity into a full week.', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85', background: '#f1eaff', ink: '#302052', accent: '#7b51c8', links: ['Draw your breakfast', 'One-page stories', 'Mix a new palette'] },
  { id: 12, name: 'Relay', category: 'Technology', label: 'Launch notes · v2.4', title: 'Ship in sync.', description: 'One workspace for product teams to connect release plans, decisions, and handoffs.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85', background: '#0d2019', ink: '#f0f7f1', accent: '#d3f46a', links: ['Shared milestones', 'Live handoffs', 'Release checklists'] },
  { id: 13, name: 'Tide Table', category: 'Lifestyle', label: 'Coastal conditions · Pacific Northwest', title: 'Know when to go.', description: 'Clear tide forecasts for days spent on the water, on the rocks, or just by the shore.', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85', background: '#e1f3f6', ink: '#173d50', accent: '#2786a0', serif: false, links: ['Port Townsend', 'Port Angeles', 'Neah Bay'] },
  { id: 14, name: 'Foxglove', category: 'Home & living', label: 'A neighborhood flower studio', title: 'Flowers, just because.', description: 'Loose, seasonal arrangements made in Brooklyn and delivered by hand.', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85', background: '#f8e5ed', ink: '#522337', accent: '#b34872', serif: true, links: ['The Posy', 'Market Bunch', 'The Arrangement'] },
  { id: 15, name: 'Glyph Supply', category: 'Culture', label: 'Independent type foundry · est. 2019', title: 'Type with a point of view.', description: 'Expressive retail typefaces and custom lettering for visual identities with something to say.', image: 'https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=1200&q=85', background: '#191817', ink: '#f4f0e8', accent: '#ffc44c', links: ['Supply Grotesk', 'Cutline Serif', 'Ledger Mono'] },
  { id: 16, name: 'Supper Club', category: 'Food & drink', label: 'Recipe club · issue 08', title: 'Make a night of it.', description: 'Cook generously, set an extra place, and spend a little longer at the table.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85', background: '#ffdda8', ink: '#492817', accent: '#bd542e', serif: true, links: ['Charred lemon beans', 'Tomato and butter rice', 'Honeyed peaches'] },
  { id: 17, name: 'Afterimage', category: 'Culture', label: 'Independent cinema · program 07', title: 'Stay for the credits.', description: 'A late-night repertory cinema for films that linger long after the lights come up.', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=85', background: '#241721', ink: '#fbefed', accent: '#ff9a85', links: ['In the Mood for Love', 'Paris, Texas', 'The Gleaners and I'] },
  { id: 18, name: 'Canopy Index', category: 'Technology', label: 'Urban forestry observatory', title: 'See the city through its trees.', description: 'An open data project tracking shade, tree health, and access to urban green space.', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85', background: '#ecf4e8', ink: '#213d2b', accent: '#4a8759', links: ['28.4% tree canopy', '82,416 mapped trees', '11 priority districts'] },
  { id: 19, name: 'Still Room', category: 'Home & living', label: 'Interior practice · established 2015', title: 'Rooms to exhale in.', description: 'Warm, pared-back interiors designed around the way you actually live.', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85', background: '#f0ece4', ink: '#393127', accent: '#8d704f', serif: true, links: ['A light-filled loft', 'The garden apartment', 'House of rest'] },
  { id: 20, name: 'Blue Note Radio', category: 'Culture', label: 'Listener-supported jazz radio', title: 'Good music. All night.', description: 'Broadcasting jazz, soul, and the records that connect them. Live from 6 PM to late.', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85', background: '#122b4d', ink: '#f0f4fc', accent: '#83aeff', links: ['The Warm-Up', 'Blue Hour', 'After Midnight'] },
];

const designConcepts = concepts.map((concept) => ({
  ...concept,
  image: `/designs/design-${concept.id}.png`,
}));

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly concepts = designConcepts;
  readonly categories = ['All concepts', 'Culture', 'Food & drink', 'Home & living', 'Technology', 'Travel', 'Lifestyle', 'Education'];
  readonly activeCategory = signal('All concepts');
  readonly query = signal('');
  readonly selected = signal<Concept | null>(null);
  readonly filteredConcepts = computed(() => {
    const category = this.activeCategory();
    const query = this.query().trim().toLowerCase();
    return this.concepts.filter((concept) =>
      (category === 'All concepts' || concept.category === category) &&
      (!query || `${concept.name} ${concept.category} ${concept.title} ${concept.label}`.toLowerCase().includes(query)),
    );
  });

  openPreview(concept: Concept): void { this.selected.set(concept); }
  closePreview(): void { this.selected.set(null); }
  movePreview(direction: -1 | 1): void {
    const current = this.selected();
    if (!current) return;
    const index = this.concepts.findIndex((concept) => concept.id === current.id);
    this.selected.set(this.concepts[(index + direction + this.concepts.length) % this.concepts.length]);
  }
}
