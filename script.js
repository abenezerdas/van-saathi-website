// ═══════════════════════════════════════
// LANGUAGE SWITCHER & TRANSLATIONS
// ═══════════════════════════════════════
const translations = {
  en: {
    'nav.features': 'Features',
    'nav.how': 'How It Works',
    'nav.forwhom': 'For Whom',
    'nav.safety': 'Safety',
    'nav.pricing': 'Pricing',
    'nav.reviews': 'Reviews',
    'nav.download': 'Download App',
    'hero.badge': '🇮🇳 Made in India • 6 Languages',
    'hero.title1': 'Your Daily Commute,',
    'hero.title2': 'Smartly Managed',
    'hero.subtitle': "The complete app for van drivers, auto-rickshaws, corporate shuttles & car pools. Track journeys, manage fees, ensure every passenger's safety — all from your phone.",
    'hero.stat1': '1-Tap',
    'hero.stat1label': 'Pickup & Drop',
    'hero.stat2': '100%',
    'hero.stat2label': 'Safety Checks',
    'hero.stat3': '₹0',
    'hero.stat3label': 'Free for 30 Days',
    'hero.download': 'Download Free',
    'hero.seehow': 'See How It Works',
    'hero.trust': 'Trusted by drivers across India',
    'trusted.schoolvans': '🏫 School Vans',
    'trusted.autos': '🛺 Auto Rickshaws',
    'trusted.shuttles': '🚌 Corporate Shuttles',
    'trusted.carpools': '🚗 Car Pools',
    'trusted.factories': '🏭 Factory Shuttles',
    'trusted.coaching': '🏫 Coaching Centers',
    'problem.badge': '😫 The Problem',
    'problem.title': 'Daily Commute Management is a',
    'problem.nightmare': 'Nightmare',
    'problem.desc': 'Every van driver, auto-rickshaw operator, and shuttle service faces the same headaches',
    'problem.manual': 'Manual Tracking',
    'problem.manualdesc': 'Pen-paper registers, forgotten records, no idea who was picked or missed',
    'problem.fee': 'Fee Collection Chaos',
    'problem.feedesc': "Chasing payments every month, no receipts, disputes over what's paid",
    'problem.calls': 'Constant Phone Calls',
    'problem.callsdesc': '"Where is the van?" "Is my child picked up?" — 50+ calls every day',
    'problem.safety': 'Safety Worries',
    'problem.safetydesc': 'No system to ensure every passenger is accounted for at every stop',
    'problem.internet': 'No Internet?',
    'problem.internetdesc': 'Most apps need constant internet. Rural areas have poor connectivity',
    'problem.language': 'Language Barrier',
    'problem.languagedesc': "English-only apps don't work for Hindi/regional language drivers",
    'features.badge': '✨ The Solution',
    'features.title': 'Van Saathi Makes Everything',
    'features.simple': 'Simple',
    'features.desc': 'One app. Every feature you need. Works offline. In your language.',
    'features.tap': 'Tap!',
    'features.rahulpicked': '✅ Rahul picked up',
    'features.sms': '📱 SMS sent to parent',
    'features.pickup': '1-Tap Pickup & Drop',
    'features.pickupdesc': 'Mark passengers as picked, dropped, or absent with a single tap. Parents get instant notifications. No more 50 phone calls!',
    'features.safety': 'Journey Safety System',
    'features.safetydesc': "Smart passenger count validation before every journey. If someone's missing — you get an alert. No child left behind, ever.",
    'features.unique': 'UNIQUE FEATURE',
    'features.fee': 'Automated Fee Tracking',
    'features.feedesc': 'Monthly fees auto-generated, penalty calculation, payment status tracking. Parents can submit payments. Drivers confirm. Zero disputes.',
    'features.parent': 'Parent Portal',
    'features.parentdesc': "Dedicated portal for parents to track their child's journey, view trip history, rate drivers, pay fees, and manage enrollments.",
    'features.whatsapp': 'WhatsApp + SMS Alerts',
    'features.whatsappdesc': 'Send pickup/drop notifications via WhatsApp or SMS. Share daily reports, fee reminders, and emergency alerts instantly.',
    'features.languages': '6 Indian Languages',
    'features.languagesdesc': "Full support for English, Hindi, Malayalam, Tamil, Marathi, and Gujarati. Use the app in the language you're comfortable with.",
    'features.transfer': 'Transfer & Withdraw',
    'features.transferdesc': 'Parents can transfer children between vans or withdraw — with proper driver approval workflow. Pending dues automatically calculated.',
    'features.history': 'Trip History & Reports',
    'features.historydesc': 'Complete daily timeline of every pickup and drop. Monthly reports, attendance tracking, and payment summaries at your fingertips.',
    'features.notifications': 'Smart Notifications',
    'features.notificationsdesc': 'Real-time alerts for transfers, enrollments, fee payments, and journey events. Never miss an important update.',
    'how.badge': '🔄 How It Works',
    'how.title': 'Get Started in',
    'how.minutes': '3 Minutes',
    'how.desc': 'Simple setup. No training needed. Works right away.',
    'how.driverstitle': '🚐 For Drivers / Operators',
    'how.step1': 'Sign Up with OTP',
    'how.step1desc': "Enter your mobile number, get an OTP, and you're in. Add your van details & photo.",
    'how.step2': 'Add Passengers',
    'how.step2desc': 'Add students/passengers with name, parent mobile, pickup location, and monthly fee.',
    'how.step3': 'Start Journey',
    'how.step3desc': "Tap to pick up each passenger. Safety check validates everyone's accounted for. Done!",
    'how.step4': 'Collect Fees',
    'how.step4desc': 'Auto-generated monthly bills. Track who paid, send reminders. No more cash chaos.',
    'how.parentstitle': '👪 For Parents / Passengers',
    'how.pstep1': 'Find a Van',
    'how.pstep1desc': 'Search by pincode or location. Browse nearby vans with ratings, photos & pricing.',
    'how.pstep2': 'Enroll Your Child',
    'how.pstep2desc': 'Send enrollment request. Driver reviews and accepts with quoted fee.',
    'how.pstep3': 'Track Daily Trips',
    'how.pstep3desc': 'See real-time pickup/drop status. Get notifications. View complete timeline.',
    'how.pstep4': 'Pay & Rate',
    'how.pstep4desc': 'Pay monthly fees digitally. Rate the driver. Transfer or withdraw anytime.',
    'whom.badge': '🎯 Who Is It For?',
    'whom.title': 'Works for',
    'whom.every': 'Every',
    'whom.titleend': 'Daily Commute',
    'whom.desc': 'Same powerful platform, adapted for every use case',
    'whom.school': 'School Van Drivers',
    'whom.schooldesc': 'Track 10-30 students daily. Parent notifications. Safety checks. Fee management. Built exactly for you.',
    'whom.schoolstat': '2M+ vans in India',
    'whom.auto': 'Auto-Rickshaws',
    'whom.autodesc': 'Shared daily commute management. Track office-goers, college students with fixed routes.',
    'whom.autostat': '500K+ shared autos',
    'whom.corporate': 'Corporate Shuttles',
    'whom.corporatedesc': 'Tech park and office shuttles. Employee pickup tracking. Fleet management made easy.',
    'whom.corporatestat': '50K+ corporate fleets',
    'whom.carpool': 'Car Pools',
    'whom.carpooldesc': 'Apartment and society car pools. Track members, split costs, manage daily schedules.',
    'whom.carpoolstat': '100K+ car pools',
    'whom.coaching': 'Coaching Centers',
    'whom.coachingdesc': 'Transport students to coaching classes. Attendance tracking with journey safety.',
    'whom.coachingstat': '200K+ coaching vans',
    'whom.factory': 'Factory Shuttles',
    'whom.factorydesc': 'Worker transport from villages to factories. Shift management with automated tracking.',
    'whom.factorystat': '80K+ factory shuttles',
    'safety.badge': '🛡️ Safety First',
    'safety.title': 'No Passenger',
    'safety.leftbehind': 'Left Behind',
    'safety.desc': "Van Saathi's unique journey safety system ensures every passenger is accounted for — before, during, and after every trip.",
    'safety.count': 'Passenger Count Validation',
    'safety.countdesc': 'Before starting, the app checks: "You picked 8, but 10 are assigned." Get warned before you leave.',
    'safety.bothway': 'Both-Way Tracking',
    'safety.bothwaydesc': 'Morning pickup and afternoon drop — both tracked separately with full timeline.',
    'safety.parentalert': 'Instant Parent Alerts',
    'safety.parentalertdesc': 'Parents know the moment their child is picked up or dropped. No more anxious waiting.',
    'safety.verification': 'Driver Verification',
    'safety.verificationdesc': 'License, fitness certificate, and insurance details visible to parents. Full transparency.',
    'safety.warning': 'Safety Warning!',
    'safety.warningdesc': '2 passengers not yet picked up. Are you sure you want to start the journey?',
    'safety.pickedup': 'Picked Up',
    'safety.missing': 'Missing',
    'safety.total': 'Total',
    'safety.continue': '✅ Continue Anyway',
    'safety.wait': '⏳ Wait for All',
    'screenshots.badge': '📱 App Preview',
    'screenshots.title': 'Beautiful, Simple,',
    'screenshots.powerful': 'Powerful',
    'screenshots.desc': 'Designed for drivers who need things to just work. No complexity.',
    'screenshots.pickup': 'Pickup Dashboard',
    'screenshots.pickupdesc': 'See all passengers at a glance. One-tap status updates.',
    'screenshots.fee': 'Fee Dashboard',
    'screenshots.feedesc': 'Auto-generated bills. Track payments. Send reminders.',
    'screenshots.parent': 'Parent Dashboard',
    'screenshots.parentdesc': 'Real-time tracking. Trip timeline. Complete peace of mind.',
    'lang.badge': '🌐 Multi-Language',
    'lang.title': 'Use in',
    'lang.yourlang': 'Your Language',
    'lang.desc': "Van Saathi supports 6 Indian languages. Switch anytime with one tap. The entire app — every button, every message — in the language you're comfortable with.",
    'pricing.badge': '💰 Pricing',
    'pricing.title': 'Incredibly',
    'pricing.affordable': 'Affordable',
    'pricing.desc': 'Less than the cost of a cup of chai per month',
    'pricing.freebadge': '🆓 Start Free',
    'pricing.freetrial': 'Free Trial',
    'pricing.freeprice': '₹0',
    'pricing.freeperiod': 'for 30 days',
    'pricing.f1': '✅ All features unlocked',
    'pricing.f2': '✅ Unlimited passengers',
    'pricing.f3': '✅ Safety features',
    'pricing.f4': '✅ Fee management',
    'pricing.f5': '✅ Parent portal',
    'pricing.f6': '✅ 6 languages',
    'pricing.f7': '✅ No credit card required',
    'pricing.startfree': 'Start Free Trial',
    'pricing.popularbadge': '⭐ Most Popular',
    'pricing.monthly': 'Monthly',
    'pricing.monthlyprice': '₹49',
    'pricing.monthlyperiod': 'per month',
    'pricing.m1': '✅ Everything in Free Trial',
    'pricing.m2': '✅ WhatsApp notifications',
    'pricing.m3': '✅ SMS alerts',
    'pricing.m4': '✅ Priority support',
    'pricing.m5': '✅ Trip history forever',
    'pricing.m6': '✅ Payment reports',
    'pricing.m7': '✅ Sub-driver management',
    'pricing.getstarted': 'Get Started',
    'pricing.note': '🎉 That\'s just <strong>₹1.6 per day</strong>! Less than a cup of chai. For managing your entire business.',
    'testimonials.badge': '💬 What They Say',
    'testimonials.title': 'Loved by',
    'testimonials.highlight': 'Drivers & Parents',
    'cta.title': 'Start Managing Your Daily Commute',
    'cta.smart': 'Smartly',
    'cta.desc': 'Join thousands of drivers across India. Free for 30 days. No credit card needed.',
    'cta.googleplay': 'Google Play',
    'cta.googleplayon': 'GET IT ON',
    'cta.appstore': 'App Store',
    'cta.appstoreon': 'DOWNLOAD ON',
    'cta.f1': '✅ Free 30-day trial',
    'cta.f2': '✅ No credit card',
    'cta.f3': '✅ Works offline',
    'cta.f4': '✅ 6 languages',
    'footer.desc': "India's smartest daily commute management platform. Built for drivers. Loved by parents.",
    'footer.product': 'Product',
    'footer.usecases': 'Use Cases',
    'footer.support': 'Support',
    'footer.helpcenter': 'Help Center',
    'footer.contactus': 'Contact Us',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms & Conditions',
    'footer.schoolvans': 'School Vans',
    'footer.autos': 'Auto Rickshaws',
    'footer.shuttles': 'Corporate Shuttles',
    'footer.carpools': 'Car Pools',
    'footer.copyright': '© 2026 Van Saathi. Made with ❤️ in India.',
  },
  hi: {
    'nav.features': 'फीचर्स',
    'nav.how': 'कैसे काम करता है',
    'nav.forwhom': 'किसके लिए',
    'nav.safety': 'सुरक्षा',
    'nav.pricing': 'प्राइसिंग',
    'nav.reviews': 'रिव्यू',
    'nav.download': 'ऐप डाउनलोड करें',
    'hero.badge': '🇮🇳 भारत में निर्मित • 6 भाषाएँ',
    'hero.title1': 'आपकी डेली कम्यूट,',
    'hero.title2': 'स्मार्टली मैनेज्ड',
    'hero.subtitle': 'वैन, ऑटो, शटल, कार पूल के लिए सम्पूर्ण ऐप। यात्रा ट्रैक करें, फीस मैनेज करें, हर पैसेंजर की सुरक्षा — सब कुछ मोबाइल से।',
    'hero.stat1': '1-टैप',
    'hero.stat1label': 'पिकअप & ड्रॉप',
    'hero.stat2': '100%',
    'hero.stat2label': 'सुरक्षा जांच',
    'hero.stat3': '₹0',
    'hero.stat3label': '30 दिन फ्री',
    'hero.download': 'फ्री डाउनलोड करें',
    'hero.seehow': 'कैसे काम करता है',
    'hero.trust': 'ड्राइवर्स का भरोसा, पूरे भारत में',
    'trusted.schoolvans': '🏫 स्कूल वैन',
    'trusted.autos': '🛺 ऑटो रिक्शा',
    'trusted.shuttles': '🚌 कॉर्पोरेट शटल',
    'trusted.carpools': '🚗 कार पूल',
    'trusted.factories': '🏭 फैक्ट्री शटल',
    'trusted.coaching': '🏫 कोचिंग सेंटर',
    'problem.badge': '😫 समस्या',
    'problem.title': 'डेली कम्यूट मैनेजमेंट है',
    'problem.nightmare': 'सिरदर्द',
    'problem.desc': 'हर वैन ड्राइवर, ऑटो-रिक्शा, शटल सर्विस को यही दिक्कतें आती हैं',
    'problem.manual': 'मैन्युअल ट्रैकिंग',
    'problem.manualdesc': 'कागज़-कलम रजिस्टर, भूले हुए रिकॉर्ड, किसे पिक किया पता नहीं',
    'problem.fee': 'फीस कलेक्शन की अफरा-तफरी',
    'problem.feedesc': 'हर महीने पेमेंट के पीछे भागना, कोई रसीद नहीं, किसने कितना दिया विवाद',
    'problem.calls': 'लगातार फोन कॉल्स',
    'problem.callsdesc': '"वैन कहाँ है?" "बच्चा पिक हुआ?" — 50+ कॉल्स रोज़',
    'problem.safety': 'सुरक्षा की चिंता',
    'problem.safetydesc': 'हर स्टॉप पर हर पैसेंजर की गिनती का कोई सिस्टम नहीं',
    'problem.internet': 'इंटरनेट नहीं?',
    'problem.internetdesc': 'अधिकतर ऐप्स को लगातार इंटरनेट चाहिए। गाँवों में नेटवर्क कमजोर',
    'problem.language': 'भाषा की बाधा',
    'problem.languagedesc': 'सिर्फ अंग्रेज़ी ऐप्स हिंदी/स्थानीय ड्राइवरों के लिए बेकार',
    'features.badge': '✨ समाधान',
    'features.title': 'Van Saathi सब कुछ बनाता है',
    'features.simple': 'आसान',
    'features.desc': 'एक ऐप। हर फीचर। ऑफलाइन भी। आपकी भाषा में।',
    'features.tap': 'टैप करें!',
    'features.rahulpicked': '✅ राहुल पिकअप हो गया',
    'features.sms': '📱 पेरेंट को SMS भेजा गया',
    'features.pickup': '1-टैप पिकअप & ड्रॉप',
    'features.pickupdesc': 'एक टैप में पिकअप, ड्रॉप या अनुपस्थित मार्क करें। पेरेंट्स को तुरंत नोटिफिकेशन। अब 50 फोन कॉल्स नहीं!',
    'features.safety': 'यात्रा सुरक्षा सिस्टम',
    'features.safetydesc': 'हर यात्रा से पहले स्मार्ट पैसेंजर काउंट चेक। कोई छूटा तो अलर्ट। अब कोई बच्चा पीछे नहीं छूटेगा।',
    'features.unique': 'विशेष फीचर',
    'features.fee': 'ऑटोमेटेड फीस ट्रैकिंग',
    'features.feedesc': 'मासिक फीस ऑटो-जेनरेट, पेनल्टी कैलकुलेशन, पेमेंट स्टेटस ट्रैकिंग। पेरेंट्स पेमेंट भेजें, ड्राइवर कन्फर्म करें। कोई विवाद नहीं।',
    'features.parent': 'पेरेंट पोर्टल',
    'features.parentdesc': 'पेरेंट्स के लिए पोर्टल — यात्रा ट्रैकिंग, ट्रिप हिस्ट्री, ड्राइवर रेटिंग, फीस पेमेंट, एनरोलमेंट मैनेजमेंट।',
    'features.whatsapp': 'WhatsApp + SMS अलर्ट',
    'features.whatsappdesc': 'WhatsApp या SMS से पिकअप/ड्रॉप नोटिफिकेशन भेजें। डेली रिपोर्ट, फीस रिमाइंडर, इमरजेंसी अलर्ट तुरंत भेजें।',
    'features.languages': '6 भारतीय भाषाएँ',
    'features.languagesdesc': 'अंग्रेज़ी, हिंदी, मलयालम, तमिल, मराठी, गुजराती — अपनी भाषा में इस्तेमाल करें।',
    'features.transfer': 'ट्रांसफर & विदड्रॉ',
    'features.transferdesc': 'पेरेंट्स बच्चों को वैन बदल सकते हैं या विदड्रॉ कर सकते हैं — ड्राइवर अप्रूवल के साथ। बकाया फीस ऑटोमैटिकली कैलकुलेट।',
    'features.history': 'ट्रिप हिस्ट्री & रिपोर्ट्स',
    'features.historydesc': 'हर पिकअप-ड्रॉप की पूरी टाइमलाइन। मासिक रिपोर्ट, अटेंडेंस, पेमेंट समरी — सब कुछ।',
    'features.notifications': 'स्मार्ट नोटिफिकेशन',
    'features.notificationsdesc': 'ट्रांसफर, एनरोलमेंट, फीस पेमेंट, यात्रा इवेंट्स के लिए रियल-टाइम अलर्ट। कोई अपडेट मिस न करें।',
    'how.badge': '🔄 कैसे काम करता है',
    'how.title': 'शुरू करें',
    'how.minutes': '3 मिनट में',
    'how.desc': 'सिंपल सेटअप। कोई ट्रेनिंग नहीं चाहिए। तुरंत शुरू करें।',
    'how.driverstitle': '🚐 ड्राइवर/ऑपरेटर के लिए',
    'how.step1': 'OTP से साइन अप',
    'how.step1desc': 'मोबाइल नंबर डालें, OTP पाएं, और लॉगिन करें। वैन डिटेल्स और फोटो जोड़ें।',
    'how.step2': 'पैसेंजर जोड़ें',
    'how.step2desc': 'स्टूडेंट्स/पैसेंजर्स का नाम, पेरेंट मोबाइल, पिकअप लोकेशन, मासिक फीस जोड़ें।',
    'how.step3': 'यात्रा शुरू करें',
    'how.step3desc': 'हर पैसेंजर को टैप कर पिकअप करें। सेफ्टी चेक से सबकी गिनती पक्की। हो गया!',
    'how.step4': 'फीस कलेक्ट करें',
    'how.step4desc': 'मासिक बिल ऑटो-जेनरेट। किसने पे किया ट्रैक करें, रिमाइंडर भेजें। अब कैश का झंझट नहीं।',
    'how.parentstitle': '👪 पेरेंट्स/पैसेंजर के लिए',
    'how.pstep1': 'वैन खोजें',
    'how.pstep1desc': 'पिनकोड या लोकेशन से खोजें। पास की वैन, रेटिंग, फोटो, प्राइसिंग देखें।',
    'how.pstep2': 'बच्चे का एनरोलमेंट',
    'how.pstep2desc': 'एनरोलमेंट रिक्वेस्ट भेजें। ड्राइवर रिव्यू कर फीस बताएगा और एक्सेप्ट करेगा।',
    'how.pstep3': 'डेली ट्रिप ट्रैक करें',
    'how.pstep3desc': 'रियल-टाइम पिकअप/ड्रॉप स्टेटस देखें। नोटिफिकेशन पाएं। पूरी टाइमलाइन देखें।',
    'how.pstep4': 'फीस दें और रेट करें',
    'how.pstep4desc': 'मासिक फीस डिजिटल दें। ड्राइवर को रेट करें। कभी भी ट्रांसफर या विदड्रॉ करें।',
    'whom.badge': '🎯 किसके लिए है?',
    'whom.title': 'काम करता है',
    'whom.every': 'हर',
    'whom.titleend': 'डेली कम्यूट के लिए',
    'whom.desc': 'एक शक्तिशाली प्लेटफॉर्म, हर यूज़ केस के लिए',
    'whom.school': 'स्कूल वैन ड्राइवर',
    'whom.schooldesc': 'रोज़ 10-30 स्टूडेंट्स ट्रैक करें। पेरेंट नोटिफिकेशन। सेफ्टी चेक। फीस मैनेजमेंट। आपके लिए बना।',
    'whom.schoolstat': '20 लाख+ वैन भारत में',
    'whom.auto': 'ऑटो-रिक्शा',
    'whom.autodesc': 'शेयर्ड डेली कम्यूट मैनेजमेंट। ऑफिस-गोअर्स, कॉलेज स्टूडेंट्स ट्रैक करें।',
    'whom.autostat': '5 लाख+ शेयर्ड ऑटो',
    'whom.corporate': 'कॉर्पोरेट शटल',
    'whom.corporatedesc': 'टेक पार्क और ऑफिस शटल। कर्मचारी पिकअप ट्रैकिंग। फ्लीट मैनेजमेंट आसान।',
    'whom.corporatestat': '50K+ कॉर्पोरेट फ्लीट',
    'whom.carpool': 'कार पूल',
    'whom.carpooldesc': 'अपार्टमेंट और सोसायटी कार पूल। मेंबर्स ट्रैक करें, कॉस्ट बांटें, शेड्यूल मैनेज करें।',
    'whom.carpoolstat': '1 लाख+ कार पूल',
    'whom.coaching': 'कोचिंग सेंटर',
    'whom.coachingdesc': 'कोचिंग क्लासेस तक स्टूडेंट्स की ट्रांसपोर्ट। अटेंडेंस ट्रैकिंग + जर्नी सेफ्टी।',
    'whom.coachingstat': '2 लाख+ कोचिंग वैन',
    'whom.factory': 'फैक्ट्री शटल',
    'whom.factorydesc': 'गाँवों से फैक्ट्री तक वर्कर ट्रांसपोर्ट। शिफ्ट मैनेजमेंट + ऑटोमेटेड ट्रैकिंग।',
    'whom.factorystat': '80K+ फैक्ट्री शटल',
    'safety.badge': '🛡️ सुरक्षा पहले',
    'safety.title': 'कोई पैसेंजर',
    'safety.leftbehind': 'पीछे नहीं छूटेगा',
    'safety.desc': 'Van Saathi का यूनिक जर्नी सेफ्टी सिस्टम — हर पैसेंजर की गिनती, हर ट्रिप से पहले, दौरान और बाद में।',
    'safety.count': 'पैसेंजर काउंट वेलिडेशन',
    'safety.countdesc': 'शुरू करने से पहले ऐप चेक करता है: "8 पिक हुए, 10 असाइन हैं।" निकलने से पहले वॉर्निंग।',
    'safety.bothway': 'दोनों तरफ ट्रैकिंग',
    'safety.bothwaydesc': 'सुबह पिकअप और दोपहर ड्रॉप — दोनों अलग-अलग ट्रैक, पूरी टाइमलाइन।',
    'safety.parentalert': 'पेरेंट्स को तुरंत अलर्ट',
    'safety.parentalertdesc': 'बच्चा पिक या ड्रॉप हुआ — पेरेंट्स को तुरंत पता। अब चिंता नहीं।',
    'safety.verification': 'ड्राइवर वेरिफिकेशन',
    'safety.verificationdesc': 'लाइसेंस, फिटनेस सर्टिफिकेट, इंश्योरेंस — पेरेंट्स को सब दिखता है। पूर्ण पारदर्शिता।',
    'safety.warning': 'सुरक्षा चेतावनी!',
    'safety.warningdesc': '2 पैसेंजर अभी पिक नहीं हुए। क्या आप यात्रा शुरू करना चाहते हैं?',
    'safety.pickedup': 'पिक हुए',
    'safety.missing': 'छूट गए',
    'safety.total': 'कुल',
    'safety.continue': '✅ फिर भी जारी रखें',
    'safety.wait': '⏳ सबका इंतज़ार करें',
    'screenshots.badge': '📱 ऐप प्रीव्यू',
    'screenshots.title': 'सुंदर, सरल,',
    'screenshots.powerful': 'शक्तिशाली',
    'screenshots.desc': 'ड्राइवरों के लिए डिज़ाइन किया गया — बस काम करे, कोई झंझट नहीं।',
    'screenshots.pickup': 'पिकअप डैशबोर्ड',
    'screenshots.pickupdesc': 'सभी पैसेंजर एक नज़र में। एक-टैप स्टेटस अपडेट।',
    'screenshots.fee': 'फीस डैशबोर्ड',
    'screenshots.feedesc': 'ऑटो-जेनरेटेड बिल। पेमेंट ट्रैक। रिमाइंडर भेजें।',
    'screenshots.parent': 'पेरेंट डैशबोर्ड',
    'screenshots.parentdesc': 'रियल-टाइम ट्रैकिंग। ट्रिप टाइमलाइन। पूरी शांति।',
    'lang.badge': '🌐 बहु-भाषा',
    'lang.title': 'इस्तेमाल करें',
    'lang.yourlang': 'अपनी भाषा में',
    'lang.desc': 'Van Saathi 6 भारतीय भाषाओं में उपलब्ध है। एक टैप से कभी भी भाषा बदलें। पूरा ऐप — हर बटन, हर मैसेज — आपकी भाषा में।',
    'pricing.badge': '💰 प्राइसिंग',
    'pricing.title': 'बेहद',
    'pricing.affordable': 'किफ़ायती',
    'pricing.desc': 'एक कप चाय से भी कम, हर महीने',
    'pricing.freebadge': '🆓 फ्री शुरू करें',
    'pricing.freetrial': 'फ्री ट्रायल',
    'pricing.freeprice': '₹0',
    'pricing.freeperiod': '30 दिनों के लिए',
    'pricing.f1': '✅ सभी फीचर अनलॉक',
    'pricing.f2': '✅ अनलिमिटेड पैसेंजर',
    'pricing.f3': '✅ सेफ्टी फीचर्स',
    'pricing.f4': '✅ फीस मैनेजमेंट',
    'pricing.f5': '✅ पेरेंट पोर्टल',
    'pricing.f6': '✅ 6 भाषाएँ',
    'pricing.f7': '✅ क्रेडिट कार्ड नहीं चाहिए',
    'pricing.startfree': 'फ्री ट्रायल शुरू करें',
    'pricing.popularbadge': '⭐ सबसे लोकप्रिय',
    'pricing.monthly': 'मासिक',
    'pricing.monthlyprice': '₹49',
    'pricing.monthlyperiod': 'प्रति माह',
    'pricing.m1': '✅ फ्री ट्रायल की सब चीज़ें',
    'pricing.m2': '✅ WhatsApp नोटिफिकेशन',
    'pricing.m3': '✅ SMS अलर्ट',
    'pricing.m4': '✅ प्राइऑरिटी सपोर्ट',
    'pricing.m5': '✅ ट्रिप हिस्ट्री हमेशा',
    'pricing.m6': '✅ पेमेंट रिपोर्ट्स',
    'pricing.m7': '✅ सब-ड्राइवर मैनेजमेंट',
    'pricing.getstarted': 'शुरू करें',
    'pricing.note': '🎉 बस <strong>₹1.6 प्रति दिन</strong>! चाय से भी सस्ता। अपने पूरे बिज़नेस को मैनेज करने के लिए।',
    'testimonials.badge': '💬 लोग क्या कहते हैं',
    'testimonials.title': 'पसंद करते हैं',
    'testimonials.highlight': 'ड्राइवर और पेरेंट्स',
    'cta.title': 'अपनी डेली कम्यूट मैनेज करें',
    'cta.smart': 'स्मार्ट तरीके से',
    'cta.desc': 'भारत भर के हज़ारों ड्राइवर्स से जुड़ें। 30 दिन फ्री। क्रेडिट कार्ड नहीं चाहिए।',
    'cta.googleplay': 'Google Play',
    'cta.googleplayon': 'यहाँ से डाउनलोड करें',
    'cta.appstore': 'App Store',
    'cta.appstoreon': 'यहाँ से डाउनलोड करें',
    'cta.f1': '✅ 30 दिन फ्री ट्रायल',
    'cta.f2': '✅ क्रेडिट कार्ड नहीं',
    'cta.f3': '✅ ऑफलाइन काम करे',
    'cta.f4': '✅ 6 भाषाएँ',
    'footer.desc': 'भारत का सबसे स्मार्ट डेली कम्यूट मैनेजमेंट प्लेटफॉर्म। ड्राइवरों के लिए बना। पेरेंट्स का भरोसा।',
    'footer.product': 'प्रोडक्ट',
    'footer.usecases': 'यूज़ केसेस',
    'footer.support': 'सपोर्ट',
    'footer.helpcenter': 'हेल्प सेंटर',
    'footer.contactus': 'संपर्क करें',
    'footer.privacy': 'गोपनीयता नीति',
    'footer.terms': 'नियम और शर्तें',
    'footer.schoolvans': 'स्कूल वैन',
    'footer.autos': 'ऑटो रिक्शा',
    'footer.shuttles': 'कॉर्पोरेट शटल',
    'footer.carpools': 'कार पूल',
    'footer.copyright': '© 2026 Van Saathi. भारत में ❤️ से बना।',
  },

};

let currentLang = 'en';

function setLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    let value = translations[lang] && translations[lang][key];
    if (!value) value = translations['en'][key] || '';
    if (key === 'pricing.note') {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });
  if (langSelect) langSelect.value = lang;
}

const langSelect = document.getElementById('langSelect');
if (langSelect) {
  langSelect.addEventListener('change', (e) => {
    setLanguage(e.target.value);
  });
}

window.addEventListener('DOMContentLoaded', () => {
  if (langSelect) langSelect.value = currentLang;
  setLanguage(currentLang);
});

// ═══════════════════════════════════════
// VAN SAATHI - WEBSITE SCRIPTS
// ═══════════════════════════════════════

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll(
  '.feature-card, .problem-card, .whom-card, .step, .screenshot-card, .testimonial-card, .price-card, .safety-item, .lang-card'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Add stagger delay to grid children
document.querySelectorAll(
  '.problems-grid, .features-grid, .whom-grid, .screenshots-grid, .testimonial-grid, .languages-grid'
).forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.1}s`;
  });
});

// CSS class for animation
const style = document.createElement('style');
style.textContent = `
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);
