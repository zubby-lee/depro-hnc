import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowUpRight, CalendarDays, Clock3, MapPin, Menu, X,
  Instagram, Phone, Utensils, Music2, Gamepad2, Martini, Sparkles
} from 'lucide-react'

const experiences = [
  {
    number: '01',
    title: 'Nightlife & Music',
    description: 'Good music, resident DJs and lively nights made for unforgettable moments.',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=85',
    icon: Music2,
  },
  {
    number: '02',
    title: 'Food & Dining',
    description: 'Settle in, explore the menu and enjoy delicious dishes in a vibrant setting.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85',
    icon: Utensils,
  },
  {
    number: '03',
    title: 'Hookah & Lounge',
    description: 'Unwind with friends and enjoy the relaxed side of the DEPRO experience.',
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=85',
    icon: Martini,
  },
  {
    number: '04',
    title: 'Games & Recreation',
    description: 'Bring your competitive side for snooker, tennis and more ways to play.',
    image: 'https://images.unsplash.com/photo-1600628422019-6c5f8a5a1b9b?auto=format&fit=crop&w=1000&q=85',
    icon: Gamepad2,
  },
]

const events = [
  {
    tag: 'EVENT SPOTLIGHT',
    title: 'Elevated Nights',
    date: 'Event dates announced on Instagram',
    description: 'Live performances, DJs, great company and an atmosphere worth stepping out for.',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85',
  },
  {
    tag: 'YOUR CELEBRATION',
    title: 'Make it a DEPRO moment',
    date: 'Private enquiries welcome',
    description: 'Talk to the team about birthdays, group hangouts and special occasions.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
  },
]

const gallery = [
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=900&q=85',
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  const whatsappNumber = '2347044596611' // Confirm this number with DEPRO before launch.
  const bookingMessage = encodeURIComponent('Hello DEPRO HUB N CHILL, I would like to make a reservation. Please share your availability and booking details.')
  const bookingLink = `https://wa.me/${whatsappNumber}?text=${bookingMessage}`

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090909]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
          <a href="#home" className="flex items-center gap-3" onClick={closeMenu}>
            <img src={`${import.meta.env.BASE_URL}depro-logo.png`} alt="DEPRO HUB N CHILL logo" className="h-12 w-12 rounded-md object-contain" />
            <span className="hidden text-[11px] font-semibold uppercase tracking-[.28em] text-white/80 sm:block">Hub n Chill</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {['Home', 'Experience', 'Events', 'Gallery', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-semibold uppercase tracking-[.16em] text-white/65 transition hover:text-[#e8c66a]">{item}</a>
            ))}
          </nav>

          <a href={bookingLink} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-[#d7b45d] px-5 py-3 text-[11px] font-bold uppercase tracking-[.14em] text-black transition hover:bg-[#f0d68d] md:inline-flex">
            Reserve a table <ArrowUpRight size={14} />
          </a>

          <button aria-label={menuOpen ? 'Close menu' : 'Open menu'} className="rounded-full border border-white/15 p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#090909] px-6 py-5 md:hidden">
            {['Home', 'Experience', 'Events', 'Gallery', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu} className="block border-b border-white/10 py-3 text-sm uppercase tracking-widest text-white/80">{item}</a>
            ))}
            <a href={bookingLink} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#e8c66a]">Reserve a table <ArrowUpRight size={16} /></a>
          </nav>
        )}
      </header>

      <section id="home" className="relative flex min-h-[760px] items-end pt-28 sm:min-h-[850px]">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2200&q=90" alt="Atmospheric lounge interior" className="hero-image h-full w-full object-cover opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-black/35" />
          <div className="absolute inset-0 bg-[#24132c]/20 mix-blend-screen" />
        </div>

        <div className="hero-content relative mx-auto grid w-full max-w-7xl gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:pb-28">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d7b45d]/40 bg-black/35 px-4 py-2 text-[10px] font-bold uppercase tracking-[.24em] text-[#f0d68d]">
              <Sparkles size={13} /> Premium nightlife · FHA Lugbe, Abuja
            </div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[.35em] text-white/65">Your night. Your vibe. Your experience.</p>
            <h1 className="font-display text-5xl font-semibold leading-[.98] tracking-tight sm:text-7xl lg:text-8xl">
              MAKE ROOM<br />FOR <span className="gold-text italic">GOOD TIMES.</span>
            </h1>
            <p className="mt-7 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
              From vibrant nights and delicious dining to games, good music and great company — discover a place to unwind your way.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#experience" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#d7b45d] px-7 py-4 text-xs font-bold uppercase tracking-[.16em] text-black transition hover:-translate-y-1 hover:bg-[#f0d68d]">Explore the experience <ArrowUpRight size={16} /></a>
              <a href={bookingLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 bg-white/5 px-7 py-4 text-xs font-bold uppercase tracking-[.16em] text-white transition hover:border-[#d7b45d] hover:text-[#f0d68d]">Make a reservation</a>
            </div>
          </div>

          <div className="hidden justify-self-end lg:block">
            <div className="w-64 border-l border-[#d7b45d]/60 pl-6">
              <p className="text-[10px] uppercase tracking-[.3em] text-[#e8c66a]">Find your way here</p>
              <p className="mt-3 font-display text-2xl">163 First Avenue</p>
              <p className="mt-1 text-sm text-white/55">FHA Lugbe, Abuja, Nigeria</p>
              <div className="mt-5 flex items-center gap-2 text-xs text-white/65"><Clock3 size={14} className="text-[#e8c66a]" /> Daily from 4:00 PM*</div>
            </div>
          </div>
        </div>
        <a href="#about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[9px] uppercase tracking-[.3em] text-white/45 sm:flex">Scroll to explore <ArrowDown size={13} /></a>
      </section>

      <section id="about" className="reveal section-wrap grid gap-12 py-24 lg:grid-cols-2 lg:items-center lg:py-32">
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85" alt="Warm hospitality lounge interior" className="aspect-[4/5] w-full object-cover" />
          <div className="absolute -bottom-5 -right-3 border border-[#d7b45d]/50 bg-[#111] px-6 py-5 sm:-right-6">
            <p className="font-display text-3xl text-[#e8c66a]">DEPRO</p>
            <p className="mt-1 text-[9px] uppercase tracking-[.25em] text-white/60">Hub n Chill</p>
          </div>
        </div>
        <div className="lg:pl-8">
          <p className="eyebrow">A place for every kind of good time</p>
          <h2 className="section-title mt-5">More than a spot.<br /><span className="gold-text italic">It's a feeling.</span></h2>
          <p className="mt-7 text-sm leading-8 text-white/65">DEPRO HUB N CHILL brings together the things that make time out memorable: music, food, recreation and a welcoming place to connect. Whether you're planning a relaxed evening or a lively night out, there's room to make it yours.</p>
          <p className="mt-4 text-xs leading-6 text-white/45">This introduction is proposed website copy and should be reviewed by DEPRO management before publication.</p>
          <a href="#experience" className="mt-8 inline-flex items-center gap-3 border-b border-[#d7b45d] pb-2 text-xs font-bold uppercase tracking-[.17em] text-[#e8c66a]">Discover what we offer <ArrowUpRight size={15} /></a>
        </div>
      </section>

      <section id="experience" className="reveal bg-[#111] py-24 sm:py-28">
        <div className="section-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="eyebrow">The DEPRO experience</p><h2 className="section-title mt-4">Find your <span className="gold-text italic">kind of fun.</span></h2></div>
            <p className="max-w-sm text-sm leading-7 text-white/55">Different moods, one destination. Explore the experiences available at DEPRO HUB N CHILL.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {experiences.map(({ number, title, description, image, icon: Icon }) => (
              <article key={number} className="group experience-card">
                <div className="relative overflow-hidden">
                  <img src={image} alt={title} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-transparent" />
                  <span className="absolute left-5 top-5 text-xs tracking-widest text-[#f0d68d]">{number}</span>
                  <Icon className="absolute right-5 top-5 text-white/80" size={20} />
                  <div className="absolute bottom-0 p-6">
                    <h3 className="font-display text-2xl">{title}</h3>
                    <p className="mt-3 text-xs leading-6 text-white/65">{description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[10px] leading-5 text-white/35">Service imagery is illustrative. Replace with DEPRO's own photographs and confirm the current availability of each experience.</p>
        </div>
      </section>

      <section id="events" className="reveal section-wrap py-24 sm:py-28">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="eyebrow">Make a date of it</p><h2 className="section-title mt-4">Nights worth <span className="gold-text italic">talking about.</span></h2></div>
          <p className="max-w-sm text-sm leading-7 text-white/55">From special events to your own celebrations, make your next occasion one to remember.</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {events.map((event) => (
            <article key={event.title} className="group event-card grid overflow-hidden border border-white/10 bg-[#111] sm:grid-cols-[.9fr_1.1fr]">
              <div className="overflow-hidden"><img src={event.image} alt="" className="h-full min-h-64 w-full object-cover transition duration-700 group-hover:scale-105" /></div>
              <div className="flex flex-col justify-center p-7 sm:p-9">
                <p className="text-[9px] font-bold tracking-[.25em] text-[#e8c66a]">{event.tag}</p>
                <h3 className="mt-4 font-display text-3xl">{event.title}</h3>
                <p className="mt-3 flex items-center gap-2 text-[11px] text-white/45"><CalendarDays size={14} /> {event.date}</p>
                <p className="mt-5 text-sm leading-7 text-white/60">{event.description}</p>
                <a href={bookingLink} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.17em] text-[#e8c66a]">Make an enquiry <ArrowUpRight size={14} /></a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-[10px] text-white/35">Event names, dates and availability should be updated and approved by management before launch.</p>
      </section>

      <section className="reveal bg-[#111] py-24">
        <div className="section-wrap">
          <div className="text-center"><p className="eyebrow">A taste of the good life</p><h2 className="section-title mt-4">Good food. <span className="gold-text italic">Great company.</span></h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55">Explore the food and drink offering at DEPRO. Ask the team for the latest menu and availability.</p></div>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85',
              'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=800&q=85',
              'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=800&q=85',
              'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=85',
            ].map((src, i) => <img key={src} src={src} alt={`Food and drinks inspiration ${i + 1}`} className="aspect-square w-full object-cover" />)}
          </div>
          <p className="mt-5 text-center text-[10px] text-white/35">Illustrative food and drink imagery. Actual menu items and prices to be supplied by DEPRO.</p>
        </div>
      </section>

      <section id="gallery" className="reveal section-wrap py-24 sm:py-28">
        <div className="flex items-end justify-between gap-4"><div><p className="eyebrow">Inside the vibe</p><h2 className="section-title mt-4">The DEPRO <span className="gold-text italic">moments.</span></h2></div><a href="https://www.instagram.com/depro_hub_n_chill/" target="_blank" rel="noreferrer" className="hidden items-center gap-2 text-xs text-[#e8c66a] sm:inline-flex">Instagram <Instagram size={16} /></a></div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {gallery.map((src, i) => <img key={src} src={src} alt={`DEPRO gallery placeholder ${i + 1}`} className={`gallery-image w-full object-cover ${i === 1 ? 'aspect-[3/4]' : 'aspect-square'}`} />)}
        </div>
        <p className="mt-5 text-[10px] text-white/35">Replace these sample images with approved photographs and videos from the actual venue.</p>
      </section>

      <section id="contact" className="reveal relative border-y border-[#d7b45d]/20 bg-[#17131a] py-24 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(115,60,130,.22),transparent_35%)]" />
        <div className="section-wrap relative grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div><p className="eyebrow">Your next good time starts here</p><h2 className="section-title mt-5">Come through.<br /><span className="gold-text italic">We'll save you a spot.</span></h2><p className="mt-6 max-w-lg text-sm leading-7 text-white/60">Planning a night out, a group hangout or a special celebration? Reach out to the DEPRO team to make an enquiry.</p><a href={bookingLink} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d7b45d] px-7 py-4 text-xs font-bold uppercase tracking-[.15em] text-black transition hover:bg-[#f0d68d]">Chat on WhatsApp <ArrowUpRight size={15} /></a></div>
          <div className="grid content-center gap-7">
            <div className="flex gap-4"><MapPin className="mt-1 text-[#e8c66a]" /><div><p className="text-xs font-bold uppercase tracking-widest">Visit us</p><p className="mt-2 text-sm leading-6 text-white/60">163 First Avenue, FHA Lugbe,<br />Abuja, Nigeria</p></div></div>
            <div className="flex gap-4"><Clock3 className="mt-1 text-[#e8c66a]" /><div><p className="text-xs font-bold uppercase tracking-widest">Opening hours</p><p className="mt-2 text-sm text-white/60">Daily from 4:00 PM*</p></div></div>
            <div className="flex gap-4"><Phone className="mt-1 text-[#e8c66a]" /><div><p className="text-xs font-bold uppercase tracking-widest">Reservations</p><p className="mt-2 text-sm text-white/60">Confirm the official booking contact with management.</p></div></div>
            <a href="https://www.google.com/maps/search/?api=1&query=163+First+Avenue+FHA+Lugbe+Abuja" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#e8c66a]">Get directions <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </section>

      <footer className="bg-[#070707] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3"><img src={`${import.meta.env.BASE_URL}depro-logo.png`} alt="" className="h-12 w-12 rounded object-contain" /><div><p className="font-display text-lg">DEPRO HUB N CHILL</p><p className="text-[9px] uppercase tracking-[.2em] text-white/40">Your night. Your vibe.</p></div></div>
          <p className="text-[10px] text-white/35">© {new Date().getFullYear()} DEPRO HUB N CHILL. All rights reserved.</p>
          <a href="https://www.instagram.com/depro_hub_n_chill/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs text-white/60 transition hover:text-[#e8c66a]"><Instagram size={16} /> Follow on Instagram</a>
        </div>
        <p className="mx-auto mt-7 max-w-7xl text-center text-[9px] leading-5 text-white/25">Unofficial concept website created for demonstration purposes. Not affiliated with or endorsed by DEPRO HUB N CHILL. All business details, imagery, event information and contact details must be approved before public launch.</p>
      </footer>
    </main>
  )
}

export default App