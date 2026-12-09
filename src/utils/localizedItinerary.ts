import { ALL_INDIA_REGIONS } from '../data/indiaRegions';
import {
  BudgetLineItem,
  CrowdLevel,
  DataStatus,
  GeneratedYatraPlan,
  YatraDestination,
} from '../types/yatra';
import { getLocalizedRegion } from './localizedRegions';
import { LANGUAGE_OPTIONS, Language, TRANSLATIONS } from './translations';
import { translateWmoCode } from './weatherService';

type NonEnLang = Exclude<Language, 'en'>;

const DEST_LOCALIZED: Record<
  string,
  Record<NonEnLang, { name: string; city: string; altName?: string; altDesc?: string }>
> = {
  'hampi-vijayanagara': {
    hi: { name: 'हम्पी पवित्र खंडहर और पत्थर का रथ', city: 'विजयनगर / होस्पेट', altName: 'कमलापुर पुरातत्व संग्रहालय', altDesc: 'विजयनगर काल की मूर्तियों और सिक्कों की वातानुकूलित दीर्घा।' },
    kn: { name: 'ಹಂಪಿ ಪವಿತ್ರ ಅವಶೇಷಗಳು ಮತ್ತು ಕಲ್ಲಿನ ರಥ', city: 'ವಿಜಯನಗರ / ಹೊಸಪೇಟೆ', altName: 'ಕಮಲಾಪುರ ಪುರಾತತ್ವ ವಸ್ತುಸಂಗ್ರಹಾಲಯ', altDesc: 'ವಿಜಯನಗರ ಕಾಲದ ಶಿಲ್ಪಗಳು ಮತ್ತು ನಾಣ್ಯಗಳ ಒಳಾಂಗಣ ಗ್ಯಾಲರಿ.' },
    ta: { name: 'ஹம்பி புனித இடிபாடுகள் & கல் தேர்', city: 'விஜயநகரம் / ஹோஸ்பேட்', altName: 'கமலாபுரம் தொல்லியல் அருங்காட்சியகம்', altDesc: 'விஜயநகர காலச் சிற்பங்கள் மற்றும் நாணயங்களின் உள் அரங்கம்.' },
    te: { name: 'హంపి పవిత్ర శిథిలాలు & రాతి రథం', city: 'విజయనగరం / హోస్పేట్', altName: 'కమలాపుర పురావస్తు మ్యూజియం', altDesc: 'విజయనగర కాలపు శిల్పాలు మరియు నాణేల ఇండోర్ గ్యాలరీ.' },
  },
  'badami-caves': {
    hi: { name: 'बादामी शैलकृत गुफा मंदिर', city: 'बागलकोट', altName: 'बादामी पुरातत्व संग्रहालय', altDesc: '6वीं शताब्दी की चालुक्य मूर्तियों का झील किनारे संग्रहालय।' },
    kn: { name: 'ಬಾದಾಮಿ ಕಲ್ಲು ಕೊರೆದ ಗುಹಾಂತರ ದೇವಾಲಯಗಳು', city: 'ಬಾಗಲಕೋಟೆ', altName: 'ಬಾದಾಮಿ ಪುರಾತತ್ವ ವಸ್ತುಸಂಗ್ರಹಾಲಯ', altDesc: '6ನೇ ಶತಮಾನದ ಚಾಲುಕ್ಯ ಶಿಲ್ಪಗಳ ಒಳಾಂಗಣ ಸಂಗ್ರಹಾಲಯ.' },
    ta: { name: 'பாதாமி குடைவரைக் குகைக் கோவில்கள்', city: 'பாகல்கோட்', altName: 'பாதாமி தொல்லியல் அருங்காட்சியகம்', altDesc: '6ஆம் நூற்றாண்டு சாளுக்கிய சிற்பங்கள் கொண்ட அருங்காட்சியகம்.' },
    te: { name: 'బాదామి రాతి గుహాలయాలు', city: 'బాగల్‌కోట్', altName: 'బాదామి పురావస్తు మ్యూజియం', altDesc: '6వ శతాబ్దపు చాళుక్య శిల్పాల ఇండోర్ మ్యూజియం.' },
  },
  'jaipur-amber-fort': {
    hi: { name: 'आमेर किला और शीश महल', city: 'जयपुर' },
    kn: { name: 'ಆಮೆರ್ ಕೋಟೆ ಮತ್ತು ಶೀಶ್ ಮಹಲ್', city: 'ಜೈಪುರ' },
    ta: { name: 'ஆம்பர் கோட்டை & ஷீஷ் மஹால்', city: 'ஜெய்ப்பூர்' },
    te: { name: 'అంబర్ కోట & శీష్ మహల్', city: 'జైపూర్' },
  },
  'bundi-taragarh': {
    hi: { name: 'बूंदी बावड़ियाँ और तारागढ़ किला', city: 'बूंदी' },
    kn: { name: 'ಬುಂದಿ ಮೆಟ್ಟಿಲು ಬಾವಿಗಳು ಮತ್ತು ತಾರಾಗಢ್ ಕೋಟೆ', city: 'ಬುಂದಿ' },
    ta: { name: 'பூந்தி படிக்கிணறுகள் & தாராகர் கோட்டை', city: 'பூந்தி' },
    te: { name: 'బూందీ మెట్ల బావులు & తారాగఢ్ కోట', city: 'బూందీ' },
  },
  'manali-solang': {
    hi: { name: 'सोलंग घाटी और रोहतांग दर्रा', city: 'कुल्लू / मनाली' },
    kn: { name: 'ಸೋಲಾಂಗ್ ಕಣಿವೆ ಮತ್ತು ರೋಹ್ಟಾಂಗ್ ಪಾಸ್', city: 'ಕುಲ್ಲು / ಮನಾಲಿ' },
    ta: { name: 'சோலாங் பள்ளத்தாக்கு & ரோஹ்தாங் கணவாய்', city: 'குலு / மணாலி' },
    te: { name: 'సోలాంగ్ లోయ & రోహ్‌తాంగ్ పాస్', city: 'కులు / మనాలి' },
  },
  'jibhi-tirthan': {
    hi: { name: 'जिभी और तीर्थन घाटी देवदार वन', city: 'कुल्लू / बंजार' },
    kn: { name: 'ಜಿಭಿ ಮತ್ತು ತೀರ್ಥನ್ ಕಣಿವೆ ಪೈನ್ ಕಾಡುಗಳು', city: 'ಕುಲ್ಲು / ಬಂಜಾರ್' },
    ta: { name: 'ஜிபி & தீர்த்தன் பள்ளத்தாக்கு காடுகள்', city: 'குலு / பஞ்சார்' },
    te: { name: 'జిభీ & తీర్థన్ లోయ పైన్ అడవులు', city: 'కులు / బంజార్' },
  },
  'ladakh-pangong': {
    hi: { name: 'पैंगोंग त्सो ऊँचाई वाली झील', city: 'लेह जिला' },
    kn: { name: 'ಪ್ಯಾಂಗಾಂಗ್ ತ್ಸೋ ಎತ್ತರದ ಉಪ್ಪು ಸರೋವರ', city: 'ಲೇಹ್ ಜಿಲ್ಲೆ' },
    ta: { name: 'பாங்காங் ட்சோ உயர உப்பு ஏரி', city: 'லே மாவட்டம்' },
    te: { name: 'పాంగోంగ్ త్సో ఎత్తైన ఉప్పు సరస్సు', city: 'లేహ్ జిల్లా' },
  },
  'ladakh-hanle': {
    hi: { name: 'हानले डार्क स्काई रिजर्व और वेधशाला', city: 'चांगथांग / हानले' },
    kn: { name: 'ಹಾನ್ಲೆ ಡಾರ್ಕ್ ಸ್ಕೈ ಮೀಸಲು ಮತ್ತು ವೀಕ್ಷಣಾಲಯ', city: 'ಚಾಂಗ್‌ಥಾಂಗ್ / ಹಾನ್ಲೆ' },
    ta: { name: 'ஹான்லே விண்மீன் காப்பகம் & ஆய்வகம்', city: 'சாங்தாங் / ஹான்லே' },
    te: { name: 'హాన్లే డార్క్ స్కై రిజర్వ్ & వేధశాల', city: 'చాంగ్‌థాంగ్ / హాన్లే' },
  },
  'kerala-alleppey': {
    hi: { name: 'अल्लेप्पी बैकवाटर्स और हाउसबोट क्रूज', city: 'अलप्पुझा' },
    kn: { name: 'ಅಲೆಪ್ಪಿ ಹಿನ್ನೀರು ಮತ್ತು ಹೌಸ್‌ಬೋಟ್ ಕ್ರೂಸ್', city: 'ಅಲಪ್ಪುಳ' },
    ta: { name: 'ஆலப்புழா காயல்கள் & படகு வீடு பயணம்', city: 'ஆலப்புழா' },
    te: { name: 'అలెప్పీ బ్యాక్‌వాటర్స్ & హౌస్‌బోట్ విహారం', city: 'అలప్పుజ' },
  },
  'kerala-marari': {
    hi: { name: 'मरारी शांत तट और मछुआरा गांव', city: 'मरारिकुलम / अलप्पुझा' },
    kn: { name: 'ಮರಾರಿ ಶಾಂತ ಕಡಲತೀರ ಮತ್ತು ಮೀನುಗಾರರ ಗ್ರಾಮ', city: 'ಮರಾರಿಕುಳಂ / ಅಲಪ್ಪುಳ' },
    ta: { name: 'மராரி அமைதிக் கடற்கரை & மீனவர் கிராமம்', city: 'மராரிகுளம் / ஆலப்புழா' },
    te: { name: 'మరారి ప్రశాంత బీచ్ & మత్స్యకార గ్రామం', city: 'మరారికుళం / అలప్పుజ' },
  },
  'meghalaya-cherrapunji': {
    hi: { name: 'चेरापूंजी (सोहरा) नोहकलिकाई जलप्रपात', city: 'पूर्वी खासी पहाड़ियाँ / सोहरा' },
    kn: { name: 'ಚಿರಾಪುಂಜಿ ನೋಹ್‌ಕಲಿಕೈ ಜಲಪಾತ', city: 'ಪೂರ್ವ ಖಾಸಿ ಬೆಟ್ಟಗಳು / ಸೊಹ್ರಾ' },
    ta: { name: 'சிரபுஞ்சி நோஹ்கலிகை நீர்வீழ்ச்சி', city: 'கிழக்கு காசி மலைகள் / சோஹ்ரா' },
    te: { name: 'చిరపుంజి నోహ్‌కలికై జలపాతం', city: 'తూర్పు ఖాసీ కొండలు / సోహ్రా' },
  },
  'meghalaya-nongriat': {
    hi: { name: 'नोंग्रियाट डबल डेकर लिविंग रूट ब्रिज', city: 'पूर्वी खासी पहाड़ियाँ / तिर्ना' },
    kn: { name: 'ನೋಂಗ್ರಿಯಾಟ್ ಡಬಲ್ ಡೆಕ್ಕರ್ ಜೀವಂತ ಬೇರು ಸೇತುವೆ', city: 'ಪೂರ್ವ ಖಾಸಿ ಬೆಟ್ಟಗಳು / ತಿರ್ನಾ' },
    ta: { name: 'நோங்க்ரியாட் இரட்டை அடுக்கு வேர் பாலம்', city: 'கிழக்கு காசி மலைகள் / திர்னா' },
    te: { name: 'నాంగ్రియాట్ డబుల్ డెక్కర్ లివింగ్ రూట్ బ్రిడ్జి', city: 'తూర్పు ఖాసీ కొండలు / తిర్నా' },
  },
  'up-varanasi-ghats': {
    hi: { name: 'वाराणसी दशाश्वमेध और गंगा आरती', city: 'वाराणसी (काशी)' },
    kn: { name: 'ವಾರಣಾಸಿ ದಶಾಶ್ವಮೇಧ ಮತ್ತು ಗಂಗಾ ಆರತಿ', city: 'ವಾರಣಾಸಿ (ಕಾಶಿ)' },
    ta: { name: 'வாரணாசி தசாஸ்வமேத் & கங்கை ஆரத்தி', city: 'வாரணாசி (காசி)' },
    te: { name: 'వారణాసి దశాశ్వమేధ & గంగా హారతి', city: 'వారణాసి (కాశీ)' },
  },
  'up-chunar-fort': {
    hi: { name: 'गंगा तट पर स्थित चुनार किला', city: 'मिर्जापुर / चुनार' },
    kn: { name: 'ಗಂಗಾ ನದಿಯ ತೀರದ ಚುನಾರ್ ಕೋಟೆ', city: 'ಮಿರ್ಜಾಪುರ್ / ಚುನಾರ್' },
    ta: { name: 'கங்கை நதிக்கரை சுனார் கோட்டை', city: 'மிர்சாபூர் / சுனார்' },
    te: { name: 'గంగా నది తీరంలోని చునార్ కోట', city: 'మీర్జాపూర్ / చునార్' },
  },
  'goa-baga-beach': {
    hi: { name: 'बागा बीच और फोर्ट अगुआडा', city: 'उत्तरी गोवा / बारदेज़' },
    kn: { name: 'ಬಾಗಾ ಬೀಚ್ ಮತ್ತು ಫೋರ್ಟ್ ಅಗುವಾಡಾ', city: 'ಉತ್ತರ ಗೋವಾ / ಬರ್ಡೆಜ್' },
    ta: { name: 'பாகா கடற்கரை & அகுவாடா கோட்டை', city: 'வடக்கு கோவா / பர்தேஸ்' },
    te: { name: 'బాగా బీచ్ & ఫోర్ట్ అగువాడా', city: 'ఉత్తర గోవా / బర్దేజ్' },
  },
  'goa-divar-island': {
    hi: { name: 'दीवार द्वीप और चोराओ पक्षी अभयारण्य', city: 'उत्तरी गोवा / मांडोवी मुहाना' },
    kn: { name: 'ದಿವಾರ್ ದ್ವೀಪ ಮತ್ತು ಚೋರಾವ್ ಪಕ್ಷಿಧಾಮ', city: 'ಉತ್ತರ ಗೋವಾ / ಮಾಂಡೋವಿ' },
    ta: { name: 'திவார் தீவு & சோராவ் பறவைகள் சரணாலயம்', city: 'வடக்கு கோவா / மாண்டோவி' },
    te: { name: 'దివార్ ద్వీపం & చోరావ్ పక్షి అభయారణ్యం', city: 'ఉత్తర గోవా / మాండోవి' },
  },
  'goa-basilica-bom-jesus': {
    hi: { name: 'बेसिलिका ऑफ बॉम जीसस और ओल्ड गोवा चर्च', city: 'ओल्ड गोवा / तिसवाड़ी' },
    kn: { name: 'ಬೆಸಿಲಿಕಾ ಆಫ್ ಬಾಮ್ ಜೀಸಸ್ ಮತ್ತು ಹಳೆಯ ಗೋವಾ', city: 'ಹಳೆಯ ಗೋವಾ / ತಿಸ್ವಾಡಿ' },
    ta: { name: 'பாம் ஜீசஸ் பசிலிக்கா & பழைய கோவா', city: 'பழைய கோவா / திஸ்வாடி' },
    te: { name: 'బెసిలికా ఆఫ్ బామ్ జీసస్ & ఓల్డ్ గోవా', city: 'ఓల్డ్ గోవా / తిస్వాడి' },
  },
  'goa-palolem-butterfly-beach': {
    hi: { name: 'पालोलेम बीच और बटरफ्लाई आइलैंड लैगून', city: 'दक्षिण गोवा / कानाकोना' },
    kn: { name: 'ಪಲೋಲೆಮ್ ಬೀಚ್ ಮತ್ತು ಬಟರ್‌ಫ್ಲೈ ದ್ವೀಪ', city: 'ದಕ್ಷಿಣ ಗೋವಾ / ಕಾಣಕೋಣ' },
    ta: { name: 'பலொலெம் கடற்கரை & பட்டர்ஃப்ளை தீவு', city: 'தெற்கு கோவா / கனகோனா' },
    te: { name: 'పలోలెం బీచ్ & బటర్‌ఫ్లై ద్వీపం', city: 'దక్షిణ గోవా / కానాకోనా' },
  },
  'goa-dudhsagar-waterfalls': {
    hi: { name: 'दूधसागर जलप्रपात और भगवान महावीर उद्यान', city: 'दक्षिण गोवा / पश्चिमी घाट' },
    kn: { name: 'ದೂಧ್‌ಸಾಗರ್ ಜಲಪಾತ ಮತ್ತು ಮಹಾವೀರ್ ಅಭಯಾರಣ್ಯ', city: 'ದಕ್ಷಿಣ ಗೋವಾ / ಪಶ್ಚಿಮ ಘಟ್ಟ' },
    ta: { name: 'தூத்சாகர் நீர்வீழ்ச்சி & மகாவீர் பூங்கா', city: 'தெற்கு கோவா / மேற்கு தொடர்ச்சி மலை' },
    te: { name: 'దూద్‌సాగర్ జలపాతం & మహావీర్ నేషనల్ పార్క్', city: 'దక్షిణ గోవా / పశ్చిమ కనుమలు' },
  },
  'goa-fontainhas-latin-quarter': {
    hi: { name: 'फोंटेनहास विरासत लैटिन क्वार्टर', city: 'पणजी / तिसवाड़ी' },
    kn: { name: 'ಫಾಂಟೇನ್ಹಾಸ್ ಪಾರಂಪರಿಕ ಲಾಟಿನ್ ಕ್ವಾರ್ಟರ್', city: 'ಪಣಜಿ / ತಿಸ್ವಾಡಿ' },
    ta: { name: 'ஃபோன்டெய்ன்ஹாஸ் பாரம்பரியப் பகுதி', city: 'பனாஜி / திஸ்வாடி' },
    te: { name: 'ఫాంటైన్హాస్ వారసత్వ లాటిన్ క్వార్టర్', city: 'పనాజీ / తిస్వాడి' },
  },
  'goa-cabo-de-rama-fort': {
    hi: { name: 'काबो दे रामा किला और कानागुइनिम चट्टानी मार्ग', city: 'दक्षिण गोवा / केपेम' },
    kn: { name: 'ಕಾಬೊ ಡಿ ರಾಮಾ ಕೋಟೆ ಮತ್ತು ಕನಗುಯಿನಿಮ್ ಹಾದಿ', city: 'ದಕ್ಷಿಣ ಗೋವಾ / ಕ್ವೆಪೆಮ್' },
    ta: { name: 'காபோ டி ராமா கோட்டை & கடல் முகடுப் பாதை', city: 'தெற்கு கோவா / க்யூபெம்' },
    te: { name: 'కాబో డి రామా కోట & కనగుయినిమ్ తీర దారి', city: 'దక్షిణ గోవా / క్వెపెమ్' },
  },
  'goa-chapora-vagator-fort': {
    hi: { name: 'चपोरा किला और वागाटोर सूर्यास्त चट्टानें', city: 'उत्तरी गोवा / बारदेज़' },
    kn: { name: 'ಚಪೋರಾ ಕೋಟೆ ಮತ್ತು ವಾಗಟೋರ್ ಸೂರ್ಯಾಸ್ತ ಶಿಖರ', city: 'ಉತ್ತರ ಗೋವಾ / ಬರ್ಡೆಜ್' },
    ta: { name: 'சபோரா கோட்டை & வகாதோர் சூரிய அஸ்தமன பாறைகள்', city: 'வடக்கு கோவா / பர்தேஸ்' },
    te: { name: 'చపోరా కోట & వాగతోర్ సూర్యాస్తమయ కొండలు', city: 'ఉత్తర గోవా / బర్దేజ్' },
  },
  'goa-tambdi-surla-temple': {
    hi: { name: 'तांबडी सुरला 12वीं सदी का महादेव वन मंदिर', city: 'दक्षिण गोवा / धारबंदोरा' },
    kn: { name: 'ತಾಂಬ್ಡಿ ಸುರ್ಲಾ 12ನೇ ಶತಮಾನದ ಮಹಾದೇವ ದೇವಾಲಯ', city: 'ದಕ್ಷಿಣ ಗೋವಾ / ಧಾರ್ಬಂದೋರಾ' },
    ta: { name: 'தாம்ப்டி சுர்லா 12ஆம் நூற்றாண்டு சிவன் கோவில்', city: 'தெற்கு கோவா / தார்பந்தோரா' },
    te: { name: 'తాంబ్డి సుర్లా 12వ శతాబ్దపు మహాదేవ ఆలయం', city: 'దక్షిణ గోవా / ధార్బందోరా' },
  },
  'goa-arambol-sweetwater-lake': {
    hi: { name: 'अरम्बोल मीठे पानी की झील और बरगद मार्ग', city: 'उत्तरी गोवा / पेरनेम' },
    kn: { name: 'ಅರಂಬೋಲ್ ಸಿಹಿನೀರಿನ ಸರೋವರ ಮತ್ತು ಆಲದ ಮರದ ಹಾದಿ', city: 'ಉತ್ತರ ಗೋವಾ / ಪೆರ್ನೆಮ್' },
    ta: { name: 'அரம்போல் நன்னீர் ஏரி & ஆலமரப் பாதை', city: 'வடக்கு கோவா / பெர்னெம்' },
    te: { name: 'అరంబోల్ మంచినీటి సరస్సు & మర్రి చెట్టు దారి', city: 'ఉత్తర గోవా / పెర్నెం' },
  },
  'sikkim-tsomgo': {
    hi: { name: 'त्सोंगमो हिमनद झील और नाथुला दर्रा', city: 'पूर्वी सिक्किम / गंगटोक' },
    kn: { name: 'ತ್ಸೊಮ್ಗೊ ಹಿಮನದಿ ಸರೋವರ ಮತ್ತು ನಾಥು ಲಾ ಪಾಸ್', city: 'ಪೂರ್ವ ಸಿಕ್ಕಿಂ / ಗ್ಯಾಂಗ್ಟಕ್' },
    ta: { name: 'ட்சோம்கோ பனி ஏரி & நாது லா கணவாய்', city: 'கிழக்கு சிக்கிம் / கேங்டாக்' },
    te: { name: 'త్సామ్గో హిమానీనద సరస్సు & నాథూ లా పాస్', city: 'తూర్పు సిక్కిం / గ్యాంగ్‌టక్' },
  },
  'sikkim-dzongu': {
    hi: { name: 'जोंगू विशेष लेप्चा जनजातीय अभयारण्य', city: 'उत्तरी सिक्किम / मंगन' },
    kn: { name: 'ಝೊಂಗು ವಿಶೇಷ ಲೆಪ್ಚಾ ಬುಡಕಟ್ಟು ಮೀಸಲು', city: 'ಉತ್ತರ ಸಿಕ್ಕಿಂ / ಮಂಗನ್' },
    ta: { name: 'சோங்கு பழங்குடி லெப்சா காப்பகம்', city: 'வடக்கு சிக்கிம் / மங்கன்' },
    te: { name: 'జోంగు ప్రత్యేక లెప్చా గిరిజన అభయారణ్యం', city: 'ఉత్తర సిక్కిం / మంగన్' },
  },
};

const CITY_NAME_TRANSLATIONS: Record<string, Record<NonEnLang, string>> = {
  bengaluru: { hi: 'बेंगलुरु', kn: 'ಬೆಂಗಳೂರು', ta: 'பெங்களூரு', te: 'బెంగళూరు' },
  bangalore: { hi: 'बेंगलुरु', kn: 'ಬೆಂಗಳೂರು', ta: 'பெங்களூரு', te: 'బెంగళూరు' },
  delhi: { hi: 'दिल्ली', kn: 'ದೆಹಲಿ', ta: 'டெல்லி', te: 'ఢిల్లీ' },
  'new delhi': { hi: 'नई दिल्ली', kn: 'ನವದೆಹಲಿ', ta: 'புது டெல்லி', te: 'న్యూఢిల్లీ' },
  mumbai: { hi: 'मुंबई', kn: 'ಮುಂಬೈ', ta: 'மும்பை', te: 'ముంబై' },
  hyderabad: { hi: 'हैदराबाद', kn: 'ಹೈದರಾಬಾದ್', ta: 'ஹைதராபாத்', te: 'హైదరాబాద్' },
  chennai: { hi: 'चेन्नई', kn: 'ಚೆನ್ನೈ', ta: 'சென்னை', te: 'చెన్నై' },
  kolkata: { hi: 'कोलकाता', kn: 'ಕೋಲ್ಕತ್ತಾ', ta: 'கொல்கத்தா', te: 'కోల్‌కతా' },
  jaipur: { hi: 'जयपुर', kn: 'ಜೈಪುರ', ta: 'ஜெய்ப்பூர்', te: 'జైపూర్' },
  goa: { hi: 'गोवा', kn: 'ಗೋವಾ', ta: 'கோவா', te: 'గోవా' },
  kochi: { hi: 'कोच्चि', kn: 'ಕೊಚ್ಚಿ', ta: 'கொச்சி', te: 'కొచ్చి' },
  pune: { hi: 'पुणे', kn: 'ಪುಣೆ', ta: 'புனே', te: 'పుణె' },
  mysuru: { hi: 'मैसूर', kn: 'ಮೈಸೂರು', ta: 'மைசூர்', te: 'మైసూర్' },
};

export function localizeCityName(city: string, lang: Language): string {
  if (lang === 'en') return city;
  const key = city.trim().toLowerCase();
  return CITY_NAME_TRANSLATIONS[key]?.[lang] || city;
}

export function getLocalizedDestination(
  dest: YatraDestination,
  lang: Language
): YatraDestination {
  if (lang === 'en') {
    return {
      ...dest,
      hindiName: '',
    };
  }

  const region = ALL_INDIA_REGIONS.find((r) => r.id === dest.stateId);
  const localizedRegion = region ? getLocalizedRegion(region, lang) : null;
  const entry = DEST_LOCALIZED[dest.id]?.[lang];

  // For synthesized destinations (`<stateId>-dyn-...`), attempt to match region place names
  let resolvedName = entry?.name || dest.name;
  let resolvedCity = entry?.city || dest.cityOrDistrict;
  if (!entry && region && localizedRegion) {
    const fIdx = region.famousPlaces.findIndex(
      (p) => p.toLowerCase() === dest.name.toLowerCase()
    );
    if (fIdx >= 0 && localizedRegion.famousPlaces[fIdx]) {
      resolvedName = localizedRegion.famousPlaces[fIdx];
    } else {
      const oIdx = region.offbeatPlaces.findIndex(
        (p) => p.toLowerCase() === dest.name.toLowerCase()
      );
      if (oIdx >= 0 && localizedRegion.offbeatPlaces[oIdx]) {
        resolvedName = localizedRegion.offbeatPlaces[oIdx];
      }
    }
    resolvedCity = `${localizedRegion.capital}`;
  }

  const t = TRANSLATIONS[lang];
  const localizedState = localizedRegion?.name || dest.stateName;

  const networkText: Record<NonEnLang, YatraDestination['connectivity']['mobileNetwork']> = {
    hi: dest.connectivity.mobileNetwork,
    kn: dest.connectivity.mobileNetwork,
    ta: dest.connectivity.mobileNetwork,
    te: dest.connectivity.mobileNetwork,
  };

  const localizedBestTimeReason: Record<NonEnLang, string> = {
    hi: dest.isOffbeat
      ? 'कम भीड़ के कारण शांतिपूर्ण भ्रमण और फोटोग्राफी के लिए उत्तम समय।'
      : 'सुबह जल्दी पहुँचने से कतारों और दोपहर की भीड़ से बचाव होता है।',
    kn: dest.isOffbeat
      ? 'ಕಡಿಮೆ ಜನಸಂದಣಿ ಇರುವುದರಿಂದ ಶಾಂತವಾಗಿ ಸುತ್ತಾಡಲು ಮತ್ತು ಛಾಯಾಗ್ರಹಣಕ್ಕೆ ಉತ್ತಮ.'
      : 'ಮುಂಜಾನೆ ಭೇಟಿ ನೀಡಿದರೆ ಸರತಿ ಸಾಲು ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಜನಸಂದಣಿ ತಪ್ಪಿಸಬಹುದು.',
    ta: dest.isOffbeat
      ? 'கூட்டம் குறைவாக இருப்பதால் அமைதியாகச் சுற்றிப் பார்க்க சிறந்த நேரம்.'
      : 'அதிகாலை செல்வதால் வரிசைகள் மற்றும் மதியக் கூட்டத்தைத் தவிர்க்கலாம்.',
    te: dest.isOffbeat
      ? 'తక్కువ రద్దీ ఉండడం వల్ల ప్రశాంతంగా తిరగడానికి మరియు ఫోటోలకు అనువైన సమయం.'
      : 'ఉదయాన్నే చేరుకుంటే క్యూలు మరియు మధ్యాహ్న రద్దీ నుండి తప్పించుకోవచ్చు.',
  };

  const localizedBestTimeOfDay: Record<NonEnLang, string> = {
    hi: dest.isOffbeat ? '07:00 - 10:30 (शांत सुबह)' : '08:00 - 11:00 या 16:30 सूर्यास्त',
    kn: dest.isOffbeat ? '07:00 - 10:30 (ಶಾಂತ ಮುಂಜಾನೆ)' : '08:00 - 11:00 ಅಥವಾ 16:30 ಸೂರ್ಯಾಸ್ತ',
    ta: dest.isOffbeat ? '07:00 - 10:30 (அமைதி காலை)' : '08:00 - 11:00 அல்லது 16:30 மாலை',
    te: dest.isOffbeat ? '07:00 - 10:30 (ప్రశాంత ఉదయం)' : '08:00 - 11:00 లేదా 16:30 సూర్యాస్తమయం',
  };

  const localizedHospital: Record<NonEnLang, string> = {
    hi: `${localizedState} जिला एवं आपातकालीन अस्पताल`,
    kn: `${localizedState} ಜಿಲ್ಲಾ ಮತ್ತು ತುರ್ತು ಆಸ್ಪತ್ರೆ`,
    ta: `${localizedState} மாவட்ட & அவசர மருத்துவமனை`,
    te: `${localizedState} జిల్లా & అత్యవసర ఆసుపత్రి`,
  };

  const localizedPharmacy: Record<NonEnLang, string> = {
    hi: `${localizedState} 24x7 मुख्य दवाखाना`,
    kn: `${localizedState} 24x7 ಮುಖ್ಯ ಔಷಧಾಲಯ`,
    ta: `${localizedState} 24x7 முதன்மை மருந்தகம்`,
    te: `${localizedState} 24x7 ప్రధాన ఫార్మసీ`,
  };

  const localizedAltName: Record<NonEnLang, string> = {
    hi: entry?.altName || `${localizedRegion?.capital || localizedState} क्षेत्रीय विरासत संग्रहालय व शिल्प केंद्र`,
    kn: entry?.altName || `${localizedRegion?.capital || localizedState} ಪ್ರಾದೇಶಿಕ ಪರಂಪರೆ ವಸ್ತುಸಂಗ್ರಹಾಲಯ`,
    ta: entry?.altName || `${localizedRegion?.capital || localizedState} பிராந்திய பாரம்பரிய அருங்காட்சியகம்`,
    te: entry?.altName || `${localizedRegion?.capital || localizedState} ప్రాంతీయ వారసత్వ మ్యూజియం`,
  };

  const localizedAltDesc: Record<NonEnLang, string> = {
    hi: entry?.altDesc || `${localizedState} की कला, संस्कृति और इतिहास को दर्शाने वाली सुरक्षित इनडोर दीर्घा।`,
    kn: entry?.altDesc || `${localizedState} ರಾಜ್ಯದ ಕಲೆ ಮತ್ತು ಇತಿಹಾಸವನ್ನು ತೋರಿಸುವ ಸುರಕ್ಷಿತ ಒಳಾಂಗಣ ಗ್ಯಾಲರಿ.`,
    ta: entry?.altDesc || `${localizedState} கலை மற்றும் வரலாற்றைக் காட்டும் பாதுகாப்பான உள் அரங்கம்.`,
    te: entry?.altDesc || `${localizedState} కళ మరియు చరిత్రను చూపే సురక్షిత ఇండోర్ గ్యాలరీ.`,
  };

  const localizedWeatherCondition: Record<NonEnLang, string> = {
    hi: dest.weather.rainProb > 40 ? 'हल्की बारिश की संभावना' : 'सुहावना और साफ मौसम',
    kn: dest.weather.rainProb > 40 ? 'ಮಳೆಯ ಸಾಧ್ಯತೆ' : 'ಆಹ್ಲಾದಕರ ಮತ್ತು ಸ್ಪಷ್ಟ ಹವಾಮಾನ',
    ta: dest.weather.rainProb > 40 ? 'மழைக்கான வாய்ப்பு' : 'இதமான மற்றும் தெளிவான வானிலை',
    te: dest.weather.rainProb > 40 ? 'వర్ష సూచన' : 'ఆహ్లాదకరమైన మరియు నిర్మల వాతావరణం',
  };

  const localizedWeatherSource: Record<NonEnLang, string> = {
    hi: 'आईएमडी और ओपन-मीटियो लाइव मॉडल',
    kn: 'ಐಎಂಡಿ ಮತ್ತು ಓಪನ್-ಮೆಟಿಯೋ ಲೈವ್ ಮಾದರಿ',
    ta: 'ஐஎம்டி & ஓபன்-மீடியோ நேரடி தரவு',
    te: 'ఐఎండీ & ఓపెన్-మెటియో లైవ్ డేటా',
  };

  const localizedOpeningHours: Record<NonEnLang, string> = {
    hi: dest.openingHours.includes('24/7') ? '24 घंटे खुला (दिन का उजाला श्रेष्ठ)' : 'सुबह 08:30 - शाम 06:00',
    kn: dest.openingHours.includes('24/7') ? '24 ಗಂಟೆ ತೆರೆದಿದೆ (ಹಗಲು ಉತ್ತಮ)' : 'ಬೆಳಿಗ್ಗೆ 08:30 - ಸಂಜೆ 06:00',
    ta: dest.openingHours.includes('24/7') ? '24 மணி நேரம் திறந்திருக்கும் (பகல் சிறந்தது)' : 'காலை 08:30 - மாலை 06:00',
    te: dest.openingHours.includes('24/7') ? '24 గంటలు తెరిచి ఉంటుంది (పగలు ఉత్తమం)' : 'ఉదయం 08:30 - సాయంత్రం 06:00',
  };

  return {
    ...dest,
    name: resolvedName,
    hindiName: '',
    stateName: localizedState,
    cityOrDistrict: resolvedCity,
    bestTimeOfDay: localizedBestTimeOfDay[lang],
    bestTimeReason: localizedBestTimeReason[lang],
    openingHours: localizedOpeningHours[lang],
    permitRequired: localizedRegion?.permitsRequired?.[0] || dest.permitRequired,
    weather: {
      ...dest.weather,
      condition: localizedWeatherCondition[lang],
      source: localizedWeatherSource[lang],
      status: dest.weather.status,
    },
    badWeatherAlternative: dest.badWeatherAlternative
      ? {
          ...dest.badWeatherAlternative,
          name: localizedAltName[lang],
          description: localizedAltDesc[lang],
        }
      : undefined,
    nearbyMedical: {
      ...dest.nearbyMedical,
      hospitalName: localizedHospital[lang],
      pharmacyName: localizedPharmacy[lang],
    },
    connectivity: {
      ...dest.connectivity,
      mobileNetwork: networkText[lang],
    },
    imageCredit: t.tagline,
  };
}

export function getCrowdLabel(level: CrowdLevel, lang: Language): string {
  const t = TRANSLATIONS[lang];
  switch (level) {
    case 'low':
      return t.crowdLow;
    case 'moderate':
      return t.crowdModerate;
    case 'high':
      return t.crowdHigh;
    case 'very_high':
      return t.crowdVeryHigh;
  }
}

export function getDataStatusLabel(status: DataStatus, lang: Language): string {
  const t = TRANSLATIONS[lang];
  switch (status) {
    case 'Live':
      return t.statusLive;
    case 'Estimated':
      return t.statusEstimated;
    case 'Historical Climate Avg':
      return t.statusClimateAvg;
  }
}

export function getBudgetCategoryLabel(
  category: BudgetLineItem['category'],
  lang: Language
): string {
  const t = TRANSLATIONS[lang];
  switch (category) {
    case 'Transport':
      return t.catTransport;
    case 'Accommodation':
      return t.catAccommodation;
    case 'Meals & Dining':
      return t.catMeals;
    case 'Sightseeing & Permits':
      return t.catSightseeing;
    case 'Contingency Buffer':
      return t.catContingency;
  }
}

export function getSlotLabel(
  slot: 'Morning (07:30 - 11:30 AM)' | 'Afternoon (12:30 - 04:00 PM)' | 'Evening (04:30 - 08:30 PM)',
  lang: Language
): string {
  const t = TRANSLATIONS[lang];
  if (slot.startsWith('Morning')) return t.slotMorning;
  if (slot.startsWith('Afternoon')) return t.slotAfternoon;
  return t.slotEvening;
}

export function getLocalizedMobileNetwork(val: string, lang: Language): string {
  if (lang === 'en') return val;
  if (val.includes('Zero Signal')) {
    return {
      hi: 'शून्य सिग्नल / ऑफ़लाइन क्षेत्र',
      kn: 'ಸಿಗ್ನಲ್ ಇಲ್ಲ / ಆಫ್‌ಲೈನ್ ಪ್ರದೇಶ',
      ta: 'சிக்னல் இல்லை / ஆஃப்லைன் பகுதி',
      te: 'సిగ్నల్ లేదు / ఆఫ్‌లైన్ ప్రాంతం',
    }[lang];
  }
  if (val.includes('BSNL')) {
    return {
      hi: 'बीएसएनएल मुख्य / सीमित जियो सिग्नल',
      kn: 'ಬಿಎಸ್‌ಎನ್‌ಎಲ್ ಮುಖ್ಯ / ಸೀಮಿತ ಜಿಯೋ',
      ta: 'பிஎஸ்என்எல் முதன்மை / குறைந்த ஜியோ',
      te: 'బీఎస్‌ఎన్‌ఎల్ ప్రధానం / పరిమిత జియో',
    }[lang];
  }
  return {
    hi: '4G/5G (जियो और एयरटेल उपलब्ध)',
    kn: '4G/5G (ಜಿಯೋ ಮತ್ತು ಏರ್‌ಟೆಲ್ ಲಭ್ಯ)',
    ta: '4G/5G (ஜியோ & ஏர்டெல் உள்ளது)',
    te: '4G/5G (జియో & ఎయిర్‌టెల్ అందుబాటులో)',
  }[lang];
}

export function getLocalizedAtmStatus(val: string, lang: Language): string {
  if (lang === 'en') return val;
  if (val.includes('None')) {
    return {
      hi: 'कोई एटीएम नहीं — नकद साथ रखें',
      kn: 'ಎಟಿಎಂ ಇಲ್ಲ — ನಗದು ಕೊಂಡೊಯ್ಯಿರಿ',
      ta: 'ஏடிஎம் இல்லை — பணம் எடுத்துச் செல்லவும்',
      te: 'ఏటీఎం లేదు — నగదు తీసుకెళ్ళండి',
    }[lang];
  }
  if (val.includes('Town Only')) {
    return {
      hi: 'केवल कस्बे में (5-10 किमी)',
      kn: 'ಪಟ್ಟಣದಲ್ಲಿ ಮಾತ್ರ (5-10 ಕಿ.ಮೀ)',
      ta: 'நகரத்தில் மட்டும் (5-10 கி.மீ)',
      te: 'పట్టణంలో మాత్రమే (5-10 కి.మీ)',
    }[lang];
  }
  return {
    hi: 'क्षेत्र में पर्याप्त एटीएम उपलब्ध',
    kn: 'ಪ್ರದೇಶದಲ್ಲಿ ಸಾಕಷ್ಟು ಎಟಿಎಂ ಲಭ್ಯ',
    ta: 'பகுதியில் ஏடிஎம் வசதி உள்ளது',
    te: 'ప్రాంతంలో ఎటిఎంలు అందుబాటులో ఉన్నాయి',
  }[lang];
}

export function localizePlan(plan: GeneratedYatraPlan, lang: Language): GeneratedYatraPlan {
  if (lang === 'en') {
    return {
      ...plan,
      days: plan.days.map((day) => ({
        ...day,
        slots: day.slots.map((s) => ({
          ...s,
          destination: { ...s.destination, hindiName: '' },
        })),
      })),
    };
  }

  const locale = LANGUAGE_OPTIONS.find((o) => o.code === lang)?.locale || 'en-IN';
  const startBase = new Date(plan.startDate || Date.now());
  const t = TRANSLATIONS[lang];

  const localizedDays = plan.days.map((day) => {
    const dObj = new Date(startBase);
    dObj.setDate(startBase.getDate() + (day.dayNumber - 1));
    const dateLocalized = dObj.toLocaleDateString(locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const localizedSlots = day.slots.map((slot, idx) => {
      const lDest = getLocalizedDestination(slot.destination, lang);
      let activityText = slot.scheduledActivity;

      if (slot.isWeatherSwapped && lDest.badWeatherAlternative) {
        activityText = {
          hi: `[खराब मौसम बदलाव] ${lDest.badWeatherAlternative.name} पर जाएँ। ${lDest.badWeatherAlternative.description}`,
          kn: `[ಹವಾಮಾನ ಬದಲಾವಣೆ] ${lDest.badWeatherAlternative.name} ಗೆ ಭೇಟಿ ನೀಡಿ. ${lDest.badWeatherAlternative.description}`,
          ta: `[வானிலை மாற்றம்] ${lDest.badWeatherAlternative.name} இடத்திற்குச் செல்லுங்கள். ${lDest.badWeatherAlternative.description}`,
          te: `[వాతావరణ మార్పు] ${lDest.badWeatherAlternative.name} కు వెళ్ళండి. ${lDest.badWeatherAlternative.description}`,
        }[lang];
      } else if (idx === 0) {
        activityText = {
          hi: `शांत सुबह के समय ${lDest.name} का भ्रमण करें। ${lDest.bestTimeReason}`,
          kn: `ಶಾಂತ ಮುಂಜಾನೆ ವೇಳೆಯಲ್ಲಿ ${lDest.name} ವೀಕ್ಷಿಸಿ. ${lDest.bestTimeReason}`,
          ta: `அமைதியான காலை நேரத்தில் ${lDest.name} இடத்தைப் பாருங்கள். ${lDest.bestTimeReason}`,
          te: `ప్రశాంతమైన ఉదయపు వేళలో ${lDest.name} ను సందర్శించండి. ${lDest.bestTimeReason}`,
        }[lang];
      } else if (idx === 1) {
        activityText = {
          hi: `दोपहर के भोजन के बाद स्थानीय बाजारों की सैर और धूप से बचने के लिए आराम।`,
          kn: `ಮಧ್ಯಾಹ್ನದ ಊಟದ ನಂತರ ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆ ಸುತ್ತಾಟ ಮತ್ತು ವಿಶ್ರಾಂತಿ.`,
          ta: `மதிய உணவிற்குப் பிறகு உள்ளூர் சந்தை உலா மற்றும் ஓய்வு.`,
          te: `మధ్యాహ్న భోజనం తర్వాత స్థానిక మార్కెట్ల సందర్శన మరియు విశ్రాంతి.`,
        }[lang];
      } else {
        activityText = {
          hi: `सुनहरी शाम के समय ${lDest.name} में सूर्यास्त और सांस्कृतिक अनुभव। ${lDest.bestTimeReason}`,
          kn: `ಸಂಜೆಯ ಸುವರ್ಣ ಸಮಯದಲ್ಲಿ ${lDest.name} ನಲ್ಲಿ ಸೂರ್ಯಾಸ್ತ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಅನುಭವ. ${lDest.bestTimeReason}`,
          ta: `மாலைப் பொழுதில் ${lDest.name} பகுதியில் சூரிய அஸ்தமனம் & கலாச்சார அனுபவம். ${lDest.bestTimeReason}`,
          te: `సాయంత్రపు వేళలో ${lDest.name} లో సూర్యాస్తమయం & సాంస్కృతిక అనుభవం. ${lDest.bestTimeReason}`,
        }[lang];
      }

      return {
        ...slot,
        destination: lDest,
        scheduledActivity: activityText,
      };
    });

    const morningDest = localizedSlots[0]?.destination;
    const eveningDest = localizedSlots[2]?.destination || morningDest;
    const stateDisplay = morningDest?.stateName || day.stateName;

    const localizedLunch = {
      ...day.lunchBreak,
      restaurant: {
        ...day.lunchBreak.restaurant,
        name: {
          hi: `${morningDest?.cityOrDistrict || stateDisplay} पारंपरिक भोजनालय`,
          kn: `${morningDest?.cityOrDistrict || stateDisplay} ಸಾಂಪ್ರದಾಯಿಕ ಭೋಜನಾಲಯ`,
          ta: `${morningDest?.cityOrDistrict || stateDisplay} பாரம்பரிய உணவகம்`,
          te: `${morningDest?.cityOrDistrict || stateDisplay} సంప్రదాయ భోజనశాల`,
        }[lang],
        specialty: {
          hi: `${stateDisplay} की ताजा क्षेत्रीय थाली और स्थानीय व्यंजन`,
          kn: `${stateDisplay} ಪ್ರಾದೇಶಿಕ ಊಟ ಮತ್ತು ಸ್ಥಳೀಯ ವಿಶೇಷ ತಿನಿಸುಗಳು`,
          ta: `${stateDisplay} பாரம்பரிய உணவு மற்றும் உள்ளூர் சிறப்பு வகைகள்`,
          te: `${stateDisplay} ప్రాంతీయ భోజనం మరియు స్థానిక వంటకాలు`,
        }[lang],
        foodType: day.lunchBreak.restaurant.foodType,
      },
      location: `${morningDest?.cityOrDistrict || stateDisplay}`,
      timing: {
        hi: '12:30 - 02:00 दोपहर',
        kn: '12:30 - 02:00 ಮಧ್ಯಾಹ್ನ',
        ta: '12:30 - 02:00 மதியம்',
        te: '12:30 - 02:00 మధ్యాహ్నం',
      }[lang],
    };

    const localizedDinner = {
      ...day.dinnerBreak,
      restaurant: {
        ...day.dinnerBreak.restaurant,
        name: {
          hi: `${eveningDest?.cityOrDistrict || stateDisplay} संध्या भोजनालय`,
          kn: `${eveningDest?.cityOrDistrict || stateDisplay} ಸಂಜೆ ಭೋಜನಾಲಯ`,
          ta: `${eveningDest?.cityOrDistrict || stateDisplay} மாலை உணவகம்`,
          te: `${eveningDest?.cityOrDistrict || stateDisplay} సాయంత్రపు భోజనశాల`,
        }[lang],
        specialty: {
          hi: `ताजा तैयार क्षेत्रीय रात्रि भोजन व मिष्ठान`,
          kn: `ತಾಜಾ ತಯಾರಿಸಿದ ಪ್ರಾದೇಶಿಕ ರಾತ್ರಿ ಊಟ ಮತ್ತು ಸಿಹಿ`,
          ta: `புதிதாகத் தயாரிக்கப்பட்ட பிராந்திய இரவு உணவு & இனிப்பு`,
          te: `తాజాగా తయారు చేసిన ప్రాంతీయ రాత్రి భోజనం & మిఠాయి`,
        }[lang],
        foodType: day.dinnerBreak.restaurant.foodType,
      },
      location: `${eveningDest?.cityOrDistrict || stateDisplay}`,
      timing: {
        hi: '08:00 - 09:30 रात्रि',
        kn: '08:00 - 09:30 ರಾತ್ರಿ',
        ta: '08:00 - 09:30 இரவு',
        te: '08:00 - 09:30 రాత్రి',
      }[lang],
    };

    const roadConditionLocalized = {
      hi: 'पक्का 2-4 लेन राजमार्ग; बीच में पहाड़ी मोड़ व स्पष्ट संकेत चिह्न।',
      kn: 'ಸುಸಜ್ಜಿತ 2-4 ಪಥದ ಹೆದ್ದಾರಿ; ಅಲ್ಲಲ್ಲಿ ಬೆಟ್ಟದ ತಿರುವುಗಳು ಮತ್ತು ಸ್ಪಷ್ಟ ಮಾರ್ಗಸೂಚಿ ಫಲಕಗಳು.',
      ta: 'நல்ல 2-4 வழி நெடுஞ்சாலை; மலை வளைவுகள் மற்றும் தெளிவான வழிகாட்டிப் பலகைகள்.',
      te: 'మంచి 2-4 లేన్ల రహదారి; అక్కడక్కడా కొండ మలుపులు మరియు స్పష్టమైన సూచికలు.',
    }[lang];

    const altPlace = morningDest?.badWeatherAlternative;
    const planBLocalized = altPlace
      ? {
          hi: `खराब मौसम या भारी बारिश होने पर ${altPlace.name} जाएं। ${altPlace.description}`,
          kn: `ಹವಾಮಾನ ಹದಗೆಟ್ಟರೆ ಅಥವಾ ಭಾರಿ ಮಳೆಯಾದರೆ ${altPlace.name} ಗೆ ಭೇಟಿ ನೀಡಿ. ${altPlace.description}`,
          ta: `வானிலை மாற்றம் அல்லது கனமழை ஏற்பட்டால் ${altPlace.name} இடத்திற்குச் செல்லுங்கள். ${altPlace.description}`,
          te: `వాతావరణం అనుకూలించకపోతే ${altPlace.name} ను సందర్శించండి. ${altPlace.description}`,
        }[lang]
      : {
          hi: `खराब मौसम में स्थानीय इनडोर संग्रहालय और शिल्प केंद्र का भ्रमण करें।`,
          kn: `ಹವಾಮಾನ ಹದಗೆಟ್ಟರೆ ಸ್ಥಳೀಯ ಒಳಾಂಗಣ ವಸ್ತುಸಂಗ್ರಹಾಲಯ ಮತ್ತು ಕರಕುಶಲ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.`,
          ta: `வானிலை மாற்றத்தில் உள்ளூர் உள் அருங்காட்சியகம் & கைவினை மையத்தைப் பாருங்கள்.`,
          te: `ప్రతికూల వాతావరణంలో స్థానిక ఇండోర్ మ్యూజియం మరియు హస్తకళా కేంద్రాన్ని సందర్శించండి.`,
        }[lang];

    const planCLocalized = {
      hi: `आपात स्थिति या मार्ग अवरोध के लिए 112 / राजमार्ग हेल्पलाइन 1033 पर कॉल करें। वैकल्पिक राज्य मार्ग व स्थानीय सहायता ${morningDest?.cityOrDistrict || stateDisplay} में उपलब्ध है (${morningDest?.nearbyMedical.emergencyPhone || '108'})।`,
      kn: `ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಅಥವಾ ರಸ್ತೆ ತಡೆಗೆ 112 / ಹೆದ್ದಾರಿ ಸಹಾಯವಾಣಿ 1033 ಗೆ ಕರೆ ಮಾಡಿ. ಪರ್ಯಾಯ ರಸ್ತೆ ಮತ್ತು ಸ್ಥಳೀಯ ನೆರವು ${morningDest?.cityOrDistrict || stateDisplay} ನಲ್ಲಿ ಲಭ್ಯ (${morningDest?.nearbyMedical.emergencyPhone || '108'}).`,
      ta: `அவசர நிலை அல்லது சாலைத் தடைக்கு 112 / நெடுஞ்சாலை 1033 எண்ணை அழைக்கவும். மாற்று வழி & உள்ளூர் உதவி ${morningDest?.cityOrDistrict || stateDisplay} பகுதியில் கிடைக்கும் (${morningDest?.nearbyMedical.emergencyPhone || '108'}).`,
      te: `అత్యవసర పరిస్థితి లేదా రోడ్డు మూసివేతలో 112 / హైవే 1033 కు కాల్ చేయండి. ప్రత్యామ్నాయ మార్గం మరియు స్థానిక సహాయం ${morningDest?.cityOrDistrict || stateDisplay} లో అందుబాటులో ఉంది (${morningDest?.nearbyMedical.emergencyPhone || '108'}).`,
    }[lang];

    return {
      ...day,
      date: dateLocalized,
      stateName: stateDisplay,
      dayTitle: `${t.dayWord} ${day.dayNumber}: ${morningDest?.name || stateDisplay}`,
      slots: localizedSlots,
      lunchBreak: localizedLunch,
      dinnerBreak: localizedDinner,
      weather: {
        ...day.weather,
        condition:
          day.weather.status === 'Live'
            ? translateWmoCode(day.weather.rainProb > 45 ? 61 : day.weather.rainProb > 15 ? 2 : 0, lang)
            : morningDest?.weather.condition || day.weather.condition,
        source: morningDest?.weather.source || day.weather.source,
      },
      travelRoute: {
        from: morningDest?.name || day.travelRoute.from,
        to: eveningDest?.name || day.travelRoute.to,
        distanceKm: day.travelRoute.distanceKm,
        estimatedDrivingHours: day.travelRoute.estimatedDrivingHours,
        roadCondition: roadConditionLocalized,
      },
      planB_WeatherDisruption: planBLocalized,
      planC_BreakdownOrClosure: planCLocalized,
      medicalEmergency: morningDest?.nearbyMedical || day.medicalEmergency,
      networkConnectivity: {
        ...day.networkConnectivity,
        mobileNetwork: getLocalizedMobileNetwork(day.networkConnectivity.mobileNetwork, lang) as YatraDestination['connectivity']['mobileNetwork'],
        atmAvailability: getLocalizedAtmStatus(day.networkConnectivity.atmAvailability, lang) as YatraDestination['connectivity']['atmAvailability'],
      },
    };
  });

  const uniqueStates = Array.from(new Set(localizedDays.map((d) => d.stateName))).join(' & ');
  const localizedTitle = {
    hi: `${uniqueStates} — ${plan.totalDays} ${t.daysWord} की यात्रा`,
    kn: `${uniqueStates} — ${plan.totalDays} ${t.daysWord} ಪ್ರವಾಸ`,
    ta: `${uniqueStates} — ${plan.totalDays} ${t.daysWord} பயணம்`,
    te: `${uniqueStates} — ${plan.totalDays} ${t.daysWord} యాత్ర`,
  }[lang];

  const localizedRouteStops = localizedDays
    .map((d) => d.slots[0]?.destination.cityOrDistrict)
    .filter((v, i, a) => Boolean(v) && a.indexOf(v) === i)
    .join(' ➔ ');
  const localizedStart = localizeCityName(plan.preferences.startCity, lang);
  const localizedReturn = {
    hi: 'वापसी',
    kn: 'ವಾಪಸಾತಿ',
    ta: 'திரும்புதல்',
    te: 'తిరుగు ప్రయాణం',
  }[lang];

  const localizedBudgetItems: BudgetLineItem[] = plan.budget.items.map((item) => {
    const catLabel = getBudgetCategoryLabel(item.category, lang);
    let title = item.title;
    let details = item.details;

    if (item.category === 'Accommodation') {
      title = {
        hi: `${catLabel} — ${uniqueStates}`,
        kn: `${catLabel} — ${uniqueStates}`,
        ta: `${catLabel} — ${uniqueStates}`,
        te: `${catLabel} — ${uniqueStates}`,
      }[lang];
      details = {
        hi: 'रात्रि ठहराव, मूल सुविधाएं एवं स्थानीय अतिथि सत्कार शामिल',
        kn: 'ರಾತ್ರಿ ವಸತಿ, ಮೂಲಭೂತ ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಉಪಾಹಾರ ಸೇರಿ',
        ta: 'இரவு தங்குமிடம், அடிப்படை வசதிகள் மற்றும் விருந்தோம்பல்',
        te: 'రాత్రి బస, ప్రాథమిక సౌకర్యాలు మరియు స్థానిక ఆతిథ్యం',
      }[lang];
    } else if (item.category === 'Transport') {
      title = `${catLabel} (${t.routePrefix})`;
      details = {
        hi: 'अनुमानित दूरी, ईंधन / टिकट एवं टोल शुल्क सहित',
        kn: 'ಅಂದಾಜು ದೂರ, ಇಂಧನ / ಟಿಕೆಟ್ ಮತ್ತು ಟೋಲ್ ಶುಲ್ಕ ಸೇರಿ',
        ta: 'மதிப்பீட்டு தூரம், எரிபொருள் / டிக்கெட் & சுங்கக் கட்டணம்',
        te: 'అంచనా దూరం, ఇంధనం / టికెట్లు మరియు టోల్ ఛార్జీలతో',
      }[lang];
    } else if (item.category === 'Meals & Dining') {
      title = `${catLabel} (${plan.totalDays} ${t.daysWord})`;
      details = {
        hi: 'सुबह का नाश्ता, दोपहर का भोजन, स्नैक्स और रात्रि भोजन',
        kn: 'ಬೆಳಗಿನ ತಿಂಡಿ, ಮಧ್ಯಾಹ್ನದ ಊಟ, ಲಘು ಆಹಾರ ಮತ್ತು ರಾತ್ರಿ ಊಟ',
        ta: 'காலை உணவு, மதிய உணவு, சிற்றுண்டி மற்றும் இரவு உணவு',
        te: 'అల్పాహారం, మధ్యాహ్న భోజనం, స్నాక్స్ మరియు రాత్రి భోజనం',
      }[lang];
    } else if (item.category === 'Sightseeing & Permits') {
      title = `${catLabel}`;
      details = {
        hi: 'स्मारक प्रवेश टिकट, स्थानीय गाइड एवं वन प्रवेश शुल्क',
        kn: 'ಸ್ಮಾರಕ ಪ್ರವೇಶ ಟಿಕೆಟ್, ಸ್ಥಳೀಯ ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಅರಣ್ಯ ಶುಲ್ಕ',
        ta: 'நினைவுச்சின்ன நுழைவு டிக்கெட், வழிகாட்டி & வனக் கட்டணம்',
        te: 'స్మారక ప్రవేశ టికెట్లు, గైడ్ మరియు అటవీ రుసుములు',
      }[lang];
    } else {
      title = `${catLabel} (12%)`;
      details = {
        hi: 'आकस्मिक चिकित्सा, मार्ग परिवर्तन या आपात खर्च हेतु सुरक्षित राशि',
        kn: 'ಅನಿರೀಕ್ಷಿತ ವೈದ್ಯಕPacking / ಪ್ರಯಾಣ ಬದಲಾವಣೆಗೆ ಸುರಕ್ಷತಾ ಮೀಸಲು',
        ta: 'திடீர் மருத்துவம், வழி மாற்றம் அல்லது அவசரச் செலவுகளுக்கான இருப்பு',
        te: 'అత్యవసర వైద్యం, మార్గ మార్పులు లేదా ఊహించని ఖర్చుల కోసం నిధి',
      }[lang];
      if (lang === 'kn') {
        details = 'ಅನಿರೀಕ್ಷಿತ ವೈದ್ಯಕೀಯ ಅಥವಾ ಪ್ರಯಾಣ ಬದಲಾವಣೆಗೆ ಸುರಕ್ಷತಾ ಮೀಸಲು';
      }
    }

    return {
      ...item,
      title,
      details,
      verifiedDate: t.ratesVerified,
    };
  });

  const localizedSavings = plan.budget.isOverBudget
    ? {
        hi: [
          '1. उड़ान के बजाय एक्सप्रेस ट्रेन चुनने से बड़ी बचत संभव है।',
          '2. बड़े होटलों के बजाय सत्यापित होमस्टे या राज्य पर्यटन आवास चुनें।',
          '3. स्थानीय दूरी के लिए साझा इलेक्ट्रिक रिक्शा या सरकारी बस उपयोग करें।',
        ],
        kn: [
          '1. ವಿಮಾನದ ಬದಲು ಎಕ್ಸ್‌ಪ್ರೆಸ್ ರೈಲು ಆಯ್ಕೆಮಾಡಿದರೆ ಗಮನಾರ್ಹ ಉಳಿತಾಯವಾಗುತ್ತದೆ.',
          '2. ದುಬಾರಿ ಹೋಟೆಲ್‌ಗಳ ಬದಲು ಹೋಂಸ್ಟೇ ಅಥವಾ ರಾಜ್ಯ ಪ್ರವಾಸೋದ್ಯಮ ವಸತಿ ಆರಿಸಿ.',
          '3. ಸ್ಥಳೀಯ ಸಂಚಾರಕ್ಕೆ ಹಂಚಿಕೆ ವಾಹನ ಅಥವಾ ಸರ್ಕಾರಿ ಬಸ್ ಬಳಸಿ.',
        ],
        ta: [
          '1. விமானத்திற்குப் பதிலாக எக்ஸ்பிரஸ் ரயில் தேர்ந்தெடுத்தால் செலவு குறையும்.',
          '2. பெரிய ஹோட்டல்களுக்குப் பதிலாக ஹோம்ஸ்டே அல்லது அரசு தங்கும் விடுதியைத் தேர்ந்தெடுக்கவும்.',
          '3. உள்ளூர் பயணத்திற்குப் பகிர்வு ஆட்டோ அல்லது அரசு பேருந்தைப் பயன்படுத்தவும்.',
        ],
        te: [
          '1. విమానానికి బదులుగా ఎక్స్‌ప్రెస్ రైలు ఎంచుకుంటే గణనీయంగా ఖర్చు తగ్గుతుంది.',
          '2. ఖరీదైన హోటళ్ల బదులు హోమ్‌స్టేలు లేదా రాష్ట్ర పర్యాటక వసతిని ఎంచుకోండి.',
          '3. స్థానిక ప్రయాణాలకు షేర్డ్ ఆటోలు లేదా ప్రభుత్వ బస్సులను ఉపయోగించండి.',
        ],
      }[lang]
    : [];

  const localizedPacking = {
    hi: [
      'सरकारी फोटो पहचान पत्र (आधार / पासपोर्ट / ड्राइविंग लाइसेंस) और उसकी प्रतियाँ',
      'होटल बुकिंग, यात्रा बीमा और परमिट की मुद्रित प्रतियाँ',
      '20,000 mAh पावर बैंक और मल्टी-पिन चार्जिंग केबल',
      'प्राथमिक चिकित्सा किट: ओआरएस, बुखार व दर्द की दवा और बैंड-एड',
      'दोबारा भरने योग्य पानी की बोतल',
      'पत्थर व पहाड़ी रास्तों के लिए मजबूत ग्रिप वाले आरामदायक जूते',
    ],
    kn: [
      'ಮೂಲ ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ (ಆಧಾರ್ / ಪಾಸ್‌ಪೋರ್ಟ್ / ಡಿಎಲ್) ಮತ್ತು ಪ್ರತಿಗಳು',
      'ಹೋಟೆಲ್ ಬುಕಿಂಗ್, ವಿಮೆ ಮತ್ತು ಪರವಾನಗಿ ರಸೀದಿಗಳ ಮುದ್ರಿತ ಪ್ರತಿ',
      '20,000 mAh ಪವರ್ ಬ್ಯಾಂಕ್ ಮತ್ತು ಚಾರ್ಜಿಂಗ್ ಅಡಾಪ್ಟರ್',
      'ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕಿಟ್: ಒಆರ್‌ಎಸ್, ಜ್ವರ-ನೋವು ಮಾತ್ರೆಗಳು ಮತ್ತು ಬ್ಯಾಂಡೇಜ್',
      'ಮರುಬಳಕೆ ಮಾಡಬಹುದಾದ ಕುಡಿಯುವ ನೀರಿನ ಬಾಟಲಿ',
      'ಕಲ್ಲು ಮತ್ತು ಮೆಟ್ಟಿಲು ಹಾದಿಗಳಿಗೆ ಉತ್ತಮ ಹಿಡಿತವಿರುವ ಶೂಗಳು',
    ],
    ta: [
      'அசல் அரசு புகைப்பட அடையாள அட்டை (ஆதார் / பாஸ்போர்ட் / ஓட்டுநர் உரிமம்) & நகல்கள்',
      'ஹோட்டல் முன்பதிவு, காப்பீடு மற்றும் அனுமதி ரசீதுகளின் அச்சுப் பிரதிகள்',
      '20,000 mAh பவர் பேங்க் & சார்ஜிங் கேபிள்',
      'முதலுதவிப் பெட்டி: ஓஆர்எஸ், காய்ச்சல்/வலி மாத்திரைகள் & பேண்ட்-எய்ட்',
      'மீண்டும் நிரப்பக்கூடிய குடிநீர் பாட்டில்',
      'பாறை மற்றும் மலைப் பாதைகளுக்கு உறுதியான நடை காலணிகள்',
    ],
    te: [
      'అసలు ప్రభుత్వ ఫోటో గుర్తింపు కార్డు (ఆధార్ / పాస్‌పోర్ట్ / డ్రైవింగ్ లైసెన్స్) & కాపీలు',
      'హోటల్ బుకింగ్, ప్రయాణ బీమా మరియు అనుమతి పత్రాల ప్రింట్లు',
      '20,000 mAh పవర్ బ్యాంక్ మరియు ఛార్జింగ్ అడాప్టర్',
      'ప్రథమ చికిత్స కిట్: ఓఆర్ఎస్, జ్వరం/నొప్పి మాత్రలు మరియు బ్యాండేజీలు',
      'తిరిగి నింపుకోగల మంచి నీటి బాటిల్',
      'రాళ్లు మరియు కొండ దారులకు గట్టి గ్రిప్ ఉన్న నడక బూట్లు',
    ],
  }[lang];

  const localizedOffline = {
    hi: [
      'सभी गंतव्य जिलों के लिए ऑफ़लाइन मानचित्र पहले से डाउनलोड करें',
      'ग्रामीण क्षेत्रों व चेकपोस्ट के लिए ₹6,000 - ₹10,000 नकद साथ रखें',
      'आपातकालीन नंबर सहेजें: 112 (राष्ट्रीय आपातकाल), 108 (एम्बुलेंस), 1033 (राजमार्ग सहायता)',
      'फ़ोन लॉक स्क्रीन पर आपातकालीन संपर्क (ICE) सेट करें',
      'ड्राइविंग के दौरान वाहन आरसी, पीयूसी और बीमा दस्तावेज साथ रखें',
    ],
    kn: [
      'ಎಲ್ಲಾ ಪ್ರವಾಸಿ ಜಿಲ್ಲೆಗಳ ಆಫ್‌ಲೈನ್ ನಕ್ಷೆಗಳನ್ನು ಮುಂಚಿತವಾಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      'ಗ್ರಾಮೀಣ ಭಾಗ ಮತ್ತು ಚೆಕ್‌ಪೋಸ್ಟ್‌ಗಳಿಗಾಗಿ ₹6,000 - ₹10,000 ನಗದು ಇರಿಸಿ',
      'ತುರ್ತು ಸಂಖ್ಯೆಗಳನ್ನು ಉಳಿಸಿ: 112 (ತುರ್ತು), 108 (ಆಂಬ್ಯುಲೆನ್ಸ್), 1033 (ಹೆದ್ದಾರಿ ಸಹಾಯ)',
      'ಫೋನ್ ಲಾಕ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ತುರ್ತು ಸಂಪರ್ಕ (ICE) ಹೊಂದಿಸಿ',
      'ಸ್ವಂತ ವಾಹನದಲ್ಲಿದ್ದರೆ ಆರ್‌ಸಿ, ಪಿಯುಸಿ ಮತ್ತು ವಿಮೆ ಪತ್ರಗಳನ್ನು ಕೊಂಡೊಯ್ಯಿರಿ',
    ],
    ta: [
      'அனைத்து மாவட்டங்களுக்கும் ஆஃப்லைன் வரைபடங்களை முன்கூட்டியே பதிவிறக்கவும்',
      'கிராமப்புறம் & சோதனைச் சாவடிகளுக்கு ₹6,000 - ₹10,000 ரொக்கப் பணம் வைத்திருக்கவும்',
      'அவசர எண்களைச் சேமிக்கவும்: 112 (தேசிய அவசரம்), 108 (ஆம்புலன்ஸ்), 1033 (நெடுஞ்சாலை)',
      'தொலைபேசி பூட்டுத் திரையில் அவசரத் தொடர்பு (ICE) அமைக்கவும்',
      'வாகனத்தின் ஆர்.சி, மாசு சான்று மற்றும் காப்பீட்டு ஆவணங்களை எடுத்துச் செல்லவும்',
    ],
    te: [
      'అన్ని జిల్లాలకు ఆఫ్‌లైన్ మ్యాప్‌లను ముందుగానే డౌన్‌లోడ్ చేసుకోండి',
      'గ్రామీణ ప్రాంతాలు & చెక్‌పోస్టుల కోసం ₹6,000 - ₹10,000 నగదు దగ్గర ఉంచుకోండి',
      'అత్యవసర నంబర్లు సేవ్ చేయండి: 112 (అత్యవసరం), 108 (అంబులెన్స్), 1033 (హైవే సహాయం)',
      'ఫోన్ లాక్ స్క్రీన్‌పై అత్యవసర కాంటాక్ట్ (ICE) సెట్ చేయండి',
      'వాహన ఆర్‌సీ, పీయూసీ మరియు బీమా పత్రాలను తప్పక తీసుకెళ్ళండి',
    ],
  }[lang];

  const localizedPermits = plan.permitsRequired.map((p, idx) => {
    const matchingRegion = ALL_INDIA_REGIONS.find((r) =>
      plan.preferences.destinationStateIds.includes(r.id)
    );
    const lReg = matchingRegion ? getLocalizedRegion(matchingRegion, lang) : null;
    return {
      name: lReg?.permitsRequired?.[idx] || lReg?.permitsRequired?.[0] || p.name,
      authority: {
        hi: `${uniqueStates} राज्य प्रशासन / वन विभाग`,
        kn: `${uniqueStates} ರಾಜ್ಯ ಆಡಳಿತ / ಅರಣ್ಯ ಇಲಾಖೆ`,
        ta: `${uniqueStates} மாநில நிர்வாகம் / வனத்துறை`,
        te: `${uniqueStates} రాష్ట్ర పరిపాలన / అటవీ శాఖ`,
      }[lang],
      howToApply: {
        hi: 'यात्रा से 3-5 दिन पहले राज्य ई-परमिट पोर्टल पर आधार/पासपोर्ट के साथ आवेदन करें।',
        kn: 'ಪ್ರವಾಸಕ್ಕೆ 3-5 ದಿನ ಮುಂಚಿತವಾಗಿ ರಾಜ್ಯ ಇ-ಪರವಾನಗಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆಧಾರ್/ಪಾಸ್‌ಪೋರ್ಟ್‌ನೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        ta: 'பயணத்திற்கு 3-5 நாட்களுக்கு முன் மாநில மின்-அனுமதி தளத்தில் ஆதார்/பாஸ்போர்ட் மூலம் விண்ணப்பிக்கவும்.',
        te: 'యాత్రకు 3-5 రోజుల ముందు రాష్ట్ర ఈ-పర్మిట్ పోర్టల్‌లో ఆధార్/పాస్‌పోర్ట్‌తో దరఖాస్తు చేయండి.',
      }[lang],
      feeINR: p.feeINR,
    };
  });

  return {
    ...plan,
    title: localizedTitle,
    routeSummary: `${localizedStart} ➔ ${localizedRouteStops} ➔ ${localizedReturn}`,
    endDate: localizedDays[localizedDays.length - 1]?.date || plan.endDate,
    days: localizedDays,
    budget: {
      ...plan.budget,
      items: localizedBudgetItems,
      savingsRecommendations: localizedSavings,
    },
    permitsRequired: localizedPermits,
    packingList: localizedPacking,
    offlineChecklist: localizedOffline,
  };
}
