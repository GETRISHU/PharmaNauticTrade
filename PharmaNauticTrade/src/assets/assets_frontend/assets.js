import appointment_img from './appointment_img.png'
import header_img from './header_img.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.png'
import about_image from './about_image.png'
import logo from './new.png'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatricians from './Pediatricians.svg'

export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo
}

export const specialityData = [
    {
        speciality: 'General physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatricians',
        image: Pediatricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]

export const doctors = [
  {
    _id: 'doc1',
    name: 'Sun Pharmaceutical Industries',
    image: doc1,
    speciality: 'General physician',
    degree: 'Founded: 1983',
    HeadQuator: 'HQ: Mumbai, Maharashtra',
    about: 'Sun Pharma is the largest pharmaceutical company in India and a global leader in generic and specialty medicines. It exports to over 100 countries.',
    price: 43278,
    address: {
      line1: 'Generics & Specialty Drugs',
      line2: 'Exports worldwide'
    }
  },
  {
    _id: 'doc2',
    name: 'Cipla Ltd.',
    image: doc2,
    speciality: 'Neurologist',
    degree: 'Founded: 1935',
    HeadQuator: 'HQ: Mumbai, Maharashtra',
    about: 'Cipla is known for affordable generics and life-saving drugs, especially in HIV/AIDS and respiratory care, serving patients worldwide.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Respiratory & HIV medicines',
      line2: 'Exports globally'
    }
  },
  {
    _id: 'doc3',
    name: 'Dr. Reddy’s Laboratories',
    image: doc3,
    speciality: 'Gastroenterologist',
    degree: 'Founded: 1984',
    HeadQuator: 'HQ: Hyderabad, Telangana',
    about: 'Dr. Reddy’s is a pioneer in active pharmaceutical ingredients (APIs), biosimilars, and generics, with a strong presence in the US and Europe.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'APIs & biosimilars',
      line2: 'Research-driven innovation'
    }
  },
  {
    _id: 'doc4',
    name: 'Divi’s Laboratories',
    image: doc4,
    speciality: 'General physician',
    degree: 'Founded: 1990',
    HeadQuator: 'HQ: Hyderabad, Telangana',
    about: 'Divi’s is a global leader in APIs and intermediates, supplying ingredients to major pharmaceutical companies worldwide.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Bulk drugs & intermediates',
      line2: 'Global supply'
    }
  },
  {
    _id: 'doc5',
    name: 'Aurobindo Pharma',
    image: doc5,
    speciality: 'Gynecologist',
    degree: 'Founded: 1986',
    HeadQuator: 'HQ: Hyderabad, Telangana',
    about: 'Aurobindo Pharma is one of the top exporters from India, especially strong in antiretrovirals and antibiotics with global FDA-approved plants.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Antibiotics & antiretrovirals',
      line2: 'Global exports'
    }
  },
  {
    _id: 'doc6',
    name: 'Lupin Ltd.',
    image: doc6,
    speciality: 'Pediatricians',
    degree: 'Founded: 1968',
    HeadQuator: 'HQ: Mumbai, Maharashtra',
    about: 'Lupin specializes in cardiovascular, diabetes, and pediatric medicines and is among the top 10 generic pharma companies globally.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Cardiovascular, diabetes, pediatrics',
      line2: 'Global generics leader'
    }
  },
  {
    _id: 'doc7',
    name: 'Torrent Pharmaceuticals',
    image: doc7,
    speciality: 'Neurologist',
    degree: 'Founded: 1959',
    HeadQuator: 'HQ: Ahmedabad, Gujarat',
    about: 'Torrent Pharma is a leader in chronic disease therapy areas like cardiology and central nervous system (CNS) medicines.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Cardiology & CNS drugs',
      line2: 'Chronic disease specialists'
    }
  },
  {
    _id: 'doc8',
    name: 'Zydus Lifesciences',
    image: doc8,
    speciality: 'Dermatologist',
    degree: 'Founded: 1952',
    HeadQuator: 'HQ: Ahmedabad, Gujarat',
    about: 'Zydus developed India’s first indigenous COVID-19 vaccine (ZyCoV-D) and is strong in specialty medicines and wellness products.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Vaccines & specialty drugs',
      line2: 'Innovation leader'
    }
  },
  {
    _id: 'doc9',
    name: 'Glenmark Pharmaceuticals',
    image: doc9,
    speciality: 'Dermatologist',
    degree: 'Founded: 1977',
    HeadQuator: 'HQ: Mumbai, Maharashtra',
    about: 'Glenmark is known for innovation in dermatology, oncology, and respiratory medicines with a strong presence in generics.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Dermatology & respiratory',
      line2: 'Specialty & generics'
    }
  },
  {
    _id: 'doc10',
    name: 'Alkem Laboratories',
    image: doc10,
    speciality: 'General physician',
    degree: 'Founded: 1973',
    HeadQuator: 'HQ: Mumbai, Maharashtra',
    about: 'Alkem is a major manufacturer of antibiotics, anti-infectives, and affordable generics widely used across India.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Anti-infectives & generics',
      line2: 'India-wide distribution'
    }
  },
  {
    _id: 'doc11',
    name: 'Biocon Ltd.',
    image: doc11,
    speciality: 'Neurologist',
    degree: 'Founded: 1978',
    HeadQuator: 'HQ: Bengaluru, Karnataka',
    about: 'Biocon is India’s largest biotech company, globally recognized for its insulin and biosimilars portfolio.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Biologics & biosimilars',
      line2: 'Insulin & biotech innovation'
    }
  },
  {
    _id: 'doc12',
    name: 'Natco Pharma',
    image: doc12,
    speciality: 'Gastroenterologist',
    degree: 'Founded: 1981',
    HeadQuator: 'HQ: Hyderabad, Telangana',
    about: 'Natco Pharma is renowned for affordable cancer medicines and complex generics with global partnerships.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Cancer & hepatitis drugs',
      line2: 'Affordable generics'
    }
  },
  {
    _id: 'doc13',
    name: 'Wockhardt Ltd.',
    image: doc13,
    speciality: 'General physician',
    degree: 'Founded: 1960',
    HeadQuator: 'HQ: Mumbai, Maharashtra',
    about: 'Wockhardt focuses on biotechnology, novel antibiotics, and specialty drugs with global operations.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Novel antibiotics & biotech',
      line2: 'Global pharma operations'
    }
  },
  {
    _id: 'doc14',
    name: 'Abbott India Ltd.',
    image: doc14,
    speciality: 'Gynecologist',
    degree: 'Founded: 1944',
    HeadQuator: 'HQ: Mumbai, Maharashtra',
    about: 'Abbott India, part of Abbott Global, is strong in nutrition, diagnostics, and chronic disease medicines.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'Nutrition, diagnostics & therapies',
      line2: 'Chronic disease care'
    }
  },
  {
    _id: 'doc15',
    name: 'Mankind Pharma',
    image: doc15,
    speciality: 'General physician',
    degree: 'Founded: 1991',
    HeadQuator: 'HQ: New Delhi',
    about: 'Mankind is known for popular OTC brands and affordable generics, serving both domestic and international markets.',
    price: 'Flexible — depends on medicine',
    address: {
      line1: 'OTC brands & generics',
      line2: 'Domestic & international'
    }
  },
];
