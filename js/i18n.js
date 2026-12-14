/* ==========================================================================
   OTW HAIRSTUDIO, teks versi Bahasa Inggris

   Cara kerja:
   - Teks Bahasa Indonesia ditulis langsung di index.html.
   - Elemen yang bisa diterjemahkan punya atribut data-i18n="kunci".
     Teks Inggrisnya ada di bawah dengan kunci yang sama.
   - Atribut juga bisa diterjemahkan: data-i18n-alt, data-i18n-label (aria-label),
     data-i18n-placeholder, data-i18n-title, data-i18n-href, data-i18n-caption.
   - Kalau sebuah kunci tidak ada di sini, teks Indonesianya yang dipakai.
   - Teks yang dibuat oleh JavaScript (status buka, pesan form, isi pesan
     WhatsApp) ada di js/main.js, bagian TEXT.

   Kalau mengubah teks Indonesia di index.html, ubah juga versi Inggrisnya di sini.
   ========================================================================== */
window.OTW_I18N = {
  en: {
    'meta.title': 'OTW Hairstudio | Professional Barber in Subang',
    'meta.desc': 'OTW Hairstudio, a professional barber on Jl. Perumnas Raya, Karanganyar, Subang (Lapangan Dolog area). Open 09.00 to 21.00. Book via WhatsApp 0895-1025-9229.',
    'skip': 'Skip to main content',
    'intro.push': 'PUSH',
    'lang': 'Choose language',

    /* Navigasi */
    'logo': 'OTW Hairstudio, back to top',
    'nav.main': 'Main navigation',
    'nav.mobile': 'Mobile navigation',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.prices': 'Prices',
    'nav.team': 'Team',
    'nav.gallery': 'Gallery',
    'nav.location': 'Location',
    'nav.book': 'Book now',
    'm.about': '<span>01</span>About',
    'm.services': '<span>02</span>Services',
    'm.prices': '<span>03</span>Prices',
    'm.team': '<span>04</span>Team',
    'm.gallery': '<span>05</span>Gallery',
    'm.location': '<span>06</span>Location',
    'm.book': '<span>07</span>Book now',

    /* Dipakai di beberapa tempat */
    'hours': 'Opening hours',
    'to': 'to',
    'from': 'from',
    'address': 'Address',
    'contact': 'Contact',
    'everyday': 'Every day',
    'toTop': 'Back to top',

    /* Hero */
    'hero.img1': 'Barber trimming a customer\'s beard with scissors',
    'hero.img2': 'Taper cut in progress at the back of the head',
    'hero.img3': 'Customer getting a razor shave',
    'hero.loc': 'Subang, West Java',
    'hero.lead': 'Professional barber on Jl. Perumnas Raya, near Lapangan Dolog. Walk in scruffy, walk out sharp.',
    'hero.wa': 'Book via WhatsApp',
    'hero.waHref': 'https://wa.me/6289510259229?text=Hi%20OTW%20Hairstudio%2C%20I%20would%20like%20to%20book%20a%20haircut.',
    'hero.prices': 'See the price list',

    /* Tentang */
    'about.kicker': '<span>01</span> About us',
    'about.title': 'Stop in for a moment, head back out <em>looking sharper.</em>',
    'about.lead': 'We\'re called OTW, short for "on the way", because you\'re always heading somewhere: to the office, to campus, to a wedding, or just out on a Saturday night. We\'re on Jl. Perumnas Raya, near Lapangan Dolog, a place to stop before you carry on.',
    'about.body': 'Before we start, we talk through the style you want, the shape of your head, and how often you have time to keep your hair tidy. Only then do the scissors and clipper get to work. The result is a cut that looks good today and still looks neat next week.',
    'about.img1': 'Customer getting a razor shave',
    'about.img2': 'Pomade for styling hair',
    'about.img3': 'Barbershop interior with barber chairs',
    'about.img4': 'Fade being cut with a clipper',

    /* Layanan */
    'services.kicker': '<span>02</span> Services',
    'services.title': 'From a simple trim to a precise <em>skin fade.</em>',
    'svc1': 'A cut shaped to your head and the style you want, finished with pomade.',
    'svc2': 'Smooth gradients from skin, low and mid up to high fade. Lines are worked slowly until they are even.',
    'svc3': 'A clean moustache and beard shave with a warm towel, so your skin does not sting.',
    'svc4': 'Reshapes your beard and sideburns so they look sharp, even, and match your haircut.',
    'svc5': 'A wash and a short head massage, then styled with pomade or clay to suit your plans.',
    'svc6': 'Black dye, highlights, or bleaching. We talk through the color with you before we start.',
    'svc.img1': 'Barber tidying a customer\'s hair',
    'svc.img2': 'Fade being cut with a clipper',
    'svc.img3': 'Customer getting a beard shave',
    'svc.img4': 'Barber tidying hair with a comb and scissors',
    'svc.img5': 'Pomade for styling hair',
    'svc.img6': 'Barber working on a customer in the barber chair',

    /* Harga */
    'prices.kicker': '<span>03</span> Price list',
    'prices.title': 'Clear prices before <em>you take a seat.</em>',
    'prices.note': 'Sample prices, waiting for the real price list.',
    'pg.hair': 'Haircuts',
    'pg.beard': 'Beard &amp; Face',
    'pg.color': 'Color &amp; Care',
    'pg.package': 'Packages',
    'p.haircut': 'Cut + finishing',
    'p.wash': 'Cut, wash, styling',
    'p.long': 'Long hair',
    'p.kids': 'Under 12',
    'p.mask': 'Face Mask',
    'p.dye': 'Black Dye',
    'p.tonic': 'Hair Tonic &amp; Massage',
    'pkg.otw': 'OTW Package',
    'pkg.otwItems': 'Haircut, wash, shaving, hair tonic',
    'pkg.full': 'Complete Package',
    'pkg.fullItems': 'Haircut, wash, face mask, hot towel shave, styling',

    /* Tim */
    'team.kicker': '<span>04</span> Our team',
    'team.title': 'The people behind <em>the barber chair.</em>',
    'team.note': 'Sample names and photos, waiting for the real team details.',
    'team.ownerImg': 'Placeholder photo of the owner',
    'team.ownerName': '[Owner Name]',
    'team.quote': '[A short story from the owner: why they opened OTW Hairstudio and what they want customers to feel every time they sit in the chair.]',
    'team.img1': 'Placeholder photo of barber 1',
    'team.img2': 'Placeholder photo of barber 2',
    'team.img3': 'Placeholder photo of barber 3',
    'team.barber': 'Barber',
    'team.skill2': 'Classic haircut, shaving, beard trim',
    'team.book': 'Book this barber',

    /* Galeri */
    'gallery.kicker': '<span>05</span> Gallery',
    'gallery.title': 'Cuts, details, <em>and the vibe.</em>',
    'gallery.hint': 'Tap a photo to enlarge it',
    'shot1': 'Low Fade',
    'shot1.cap': '<b>01</b> Low Fade',
    'shot1.alt': 'Low fade seen from behind',
    'shot2': 'Fade with hair tattoo',
    'shot2.cap': '<b>02</b> Fade + Hair Tattoo',
    'shot2.alt': 'Fade with a line design on the side of the head',
    'shot3': 'Taper cut',
    'shot3.cap': '<b>03</b> Taper Cut',
    'shot3.alt': 'Taper cut in progress at the back of the head',
    'shot4': 'Textured crop',
    'shot4.cap': '<b>04</b> Textured Crop',
    'shot4.alt': 'Barber tidying a textured crop',
    'shot5': 'Cutting in progress',
    'shot5.cap': '<b>05</b> In Progress',
    'shot5.alt': 'Two barbers at work',
    'shot6': 'Interior',
    'shot6.cap': '<b>06</b> Interior',
    'shot6.alt': 'Barbershop interior with a round mirror and black chairs',
    'shot7': 'Tools',
    'shot7.cap': '<b>07</b> Tools',
    'shot7.alt': 'Clipper and barber tools on a table',
    'shot8': 'Line detail',
    'shot8.cap': '<b>08</b> Line Detail',
    'shot8.alt': 'Tattooed barber tidying a hairline',

    /* Lokasi */
    'loc.kicker': '<span>06</span> Location',
    'loc.title': 'Look for the white sign on <em>Perumnas Raya.</em>',
    'loc.lead': 'On the same row as Lapangan Dolog. Look for the glass storefront with a white sign that reads OTW Hairstudio.',
    'loc.landmark': 'Landmark',
    'loc.phone': 'Phone',
    'loc.directions': 'Get directions',
    'loc.map': 'Map showing OTW Hairstudio on Google Maps',

    /* Booking */
    'book.title': 'On your way? <em>Let us know.</em>',
    'book.lead': 'Fill in this short form and your message is written out for you in WhatsApp. Just press send, and we will reply to confirm the time.',
    'book.direct': 'Or chat with us directly:',
    'f.name': 'Name',
    'f.namePh': 'Your name',
    'f.service': 'Service',
    'f.servicePh': 'Choose a service',
    'f.barber': 'Barber <span class="field__opt">(optional)</span>',
    'f.barberAny': 'Whoever is free',
    'f.date': 'Date',
    'f.time': 'Time',
    'f.timePh': 'Choose a time',
    'f.note': 'Notes <span class="field__opt">(optional)</span>',
    'f.notePh': 'Example: mid fade, not too short on top',
    'f.submit': 'Send via WhatsApp',

    /* Lightbox galeri */
    'lb.dialog': 'Gallery photo',
    'lb.close': 'Close photo',
    'lb.prev': 'Previous photo',
    'lb.next': 'Next photo'
  }
};
