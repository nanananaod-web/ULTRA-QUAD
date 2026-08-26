import type { Lang } from '../types';

export const LANGS: { code: Lang; label: string; native: string }[] = [
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'fr', label: 'FR', native: 'Fran\u00e7ais' },
  { code: 'ar', label: 'AR', native: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629' },
];

/**
 * UI string dictionary. Content (experience names, offer titles) stays in the
 * data layer; this covers the interface chrome so the site can be translated
 * without touching components.
 */
const dict = {
  en: {
    'nav.experiences': 'Experiences',
    'nav.offers': 'Offers',
    'nav.details': 'Details',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.home': 'Home',

    'cta.discoverQuad': 'Discover Quad',
    'cta.bookNow': 'Book now',
    'cta.bookExperience': 'Book experience',
    'cta.bookOffer': 'Book offer',
    'cta.bookViaWhatsapp': 'Book via WhatsApp',
    'cta.enquireWhatsapp': 'Enquire on WhatsApp',
    'cta.explore': 'Explore experience',
    'cta.viewAll': 'View all experiences',
    'cta.viewOffers': 'View offers',
    'cta.back': 'Back',

    'hero.eyebrow': 'Marrakech / Desert & palm groves',
    'hero.kicker': 'Desert Quad Adventure',

    'exp.chooseTitle': 'Choose your experience',
    'exp.chooseSub': 'Six ways to meet the Moroccan landscape.',
    'exp.from': 'From',
    'exp.onRequest': 'On request',
    'exp.detailsOnRequest': 'Experience details available on request',
    'exp.experience': 'Experience',
    'exp.offers': 'offers',
    'exp.related': 'Explore more experiences',
    'exp.intro': 'The experience',
    'exp.location': 'Location',
    'exp.practical': 'Practical information',
    'exp.included': 'Included services',
    'exp.gallery': 'Gallery',
    'exp.noOffers': 'Packages for this experience are arranged directly with our team.',
    'exp.directoryTitle': 'The experiences',
    'exp.directorySub': 'Six ways to meet the Moroccan landscape.',

    'offers.title': 'Offers',
    'offers.sub': 'Every package, organised by experience.',
    'offers.duration': 'Duration',
    'offers.includes': 'Includes',
    'offers.perPerson': 'per person',

    'book.title': 'Reserve',
    'book.experience': 'Experience',
    'book.offer': 'Selected offer',
    'book.price': 'Price',
    'book.date': 'Date',
    'book.selectDate': 'Select a date',
    'book.people': 'Number of people',
    'book.person': 'person',
    'book.persons': 'people',
    'book.customer': 'Your details',
    'book.name': 'Name',
    'book.namePlaceholder': 'Full name',
    'book.phone': 'Phone / WhatsApp',
    'book.phonePlaceholder': '+212 ...',
    'book.message': 'Message',
    'book.messageOptional': 'optional',
    'book.messagePlaceholder': 'Hotel, pickup time, anything else we should know',
    'book.total': 'Estimated total',
    'book.enquiryNote':
      'No price is published for this experience yet. Send us an enquiry and we will confirm availability and pricing on WhatsApp.',
    'book.required': 'Please fill in your name and phone number.',
    'book.dateRequired': 'Please choose a date.',
    'book.summary': 'Summary',

    'landscape.title': 'The desert is more than a backdrop',
    'landscape.locations': 'Key locations',

    'details.title': 'Details',
    'details.sub': 'How an Ultra Quad expedition works.',
    'details.base': 'Base',
    'details.terrain': 'Terrain',
    'details.operator': 'Operator',
    'details.transfer': 'Transfer',
    'details.response': 'Response',
    'details.localOrganized': 'Local & organized',
    'details.pickupTitle': 'Pickup & drop-off',
    'details.pickupValue': 'Included at your hotel in Marrakech',
    'details.whatsappReply': 'Fast WhatsApp reply',

    'gallery.title': 'The archive',
    'gallery.sub': 'Palmeraie, Agafay and everything between.',
    'gallery.prev': 'Previous image',
    'gallery.next': 'Next image',
    'gallery.close': 'Close gallery',
    'gallery.open': 'Open image',

    'social.title': 'Follow the expeditions',

    'contact.title': 'Contact',
    'contact.sub': 'WhatsApp is the fastest way to reach us.',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    'contact.whatsapp': 'WhatsApp',
    'contact.primary': 'Primary contact',
    'contact.callUs': 'Call us',

    'footer.tagline': 'Desert expeditions / Palmeraie & Agafay / Morocco',
    'footer.blurb': 'Choose your experience and discover Morocco differently.',
    'footer.explore': 'Explore',
    'footer.about': 'About',
    'footer.rights': '\u00a9 2026 Ultra Quad Marrakech',
    'footer.regions': 'Palmeraie \u00b7 Agafay \u00b7 Atlas',

    'a11y.language': 'Select language',
    'a11y.currency': 'Select currency',
    'a11y.whatsapp': 'Contact us on WhatsApp',
    'notfound.title': 'Off the track',
    'notfound.body': 'This page does not exist. Let us get you back to the expeditions.',
  },

  fr: {
    'nav.experiences': 'Exp\u00e9riences',
    'nav.offers': 'Offres',
    'nav.details': 'Infos',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Fermer',
    'nav.home': 'Accueil',

    'cta.discoverQuad': 'D\u00e9couvrir le Quad',
    'cta.bookNow': 'R\u00e9server',
    'cta.bookExperience': 'R\u00e9server l\u2019exp\u00e9rience',
    'cta.bookOffer': 'R\u00e9server l\u2019offre',
    'cta.bookViaWhatsapp': 'R\u00e9server via WhatsApp',
    'cta.enquireWhatsapp': 'Demander sur WhatsApp',
    'cta.explore': 'D\u00e9couvrir',
    'cta.viewAll': 'Toutes les exp\u00e9riences',
    'cta.viewOffers': 'Voir les offres',
    'cta.back': 'Retour',

    'hero.eyebrow': 'Marrakech / D\u00e9sert & palmeraie',
    'hero.kicker': 'Aventure Quad dans le d\u00e9sert',

    'exp.chooseTitle': 'Choisissez votre exp\u00e9rience',
    'exp.chooseSub': 'Six fa\u00e7ons de d\u00e9couvrir le paysage marocain.',
    'exp.from': '\u00c0 partir de',
    'exp.onRequest': 'Sur demande',
    'exp.detailsOnRequest': 'D\u00e9tails de l\u2019exp\u00e9rience sur demande',
    'exp.experience': 'Exp\u00e9rience',
    'exp.offers': 'offres',
    'exp.related': 'D\u00e9couvrir d\u2019autres exp\u00e9riences',
    'exp.intro': 'L\u2019exp\u00e9rience',
    'exp.location': 'Lieu',
    'exp.practical': 'Informations pratiques',
    'exp.included': 'Services inclus',
    'exp.gallery': 'Galerie',
    'exp.noOffers':
      'Les formules de cette exp\u00e9rience sont organis\u00e9es directement avec notre \u00e9quipe.',
    'exp.directoryTitle': 'Les exp\u00e9riences',
    'exp.directorySub': 'Six fa\u00e7ons de d\u00e9couvrir le paysage marocain.',

    'offers.title': 'Offres',
    'offers.sub': 'Toutes les formules, class\u00e9es par exp\u00e9rience.',
    'offers.duration': 'Dur\u00e9e',
    'offers.includes': 'Comprend',
    'offers.perPerson': 'par personne',

    'book.title': 'R\u00e9servation',
    'book.experience': 'Exp\u00e9rience',
    'book.offer': 'Offre choisie',
    'book.price': 'Prix',
    'book.date': 'Date',
    'book.selectDate': 'Choisir une date',
    'book.people': 'Nombre de personnes',
    'book.person': 'personne',
    'book.persons': 'personnes',
    'book.customer': 'Vos coordonn\u00e9es',
    'book.name': 'Nom',
    'book.namePlaceholder': 'Nom complet',
    'book.phone': 'T\u00e9l\u00e9phone / WhatsApp',
    'book.phonePlaceholder': '+212 ...',
    'book.message': 'Message',
    'book.messageOptional': 'facultatif',
    'book.messagePlaceholder': 'H\u00f4tel, heure de prise en charge, autres pr\u00e9cisions',
    'book.total': 'Total estim\u00e9',
    'book.enquiryNote':
      'Aucun prix n\u2019est encore publi\u00e9 pour cette exp\u00e9rience. Envoyez-nous une demande et nous confirmerons la disponibilit\u00e9 et le tarif sur WhatsApp.',
    'book.required': 'Merci d\u2019indiquer votre nom et votre num\u00e9ro.',
    'book.dateRequired': 'Merci de choisir une date.',
    'book.summary': 'R\u00e9capitulatif',

    'landscape.title': 'Le d\u00e9sert est plus qu\u2019un d\u00e9cor',
    'landscape.locations': 'Lieux cl\u00e9s',

    'details.title': 'Infos pratiques',
    'details.sub': 'Comment se d\u00e9roule une exp\u00e9dition Ultra Quad.',
    'details.base': 'Base',
    'details.terrain': 'Terrain',
    'details.operator': 'Op\u00e9rateur',
    'details.transfer': 'Transfert',
    'details.response': 'R\u00e9ponse',
    'details.localOrganized': 'Local & organis\u00e9',
    'details.pickupTitle': 'Prise en charge & retour',
    'details.pickupValue': 'Inclus \u00e0 votre h\u00f4tel \u00e0 Marrakech',
    'details.whatsappReply': 'R\u00e9ponse rapide sur WhatsApp',

    'gallery.title': 'Les archives',
    'gallery.sub': 'Palmeraie, Agafay et tout ce qui les s\u00e9pare.',
    'gallery.prev': 'Image pr\u00e9c\u00e9dente',
    'gallery.next': 'Image suivante',
    'gallery.close': 'Fermer la galerie',
    'gallery.open': 'Ouvrir l\u2019image',

    'social.title': 'Suivez les exp\u00e9ditions',

    'contact.title': 'Contact',
    'contact.sub': 'WhatsApp est le moyen le plus rapide de nous joindre.',
    'contact.email': 'E-mail',
    'contact.phone': 'T\u00e9l\u00e9phone',
    'contact.location': 'Lieu',
    'contact.whatsapp': 'WhatsApp',
    'contact.primary': 'Contact principal',
    'contact.callUs': 'Appelez-nous',

    'footer.tagline': 'Exp\u00e9ditions d\u00e9sert / Palmeraie & Agafay / Maroc',
    'footer.blurb': 'Choisissez votre exp\u00e9rience et d\u00e9couvrez le Maroc autrement.',
    'footer.explore': 'Explorer',
    'footer.about': '\u00c0 propos',
    'footer.rights': '\u00a9 2026 Ultra Quad Marrakech',
    'footer.regions': 'Palmeraie \u00b7 Agafay \u00b7 Atlas',

    'a11y.language': 'Choisir la langue',
    'a11y.currency': 'Choisir la devise',
    'a11y.whatsapp': 'Nous contacter sur WhatsApp',
    'notfound.title': 'Hors piste',
    'notfound.body':
      'Cette page n\u2019existe pas. Retournons vers les exp\u00e9ditions.',
  },

  ar: {
    'nav.experiences': '\u0627\u0644\u062a\u062c\u0627\u0631\u0628',
    'nav.offers': '\u0627\u0644\u0639\u0631\u0648\u0636',
    'nav.details': '\u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644',
    'nav.contact': '\u0627\u062a\u0635\u0644 \u0628\u0646\u0627',
    'nav.menu': '\u0627\u0644\u0642\u0627\u0626\u0645\u0629',
    'nav.close': '\u0625\u063a\u0644\u0627\u0642',
    'nav.home': '\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629',

    'cta.discoverQuad':
      '\u0627\u0643\u062a\u0634\u0641 \u0627\u0644\u0643\u0648\u0627\u062f',
    'cta.bookNow': '\u0627\u062d\u062c\u0632 \u0627\u0644\u0622\u0646',
    'cta.bookExperience': '\u0627\u062d\u062c\u0632 \u0627\u0644\u062a\u062c\u0631\u0628\u0629',
    'cta.bookOffer': '\u0627\u062d\u062c\u0632 \u0627\u0644\u0639\u0631\u0636',
    'cta.bookViaWhatsapp':
      '\u0627\u062d\u062c\u0632 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628',
    'cta.enquireWhatsapp':
      '\u0627\u0633\u062a\u0641\u0633\u0631 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628',
    'cta.explore': '\u0627\u0643\u062a\u0634\u0641 \u0627\u0644\u062a\u062c\u0631\u0628\u0629',
    'cta.viewAll': '\u0643\u0644 \u0627\u0644\u062a\u062c\u0627\u0631\u0628',
    'cta.viewOffers': '\u0639\u0631\u0636 \u0627\u0644\u0639\u0631\u0648\u0636',
    'cta.back': '\u0631\u062c\u0648\u0639',

    'hero.eyebrow':
      '\u0645\u0631\u0627\u0643\u0634 / \u0627\u0644\u0635\u062d\u0631\u0627\u0621 \u0648\u0627\u0644\u0646\u062e\u064a\u0644',
    'hero.kicker':
      '\u0645\u063a\u0627\u0645\u0631\u0629 \u0627\u0644\u0643\u0648\u0627\u062f \u0641\u064a \u0627\u0644\u0635\u062d\u0631\u0627\u0621',

    'exp.chooseTitle': '\u0627\u062e\u062a\u0631 \u062a\u062c\u0631\u0628\u062a\u0643',
    'exp.chooseSub':
      '\u0633\u062a \u0637\u0631\u0642 \u0644\u0627\u0643\u062a\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u0627\u0637\u0631 \u0627\u0644\u0645\u063a\u0631\u0628\u064a\u0629.',
    'exp.from': '\u0627\u0628\u062a\u062f\u0627\u0621\u064b \u0645\u0646',
    'exp.onRequest': '\u0639\u0646\u062f \u0627\u0644\u0637\u0644\u0628',
    'exp.detailsOnRequest':
      '\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u062a\u062c\u0631\u0628\u0629 \u0645\u062a\u0627\u062d\u0629 \u0639\u0646\u062f \u0627\u0644\u0637\u0644\u0628',
    'exp.experience': '\u062a\u062c\u0631\u0628\u0629',
    'exp.offers': '\u0639\u0631\u0648\u0636',
    'exp.related':
      '\u0627\u0643\u062a\u0634\u0641 \u062a\u062c\u0627\u0631\u0628 \u0623\u062e\u0631\u0649',
    'exp.intro': '\u0627\u0644\u062a\u062c\u0631\u0628\u0629',
    'exp.location': '\u0627\u0644\u0645\u0648\u0642\u0639',
    'exp.practical':
      '\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0639\u0645\u0644\u064a\u0629',
    'exp.included':
      '\u0627\u0644\u062e\u062f\u0645\u0627\u062a \u0627\u0644\u0645\u062a\u0636\u0645\u0646\u0629',
    'exp.gallery': '\u0627\u0644\u0635\u0648\u0631',
    'exp.noOffers':
      '\u064a\u062a\u0645 \u062a\u0631\u062a\u064a\u0628 \u0628\u0627\u0642\u0627\u062a \u0647\u0630\u0647 \u0627\u0644\u062a\u062c\u0631\u0628\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0639 \u0641\u0631\u064a\u0642\u0646\u0627.',
    'exp.directoryTitle': '\u0627\u0644\u062a\u062c\u0627\u0631\u0628',
    'exp.directorySub':
      '\u0633\u062a \u0637\u0631\u0642 \u0644\u0627\u0643\u062a\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u0627\u0637\u0631 \u0627\u0644\u0645\u063a\u0631\u0628\u064a\u0629.',

    'offers.title': '\u0627\u0644\u0639\u0631\u0648\u0636',
    'offers.sub':
      '\u062c\u0645\u064a\u0639 \u0627\u0644\u0628\u0627\u0642\u0627\u062a \u0645\u0631\u062a\u0628\u0629 \u062d\u0633\u0628 \u0627\u0644\u062a\u062c\u0631\u0628\u0629.',
    'offers.duration': '\u0627\u0644\u0645\u062f\u0629',
    'offers.includes': '\u064a\u0634\u0645\u0644',
    'offers.perPerson': '\u0644\u0644\u0634\u062e\u0635',

    'book.title': '\u0627\u0644\u062d\u062c\u0632',
    'book.experience': '\u0627\u0644\u062a\u062c\u0631\u0628\u0629',
    'book.offer': '\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0645\u062e\u062a\u0627\u0631',
    'book.price': '\u0627\u0644\u0633\u0639\u0631',
    'book.date': '\u0627\u0644\u062a\u0627\u0631\u064a\u062e',
    'book.selectDate': '\u0627\u062e\u062a\u0631 \u0627\u0644\u062a\u0627\u0631\u064a\u062e',
    'book.people': '\u0639\u062f\u062f \u0627\u0644\u0623\u0634\u062e\u0627\u0635',
    'book.person': '\u0634\u062e\u0635',
    'book.persons': '\u0623\u0634\u062e\u0627\u0635',
    'book.customer': '\u0628\u064a\u0627\u0646\u0627\u062a\u0643',
    'book.name': '\u0627\u0644\u0627\u0633\u0645',
    'book.namePlaceholder': '\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644',
    'book.phone':
      '\u0627\u0644\u0647\u0627\u062a\u0641 / \u0648\u0627\u062a\u0633\u0627\u0628',
    'book.phonePlaceholder': '+212 ...',
    'book.message': '\u0631\u0633\u0627\u0644\u0629',
    'book.messageOptional': '\u0627\u062e\u062a\u064a\u0627\u0631\u064a',
    'book.messagePlaceholder':
      '\u0627\u0644\u0641\u0646\u062f\u0642\u060c \u0648\u0642\u062a \u0627\u0644\u0627\u0633\u062a\u0642\u0628\u0627\u0644\u060c \u0623\u064a \u062a\u0641\u0627\u0635\u064a\u0644 \u0623\u062e\u0631\u0649',
    'book.total':
      '\u0627\u0644\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u062a\u0642\u062f\u064a\u0631\u064a',
    'book.enquiryNote':
      '\u0644\u0645 \u064a\u062a\u0645 \u0646\u0634\u0631 \u0633\u0639\u0631 \u0644\u0647\u0630\u0647 \u0627\u0644\u062a\u062c\u0631\u0628\u0629 \u0628\u0639\u062f. \u0623\u0631\u0633\u0644 \u0644\u0646\u0627 \u0627\u0633\u062a\u0641\u0633\u0627\u0631\u064b\u0627 \u0648\u0633\u0646\u0624\u0643\u062f \u0627\u0644\u062a\u0648\u0641\u0631 \u0648\u0627\u0644\u0633\u0639\u0631 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628.',
    'book.required':
      '\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0627\u0633\u0645 \u0648\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641.',
    'book.dateRequired':
      '\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u062a\u0627\u0631\u064a\u062e.',
    'book.summary': '\u0627\u0644\u0645\u0644\u062e\u0635',

    'landscape.title':
      '\u0627\u0644\u0635\u062d\u0631\u0627\u0621 \u0623\u0643\u0628\u0631 \u0645\u0646 \u062e\u0644\u0641\u064a\u0629',
    'landscape.locations':
      '\u0627\u0644\u0645\u0648\u0627\u0642\u0639 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629',

    'details.title': '\u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644',
    'details.sub':
      '\u0643\u064a\u0641 \u062a\u0633\u064a\u0631 \u0631\u062d\u0644\u0629 \u0623\u0648\u0644\u062a\u0631\u0627 \u0643\u0648\u0627\u062f.',
    'details.base': '\u0627\u0644\u0645\u0642\u0631',
    'details.terrain': '\u0627\u0644\u062a\u0636\u0627\u0631\u064a\u0633',
    'details.operator': '\u0627\u0644\u0645\u0646\u0637\u0645',
    'details.transfer': '\u0627\u0644\u0646\u0642\u0644',
    'details.response': '\u0627\u0644\u0631\u062f',
    'details.localOrganized': '\u0645\u062d\u0644\u064a \u0648\u0645\u0646\u0637\u0645',
    'details.pickupTitle':
      '\u0627\u0644\u0627\u0633\u062a\u0642\u0628\u0627\u0644 \u0648\u0627\u0644\u062a\u0648\u0635\u064a\u0644',
    'details.pickupValue':
      '\u0645\u062a\u0636\u0645\u0646 \u0645\u0646 \u0641\u0646\u062f\u0642\u0643 \u0641\u064a \u0645\u0631\u0627\u0643\u0634',
    'details.whatsappReply':
      '\u0631\u062f \u0633\u0631\u064a\u0639 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628',

    'gallery.title': '\u0627\u0644\u0623\u0631\u0634\u064a\u0641',
    'gallery.sub':
      '\u0627\u0644\u0646\u062e\u064a\u0644\u060c \u0623\u063a\u0627\u0641\u0627\u064a\u060c \u0648\u0643\u0644 \u0645\u0627 \u0628\u064a\u0646\u0647\u0645\u0627.',
    'gallery.prev': '\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629',
    'gallery.next': '\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629',
    'gallery.close': '\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u0645\u0639\u0631\u0636',
    'gallery.open': '\u0641\u062a\u062d \u0627\u0644\u0635\u0648\u0631\u0629',

    'social.title':
      '\u062a\u0627\u0628\u0639 \u0631\u062d\u0644\u0627\u062a\u0646\u0627',

    'contact.title': '\u0627\u062a\u0635\u0644 \u0628\u0646\u0627',
    'contact.sub':
      '\u0648\u0627\u062a\u0633\u0627\u0628 \u0647\u0648 \u0623\u0633\u0631\u0639 \u0648\u0633\u064a\u0644\u0629 \u0644\u0644\u062a\u0648\u0627\u0635\u0644.',
    'contact.email':
      '\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a',
    'contact.phone': '\u0627\u0644\u0647\u0627\u062a\u0641',
    'contact.location': '\u0627\u0644\u0645\u0648\u0642\u0639',
    'contact.whatsapp': '\u0648\u0627\u062a\u0633\u0627\u0628',
    'contact.primary':
      '\u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0627\u0644\u0631\u0626\u064a\u0633\u064a',
    'contact.callUs': '\u0627\u062a\u0635\u0644 \u0628\u0646\u0627',

    'footer.tagline':
      '\u0631\u062d\u0644\u0627\u062a \u0635\u062d\u0631\u0627\u0648\u064a\u0629 / \u0627\u0644\u0646\u062e\u064a\u0644 \u0648\u0623\u063a\u0627\u0641\u0627\u064a / \u0627\u0644\u0645\u063a\u0631\u0628',
    'footer.blurb':
      '\u0627\u062e\u062a\u0631 \u062a\u062c\u0631\u0628\u062a\u0643 \u0648\u0627\u0643\u062a\u0634\u0641 \u0627\u0644\u0645\u063a\u0631\u0628 \u0628\u0634\u0643\u0644 \u0645\u062e\u062a\u0644\u0641.',
    'footer.explore': '\u0627\u0633\u062a\u0643\u0634\u0641',
    'footer.about': '\u0645\u0646 \u0646\u062d\u0646',
    'footer.rights': '\u00a9 2026 Ultra Quad Marrakech',
    'footer.regions':
      '\u0627\u0644\u0646\u062e\u064a\u0644 \u00b7 \u0623\u063a\u0627\u0641\u0627\u064a \u00b7 \u0627\u0644\u0623\u0637\u0644\u0633',

    'a11y.language': '\u0627\u062e\u062a\u0631 \u0627\u0644\u0644\u063a\u0629',
    'a11y.currency': '\u0627\u062e\u062a\u0631 \u0627\u0644\u0639\u0645\u0644\u0629',
    'a11y.whatsapp':
      '\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628',
    'notfound.title': '\u062e\u0627\u0631\u062c \u0627\u0644\u0645\u0633\u0627\u0631',
    'notfound.body':
      '\u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062d\u0629 \u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f\u0629. \u0644\u0646\u0639\u062f \u0625\u0644\u0649 \u0627\u0644\u062a\u062c\u0627\u0631\u0628.',
  },
} as const;

export type TranslationKey = keyof typeof dict.en;

export function translate(lang: Lang, key: TranslationKey): string {
  const table = dict[lang] as Record<string, string>;
  return table[key] ?? (dict.en as Record<string, string>)[key] ?? key;
}
