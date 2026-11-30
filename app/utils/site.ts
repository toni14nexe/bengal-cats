/** Contact details exactly as on the old site (footer, Kontakt and Politika). */
export const site = {
  name: 'House of Cheetah',
  tagline: 'Uzgajivačnica bengalskih mačaka',
  street: 'Radnička 22b',
  postal: '10340',
  city: 'Vrbovec',
  country: 'Hrvatska',
  email: 'dorothea.py@gmail.com',
  phone: '+385916049331',
  phoneDisplay: '+385 91 6049 331',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Radnička 22b, 10340 Vrbovec, Hrvatska')
}

/** The old URLs are kept so existing links and search results still work. */
export const navigation: { label: string, to: string }[] = [
  { label: 'Naslovnica', to: '/' },
  { label: 'O nama', to: '/about' },
  { label: 'Galerija', to: '/gallery' },
  { label: 'Kontakt', to: '/contact' }
]

/** Organisations the cattery is a member of (from the old "O nama" page). */
export const memberships = [
  { short: 'FIFe', name: 'Fédération Internationale Féline', note: 'međunarodna felinološka organizacija' },
  { short: 'SFDH', name: 'Savez felinoloških društava Hrvatske', note: 'aktivni članovi' },
  { short: 'FD Zagreb', name: 'Felinološko društvo Zagreb', note: 'aktivni članovi' }
]

/** World bloodlines the cats come from. */
export const bloodlines = ['Kanpur', 'Dazzledots', 'AzanaBengals']

/** Health checks from the old "O nama" page. */
export const healthChecks = [
  {
    icon: 'i-lucide-dna',
    code: 'PRA-b',
    title: 'Progresivna atrofija retine',
    text: 'Genetski test preko UC Davis laboratorija. U uzgoju koristimo isključivo mačke koje su N/N (normalne/negativne).'
  },
  {
    icon: 'i-lucide-test-tube-diagonal',
    code: 'PKDef',
    title: 'Nedostatak piruvat kinaze',
    text: 'Genetski test preko UC Davis laboratorija. Za sve rezultate posjedujemo službene certifikate.'
  },
  {
    icon: 'i-lucide-heart-pulse',
    code: 'HCM',
    title: 'Hipertrofična kardiomiopatija',
    text: 'Redoviti pregledi srca kod ovlaštenih specijalista.'
  },
  {
    icon: 'i-lucide-scan-heart',
    code: 'PKD',
    title: 'Policistična bolest bubrega',
    text: 'Ultrazvučni pregledi bubrega kod ovlaštenih specijalista.'
  }
]

/** The four services shown in the footer of the old site. */
export const services = [
  { icon: 'i-lucide-cat', label: 'Uzgoj' },
  { icon: 'i-lucide-hand-coins', label: 'Prodaja' },
  { icon: 'i-lucide-handshake', label: 'Savjetovanje' },
  { icon: 'i-lucide-file-badge', label: 'Dokumentacija' }
]

/**
 * Frequently asked questions – shown on the home page and emitted as FAQPage structured data.
 * Answers only restate facts already published elsewhere on the site.
 */
export const faq: { question: string, answer: string }[] = [
  {
    question: 'Gdje se nalazi uzgajivačnica House of Cheetah?',
    answer: 'House of Cheetah nalazi se u Vrbovcu (Radnička 22b, 10340 Vrbovec), u Zagrebačkoj županiji u Hrvatskoj. Posjet se dogovara unaprijed telefonom ili e-poštom.'
  },
  {
    question: 'Je li House of Cheetah registrirana uzgajivačnica?',
    answer: 'Da. House of Cheetah je registrirana uzgajivačnica bengalskih mačaka i članica međunarodne felinološke organizacije FIFe (Fédération Internationale Féline), Saveza felinoloških društava Hrvatske (SFDH) i Felinološkog društva Zagreb.'
  },
  {
    question: 'Koja zdravstvena testiranja prolaze vaše mačke?',
    answer: 'Svi rasplodni mačci i mačke genetski su testirani preko UC Davis laboratorija na PRA-b (progresivna atrofija retine) i PKDef (nedostatak piruvat kinaze) – u uzgoju koristimo isključivo N/N (negativne) mačke sa službenim certifikatima. Redovito obavljaju i HCM preglede srca te PKD ultrazvuk bubrega kod ovlaštenih specijalista.'
  },
  {
    question: 'Imaju li mačići zdravstvenu garanciju?',
    answer: 'Da. Pružamo 2-godišnje zdravstveno osiguranje/garanciju na nasljedne i urođene bolesti, a svaka mačka dobiva certifikat koji potvrđuje da je zdrava i urednog nalaza u trenutku pregleda.'
  },
  {
    question: 'Jesu li bengalske mačke dobre s djecom?',
    answer: 'Bengalci prirodno obožavaju djecu. Naši mačići odrastaju uz našu djecu i druge mačke, pa u nove domove odlaze odlično socijalizirani, naviknuti na djecu i kućnu buku, puni samopouzdanja te mazni i razigrani.'
  },
  {
    question: 'Iz kojih linija potječu vaše bengalske mačke?',
    answer: 'Naše mačke potječu iz vrhunskih svjetskih linija, uključujući priznate uzgajivačnice Kanpur, Dazzledots i AzanaBengals.'
  },
  {
    question: 'Kako mogu kupiti ili rezervirati bengalskog mačića?',
    answer: 'Javite nam se telefonom na +385 91 6049 331 ili e-poštom na dorothea.py@gmail.com. Rado ćemo odgovoriti na pitanja, dogovoriti posjet i pomoći vam pronaći mačića koji odgovara vašem domu i načinu života.'
  }
]
