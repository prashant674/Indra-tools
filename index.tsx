import { AuthControls } from '@/components/auth-controls';
import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Check, Crosshair, Cog, ShieldCheck, Layers3, Users, Phone, MapPin, Menu, X, MessageCircle, MoveUpRight, Plus } from 'lucide-react';
import hero from '@/assets/cnc-hero.asset.json';
import tools from '@/assets/cutting-tools.asset.json';
import workshop from '@/assets/workshop.asset.json';
import cncMachining from '@/assets/cnc-machining.asset.json';
import cncMachine from '@/assets/cnc-machine.asset.json';
import cvmCutting from '@/assets/cvm-cutting.asset.json';
import cvmMachine from '@/assets/cvm-machine.asset.json';
import { enquirySchema, productCategories } from '@/lib/enquiry';
import { submitEnquiry } from '@/lib/enquiry.functions';
import { ManufacturingDetails } from '@/components/manufacturing-details';

const SITE_URL = 'https://indra-tools-showcase.lovable.app/';
const title = 'Indra Tools | CNC & CVM Machine Manufacturer in Maharashtra';
const description = 'Indra Tools is an industrial machinery manufacturer in Chhatrapati Sambhajinagar, Maharashtra, offering CNC machines, CVM metal profile cutting machines and precision engineering solutions.';
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}#organization`,
      name: 'Indra Tools',
      url: SITE_URL,
      telephone: '+91 9579245004',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chhatrapati Sambhajinagar',
        addressRegion: 'Maharashtra',
        postalCode: '431001',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}#localbusiness`,
      name: 'Indra Tools',
      description,
      url: SITE_URL,
      telephone: '+91 9579245004',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chhatrapati Sambhajinagar',
        addressRegion: 'Maharashtra',
        postalCode: '431001',
        addressCountry: 'IN',
      },
    },
  ],
};

export const Route = createFileRoute('/')({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:locale', content: 'en_IN' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ],
    links: [{ rel: 'canonical', href: SITE_URL }],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(structuredData) }],
  }),
  component: Home,
});
const navigation = [['Home','home'], ['About Us','about'], ['Products','products'], ['Technology','technology'], ['Gallery','gallery'], ['Contact','contact']] as const;
const products = [
  { title: productCategories[0], image: tools.url, alt: 'Illustrative heavy-duty industrial cutting tools for manufacturing applications', description: 'Industrial-grade tooling for the demands of heavy-duty manufacturing applications.', tag: 'STRENGTH IN EVERY DETAIL', position: 'center' },
  { title: productCategories[1], image: cvmMachine.url, alt: 'Supplied CVM metal profile cutting machine for drawer channel and sliding window applications', description: 'Precision metal profile and channel cutting for furniture fittings, drawer sliding systems and sliding window applications.', tag: 'ACCURACY AT THE CUTTING EDGE', position: 'center' },
  { title: productCategories[2], image: cncMachine.url, alt: 'Supplied CNC machine with control panel for precision industrial machining', description: 'CNC machinery and precision machining solutions for modern manufacturing requirements.', tag: 'ENGINEERING MEETS TECHNOLOGY', position: 'center' },
  { title: productCategories[3], image: tools.url, alt: 'Illustrative industrial tools for custom precision engineering solutions', description: 'Custom industrial tooling and manufacturing solutions shaped around your requirements.', tag: 'YOUR REQUIREMENT. OUR FOCUS.', position: 'right' },
];
function Brand() { return <span className="brand"><span className="brand-symbol" aria-hidden="true">I<span>T</span></span><span><strong>INDRA<span>TOOLS</span></strong><small>PRECISION. POWER. PERFORMANCE.</small></span></span>; }
function Eyebrow({ children }: { children: React.ReactNode }) { return <div className="eyebrow"><span />{children}</div>; }
function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [hydrated, setHydrated] = useState(false);
  const [requirement, setRequirement] = useState('General Enquiry');
  const [formError, setFormError] = useState('');
  const [galleryImage, setGalleryImage] = useState<{ image: string; title: string; alt: string } | null>(null);
  const save = useServerFn(submitEnquiry);
  const mutation = useMutation({ mutationFn: save });
  useEffect(() => { setHydrated(true); const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id); }, { rootMargin: '-20% 0px -55% 0px' }); for (const [,id] of navigation) { const section = document.getElementById(id); if (section) observer.observe(section); } return () => observer.disconnect(); }, []);
  useEffect(() => { if (!galleryImage) return; const previousFocus = document.activeElement; const previousOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setGalleryImage(null); if (event.key === 'Tab') { event.preventDefault(); document.querySelector<HTMLButtonElement>('[aria-label="Close image"]')?.focus(); } }; document.addEventListener('keydown', close); return () => { document.removeEventListener('keydown', close); document.body.style.overflow = previousOverflow; if (previousFocus instanceof HTMLElement) previousFocus.focus(); }; }, [galleryImage]);
  const enquire = (title: string) => { setRequirement(title); mutation.reset(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); };
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); if (mutation.isPending) return; const form = new FormData(event.currentTarget); const parsed = enquirySchema.safeParse(Object.fromEntries(form));
    if (!parsed.success) { setFormError(parsed.error.issues[0]?.message ?? 'Please check your enquiry.'); return; } setFormError(''); mutation.mutate({ data: parsed.data });
  };
  const gallery = [
    { image: cncMachine.url, title: 'CNC machinery', alt: 'Supplied CNC machine with control panel and status light', fit: 'contain' },
    { image: cncMachining.url, title: 'CNC machining and equipment', alt: 'CNC drill machining a clamped aluminium block beside a vertical machining centre', fit: 'contain' },
    { image: cvmMachine.url, title: 'CVM machine', alt: 'Supplied CVM machine for precision metal profile and channel cutting', fit: 'contain' },
    { image: cvmCutting.url, title: 'CVM machinery in the workshop', alt: 'CVM machinery for precision metal cutting in an industrial workshop', fit: 'cover' },
  ] as const;
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="topbar"><div className="container"><span><MapPin size={12} /> Chhatrapati Sambhajinagar, Maharashtra, India</span><a href="tel:+919579245004"><Phone size={12} /> +91 9579245004 <ArrowUpRight size={12} /></a></div></div>
    <header className="site-header"><div className="container nav-row"><a href="#home" aria-label="INDRA TOOLS home"><Brand /></a><nav aria-label="Main navigation">{navigation.map(([name,id]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{name}</a>)}</nav><AuthControls /><a className="button quote-button" href="#contact">Request a Quote <ArrowUpRight size={17} /></a><button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>{menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map(([name,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{name}<ArrowUpRight size={15} /></a>)}</nav>}</header>
    <main id="main">
      <section id="home" className="hero"><img className="hero-image" src={hero.url} alt="Illustrative CNC spindle machining a precision steel component" fetchPriority="high" /><div className="hero-shade" /><div className="container hero-content"><Eyebrow>CNC & CVM MACHINE MANUFACTURER IN MAHARASHTRA</Eyebrow><h1>PRECISION<br />ENGINEERING.<br /><span>SHARP PERFORMANCE.</span></h1><p>Indra Tools is an industrial machinery manufacturer in India, offering CNC machines, CVM metal profile cutting machines and precision metal cutting solutions from Chhatrapati Sambhajinagar, Maharashtra.</p><div className="hero-buttons"><a className="button" href="#products">Explore Our Products <ArrowUpRight size={19} /></a><a className="button button-outline" href="#contact">Get In Touch <ArrowRight size={17} /></a></div><div className="hero-label"><span className="status-dot" /> PRECISION AT THE HEART OF EVERYTHING</div></div><div className="container hero-bottom"><a href="#about"><span className="scroll-circle"><ChevronDown size={16} /></span> SCROLL TO EXPLORE</a><span>INDUSTRIAL TOOLING <span className="slash">/</span> ADVANCED MANUFACTURING</span></div><span className="hero-side">INDRA TOOLS — ENGINEERING POSSIBILITIES</span></section>
      <div className="expertise-strip"><div className="container">{[[Crosshair,'Precision Engineering'],[Cog,'Advanced Industrial Tooling'],[ShieldCheck,'Quality-Focused Manufacturing'],[Layers3,'Custom Manufacturing Solutions']].map(([Icon,title],i) => { const ItemIcon = Icon as typeof Cog; return <div key={i}><ItemIcon size={21} /><span>{String(title)}</span><span className="strip-plus">+</span></div>; })}</div></div>
      <section id="about" className="section about-section"><div className="container about-grid"><div className="about-photo"><img src={workshop.url} alt="Illustrative CNC manufacturing workshop for precision metal cutting solutions" loading="lazy" /><div className="photo-caption"><span className="caption-icon"><Cog size={25} /></span><span>BUILT ON PRECISION.<br /><strong>DRIVEN BY ENGINEERING.</strong></span><ArrowUpRight size={24} /></div><span className="photo-corner" /></div><div className="about-copy"><Eyebrow>ABOUT INDRA TOOLS</Eyebrow><h2>Engineering Precision.<br /><span>Delivering Excellence.</span></h2><p>As a CNC machine manufacturer in Maharashtra, INDRA TOOLS brings a precision-focused approach to industrial tooling, cutting applications and CNC machine manufacturing.</p><p>Based in Chhatrapati Sambhajinagar, Maharashtra, our focus is simple: quality-oriented engineering and reliable solutions built around the needs of modern industry.</p><div className="about-checks">{['Precision-focused manufacturing','Advanced industrial tooling','Customer-focused solutions','Quality-oriented engineering'].map(text => <span key={text}><Check size={15} />{text}</span>)}</div><a className="text-link" href="#contact">Discover What We Can Do Together <ArrowUpRight size={18} /></a></div></div></section>
      <section id="products" className="section products-section"><div className="container"><div className="section-heading"><div><Eyebrow>OUR PRODUCTS & SERVICES</Eyebrow><h2>Built for Industry.<br /><span>Engineered for Your Needs.</span></h2></div><p>From heavy-duty tooling to precision cutting, explore solutions focused on the way you manufacture.</p></div><div className="product-grid">{products.map((product,i) => <article className="product-card" key={product.title}><div className={`product-image ${i === 1 || i === 2 ? 'supplied-machine' : ''}`}><img src={product.image} alt={product.alt} loading="lazy" style={{ objectPosition: product.position }} /><span className="product-number">0{i+1}</span><ArrowUpRight className="product-arrow" size={20} /></div><div className="product-body"><small>{product.tag}</small><h3>{product.title}</h3><p>{product.description}</p><button className="text-link" onClick={() => enquire(product.title)}>Enquire Now <ArrowRight size={16} /></button></div></article>)}</div><p className="image-disclaimer">CNC and CVM images supplied for this showcase; other product images are illustrative. Product details and suitability are discussed for your specific requirement.</p><ManufacturingDetails onEnquire={enquire} /></div></section>
      <section id="technology" className="technology-section"><div className="container technology-grid"><div><Eyebrow>PRECISION CUTTING TECHNOLOGY</Eyebrow><h2>Engineered for Precision.<br />Built for <span>Sharp Performance.</span></h2><p>At Indra Tools, precision is at the heart of our manufacturing approach. Our cutting solutions focus on accuracy, clean cutting performance and consistent results for demanding industrial applications.</p><div className="tech-features"><span><Crosshair size={23} />Focused Accuracy</span><span><Layers3 size={23} />Clean Cutting Edges</span><span><Cog size={23} />Consistent Performance</span></div><a className="button" href="#contact">Discuss Your Requirement <ArrowUpRight size={18} /></a></div><div className="technology-photo"><img src={cvmCutting.url} alt="Supplied CVM machine for metal profile cutting in an industrial workshop" loading="lazy" width={515} height={388} /><span className="tech-cross top"><Plus /></span><span className="tech-cross bottom"><Plus /></span><span className="tech-caption">THE DETAIL MAKES THE DIFFERENCE.</span></div></div></section>
      <section className="section why-section"><div className="container"><div className="center-heading"><Eyebrow>THE INDRA TOOLS APPROACH</Eyebrow><h2>Precision You Can Build On.</h2><p>A practical engineering approach. A clear focus on your manufacturing needs.</p></div><div className="why-grid">{[{icon:Crosshair,title:'Precision Engineering',text:'Attention to the details that matter in every application.'},{icon:ShieldCheck,title:'Quality-Focused Manufacturing',text:'A quality-oriented approach to industrial manufacturing.'},{icon:Cog,title:'Industrial-Grade Solutions',text:'Tooling focused on demanding industrial requirements.'},{icon:Layers3,title:'Reliable Performance',text:'A focus on consistency in your cutting applications.'},{icon:Users,title:'Customer-Centric Approach',text:'Your requirements guide our manufacturing solutions.'}].map(item => <div key={item.title}><item.icon size={30} strokeWidth={1.4} /><h3>{item.title}</h3><p>{item.text}</p></div>)}</div></div></section>
      <section id="gallery" className="section gallery-section"><div className="container"><div className="section-heading"><div><Eyebrow>MANUFACTURING GALLERY</Eyebrow><h2>A Closer Look at <span>Precision.</span></h2></div><p>Machinery. Materials. The art of manufacturing.<br />Explore our industrial visual showcase.</p></div><div className="gallery-grid">{gallery.map((item,i) => <button key={item.title} aria-label={`View ${item.title}`} onClick={() => setGalleryImage(item)}><img src={item.image} alt={item.alt} loading="lazy" style={{ objectPosition: 'center', objectFit: item.fit }} /><span>{item.title}<MoveUpRight size={19} /></span></button>)}</div><p className="image-disclaimer">Machinery images supplied for the INDRA TOOLS showcase. Contact us to discuss your specific requirements.</p></div></section>
      <section id="contact" className="section contact-section"><div className="container contact-grid"><div><Eyebrow>LET’S TALK ENGINEERING</Eyebrow><h2>Let's Build Something<br /><span>Precise Together.</span></h2><p>Tell us what you need. Let’s discuss the right tooling and manufacturing solution for your application.</p><div className="contact-details"><a href="tel:+919579245004"><span className="contact-icon"><Phone size={20} /></span><span><small>CALL US DIRECTLY</small><strong>+91 9579245004</strong></span><ArrowUpRight size={19} /></a><div><span className="contact-icon"><MapPin size={21} /></span><span><small>FIND US IN MAHARASHTRA</small><strong>Chhatrapati Sambhajinagar</strong><p>{'Maharashtra – 431001, India\n\n\n\n\nCo \n\n\n\n\nCO-FOUNDER - Prashant gayral '}</p></span></div></div><a className="button whatsapp-contact" href="https://wa.me/919579245004" target="_blank" rel="noreferrer"><MessageCircle size={19} /> Enquire on WhatsApp <ArrowUpRight size={17} /></a><div className="map-placeholder"><MapPin size={25} /><div><strong>Chhatrapati Sambhajinagar, Maharashtra</strong><span>Exact business location to be added.</span></div><a href="https://www.google.com/maps/search/?api=1&query=Chhatrapati+Sambhajinagar+Maharashtra+431001" target="_blank" rel="noreferrer" aria-label="View Chhatrapati Sambhajinagar on Google Maps"><ArrowUpRight size={21} /></a></div></div><div className="enquiry-panel"><h3>Send a Business Enquiry</h3><p>Share your requirements with our team.</p>{mutation.data?.ok ? <div className="form-success" role="status"><ShieldCheck size={38} /><h3>Enquiry received.</h3><p>{mutation.data.message}</p><button className="text-link" onClick={() => mutation.reset()}>Send another enquiry <ArrowRight size={16} /></button></div> : <form onSubmit={onSubmit}><div className="form-row"><label>Your Name <span>*</span><input name="name" placeholder="Full name" required minLength={2} maxLength={100} autoComplete="name" /></label><label>Phone Number <span>*</span><input name="phone" type="tel" placeholder="Your contact number" required maxLength={20} autoComplete="tel" /></label></div><label>Email Address <span>*</span><input name="email" type="email" placeholder="you@company.com" required maxLength={255} autoComplete="email" /></label><label>Product Requirement <span>*</span><select name="product_requirement" value={requirement} onChange={e => setRequirement(e.target.value)}><option>General Enquiry</option>{productCategories.map(title => <option key={title}>{title}</option>)}</select></label><label>Your Message <span>*</span><textarea name="message" placeholder="Tell us about your application or requirement…" required minLength={10} maxLength={3000} rows={4} /></label><div className="form-trap" aria-hidden="true"><label>Leave this field empty<input name="trap" tabIndex={-1} autoComplete="off" /></label></div>{(formError || mutation.isError || mutation.data?.ok === false) && <p className="form-error" role="alert">{formError || mutation.data?.message || 'Could not send your enquiry. Please try again or call us.'}</p>}<button className="button submit-button" type="submit" disabled={!hydrated || mutation.isPending}>{mutation.isPending ? 'Sending Enquiry…' : 'Submit Enquiry'}<ArrowUpRight size={19} /></button><small className="form-note">Your contact details are used to respond to your business enquiry.</small></form>}</div></div></section>
    </main>
    <footer className="footer"><div className="container footer-grid"><div><a href="#home" aria-label="INDRA TOOLS home"><Brand /></a><p>Precision-focused industrial tooling, cutting solutions and CNC manufacturing. Engineering possibilities, together.</p><a className="footer-social" href="https://wa.me/919579245004" target="_blank" rel="noreferrer" aria-label="Contact INDRA TOOLS on WhatsApp"><MessageCircle size={19} /></a></div><div><h4>QUICK LINKS</h4>{navigation.slice(1).map(([name,id]) => <a key={id} href={`#${id}`}>{name}</a>)}</div><div><h4>OUR SOLUTIONS</h4>{productCategories.map(title => <a key={title} href="#contact" onClick={() => setRequirement(title)}>{title}</a>)}</div><div><h4>GET IN TOUCH</h4><a href="tel:+919579245004"><Phone size={14} /> +91 9579245004</a><p><MapPin size={15} /> Chhatrapati Sambhajinagar,<br />Maharashtra – 431001, India</p><a className="footer-enquire" href="#contact">Let’s talk about your project <ArrowUpRight size={15} /></a></div></div><div className="container footer-bottom"><span>© 2026 INDRA TOOLS. All Rights Reserved.</span><span>PRECISION ENGINEERING. SHARP PERFORMANCE.</span><a href="#home" aria-label="Back to top"><ArrowUpRight size={18} /></a></div></footer>
    <a className="floating-whatsapp" href="https://wa.me/919579245004" target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry"><MessageCircle size={27} /></a>
    {galleryImage && <div className="gallery-modal" onClick={() => setGalleryImage(null)}><section role="dialog" aria-modal="true" aria-label={galleryImage.title} onClick={e => e.stopPropagation()}><button autoFocus onClick={() => setGalleryImage(null)} aria-label="Close image"><X /></button><img src={galleryImage.image} alt={galleryImage.alt} /><h3>{galleryImage.title}</h3><p>Supplied machinery image</p></section></div>}
  </>;
}
