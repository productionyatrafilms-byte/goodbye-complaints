/*
 * data.js - every piece of visible text on the site, in three languages, plus the video each slide plays.
 *   en = English   hi = Hindi   gu = Gujarati
 * The text of the topics, points and dialogues is copied as-is from "Say Goodbye to Complaints.docx" (no corrections).
 *
 * Structure
 *   every text is { en, hi, gu }. A "\n" inside a string starts a new line (use it only where you want a break).
 *   site.title        : the banner on every page
 *   index             : the start screen - the four big words, the Enter button and the five bus windows
 *                       (label = text on the bus, transition = text shown in the cloud after you pick one)
 *   what / about / why / effects / instead : one entry per topic page, in the order of the sidebar (1 to 5)
 *       page          : the html file the topic lives in
 *       topic         : the topic's name (sidebar)
 *       cloudLabel    : the text inside the cloud on the left
 *       slides        : { video: path under assets/videos, text: the point shown on the left }
 *   dialogues         : the speech-bubble lines from the doc ("Only PPT" section), in doc order
 *   pranam            : the last page
 * To add a slide, put the video in its folder and add an entry to that topic's slides.
 */
var SITE_DATA = {
  languages: {
    en: "English",
    hi: "Hindi",
    gu: "Gujarati",
  },
  site: {
    title: {
      en: "Say Goodbye to Complaints",
      hi: "शिकायतों से छुटकारा",
      gu: "ફરિયાદોથી છુટકારો",
    },
  },
  index: {
    goodbye: {
      en: "Goodbye",
      hi: "अलविदा",
      gu: "અલવિદા",
    },
    say: {
      en: "Say",
      hi: "कहो",
      gu: "કહો",
    },
    to: {
      en: "To",
      hi: "को",
      gu: "ને",
    },
    complaints: {
      en: "Complaints",
      hi: "शिकायतें",
      gu: "ફરિયાદો",
    },
    enter: {
      en: "Enter",
      hi: "प्रवेश करें",
      gu: "પ્રવેશ કરો",
    },
    windows: [
      {
        href: "./what.html",
        label: {
          en: "What is complain?",
          hi: "शिकायत क्या है?",
          gu: "ફરિયાદ શું છે?",
        },
        transition: {
          en: "What is complain?",
          hi: "शिकायत\nक्या है?",
          gu: "ફરિયાદ\nશું છે?",
        },
      },
      {
        href: "./about.html?slide=1",
        label: {
          en: "What do we complain about ?",
          hi: "हम कैसी शिकायतें करते हैं ?",
          gu: "આપણે કેવા પ્રકારની ફરિયાદો કરીએ છીએ ?",
        },
        transition: {
          en: "What do we complain about ?",
          hi: "हम कैसी शिकायतें करते हैं ?",
          gu: "આપણે કેવા પ્રકારની ફરિયાદો કરીએ છીએ ?",
        },
      },
      {
        href: "./why.html",
        label: {
          en: "Why do we complain?",
          hi: "हम शिकायत क्यों करते हैं ?",
          gu: "આપણે ફરિયાદ કેમ કરીએ છીએ?",
        },
        transition: {
          en: "Why do we complain?",
          hi: "हम शिकायत क्यों करते हैं ?",
          gu: "આપણે ફરિયાદ કેમ કરીએ છીએ?",
        },
      },
      {
        href: "./effects.html",
        label: {
          en: "Effects of Complaining",
          hi: "शिकायत के नुकसान",
          gu: "ફરિયાદના નુકશાન",
        },
        transition: {
          en: "Effects of Complaining",
          hi: "शिकायत के नुकसान",
          gu: "ફરિયાદના નુકશાન",
        },
      },
      {
        href: "./instead.html",
        label: {
          en: "What should we do instead of complaining?",
          hi: "शिकायत करने के बजाय हमें क्या करना चाहिए ?",
          gu: "ફરિયાદ કરવાને બદલે આપણે શું કરવું જોઈએ?",
        },
        transition: {
          en: "What should we do instead of complaining?",
          hi: "शिकायत करने के बजाय हमें क्या करना चाहिए ?",
          gu: "ફરિયાદ કરવાને બદલે આપણે શું કરવું જોઈએ?",
        },
      },
    ],
  },
  what: {
    page: "what.html",
    topic: {
      en: "What is complain?",
      hi: "शिकायत क्या है?",
      gu: "ફરિયાદ શું છે?",
    },
    cloudLabel: {
      en: "What is complain?",
      hi: "शिकायत\nक्या है?",
      gu: "ફરિયાદ\nશું છે?",
    },
    slides: [
      {
        video: "p1/p1.mp4",
        text: {
          en: "To complain means to express dissatisfaction or dislike towards something or someone.",
          hi: "शिकायत करना मतलब किसी चीज़ या व्यक्ति के प्रति असंतोष या नापसंदगी व्यक्त करना।",
          gu: "ફરિયાદ કરવાનો અર્થ છે કોઈ વસ્તુ કે કોઈ વ્યક્તિ પ્રત્યે અસંતોષ કે અણગમો વ્યક્ત કરવો.",
        },
      },
    ],
  },
  about: {
    page: "about.html",
    topic: {
      en: "What do we complain about ?",
      hi: "हम कैसी शिकायतें करते हैं ?",
      gu: "આપણે કેવા પ્રકારની ફરિયાદો કરીએ છીએ ?",
    },
    cloudLabel: {
      en: "What do we complain about ?",
      hi: "हम कैसी शिकायतें करते हैं ?",
      gu: "આપણે કેવા પ્રકારની ફરિયાદો કરીએ છીએ ?",
    },
    slides: [
      {
        video: "p2/1.mp4",
        text: {
          en: "He took my pencil",
          hi: "उसने मेरी पेंसिल ले ली",
          gu: "તેણે મારી પેન્સિલ લઈ લીધી",
        },
      },
      {
        video: "p2/2.mp4",
        text: {
          en: "He hit me",
          hi: "उसने मुझे मारा",
          gu: "તેણે મને માર્યું",
        },
      },
      {
        video: "p2/3.mp4",
        text: {
          en: "Mummy didn't cook my favourite food",
          hi: "माँ ने मेरा मनपसंद भोजन नहीं बनाया",
          gu: "મમ્મીએ મારું મનપસંદ ભોજન ન બનાવ્યું",
        },
      },
      {
        video: "p2/4.mp4",
        text: {
          en: "Papa didn't take me out",
          hi: "पापा मुझे घुमाने नहीं ले गए",
          gu: "પપ્પા મને ફરવા ન લઈ ગયા",
        },
      },
      {
        video: "p2/5.mp4",
        text: {
          en: "My friends don't play with me",
          hi: "मेरे दोस्त मेरे साथ नहीं खेलते।",
          gu: "મારા મિત્રો મારી સાથે નથી રમતા",
        },
      },
      {
        video: "p2/6.mp4",
        text: {
          en: "He got more, I didn't get any",
          hi: "उसे ज्यादा मिला, मुझे कुछ नहीं मिला",
          gu: "એને વધારે મળ્યું, મને કાંઈ ન મળ્યું",
        },
      },
      {
        video: "p2/7.mp4",
        text: {
          en: "My friend has a video game and I don't",
          hi: "मेरे दोस्त के पास वीडियो गेम है, मेरे पास नहीं",
          gu: "મારા મિત્ર પાસે વિડિયો ગેમ છે, મારી પાસે નથી",
        },
      },
      {
        video: "p2/8.mp4",
        text: {
          en: "I don't like this food",
          hi: "मुझे यह खाना पसंद नहीं है।",
          gu: "મને આ ખાવાનું નથી ગમતું",
        },
      },
      {
        video: "p2/9.mp4",
        text: {
          en: "My sibling has new clothes, and I don't",
          hi: "मेरे भाई / बहन के पास नए कपड़े हैं, मेरे पास नहीं हैं",
          gu: "મારા ભાઈ/બેન પાસે નવા કપડાં છે, મારી પાસે નથી",
        },
      },
      {
        video: "p2/10.mp4",
        text: {
          en: "Papa didn't buy me the new game.",
          hi: "पापा ने मुझे नई गेम नहीं दिलाई ।",
          gu: "પપ્પાએ એ મને નવી ગમે નહીં અપાવી.",
        },
      },
    ],
  },
  why: {
    page: "why.html",
    topic: {
      en: "Why do we complain?",
      hi: "हम शिकायत क्यों करते हैं ?",
      gu: "આપણે ફરિયાદ કેમ કરીએ છીએ?",
    },
    cloudLabel: {
      en: "Why do we complain?",
      hi: "हम शिकायत क्यों करते हैं ?",
      gu: "આપણે ફરિયાદ કેમ કરીએ છીએ?",
    },
    slides: [
      {
        video: "p3/1.mp4",
        text: {
          en: "When we compare ourselves with others",
          hi: "जब हम अपनी तुलना दूसरों से करते हैं",
          gu: "જ્યારે આપણે આપણી જાતને બીજાઓ સાથે સરખાવીએ છીએ",
        },
      },
      {
        video: "p3/2.mp4",
        text: {
          en: "When we are greedy for more stuff",
          hi: "जब हमें ज्यादा पाने का लालच होता है",
          gu: "જ્યારે આપણને વધુ મેળવવાની લાલચ હોય છે",
        },
      },
      {
        video: "p3/3.mp4",
        text: {
          en: "When we are dissatisfied with what we have",
          hi: "जब हमारे पास जो है उससे हम असंतुष्ट हैं",
          gu: "જ્યારે આપણી પાસે જે છે તેનાથી આપણે અસંતુષ્ટ હોઈએ છીએ",
        },
      },
      {
        video: "p3/4.mp4",
        text: {
          en: "When we lack tolerance",
          hi: "जब हमारे में सहनशीलता की कमी होती है",
          gu: "જ્યારે આપણામાં સહનશીલતાનો અભાવ હોય છે",
        },
      },
      {
        video: "p3/5.mp4",
        text: {
          en: "When we expect a lot from others",
          hi: "जब हम दूसरों से ज्यादा उम्मीदें रखते हैं",
          gu: "જ્યારે આપણે બીજા પાસેથી વધારે અપેક્ષાઓ રાખીએ છીએ",
        },
      },
      {
        video: "p3/6.mp4",
        text: {
          en: "When we always search for what is lacking",
          hi: "जब हम हमेशा जो कमी है, उसे ढूँढ़ते हैं",
          gu: "જ્યારે આપણે હંમેશા જેની કમી છે, તે શોધીએ છીએ",
        },
      },
    ],
  },
  effects: {
    page: "effects.html",
    topic: {
      en: "Effects of Complaining",
      hi: "शिकायत के नुकसान",
      gu: "ફરિયાદના નુકશાન",
    },
    cloudLabel: {
      en: "Effects of Complaining",
      hi: "शिकायत के नुकसान",
      gu: "ફરિયાદના નુકશાન",
    },
    slides: [
      {
        video: "p4/1.mp4",
        text: {
          en: "We feel sad if we don't get what we want",
          hi: "हमें जो चाहिए जब वह नहीं मिलता तो हम दुःखी हो जाते हैं",
          gu: "આપણને જે જોઈએ છે તે નથી મળતું ત્યારે આપણે દુઃખી થઈ જઈએ છીએ",
        },
      },
      {
        video: "p4/2.mp4",
        text: {
          en: "We do not appreciate what we already have",
          hi: "जो हमारे पास पहले से है, हम उसकी कदर नहीं करते",
          gu: "આપણી પાસે પહેલેથી જે છે, આપણે એની કદર કરતા નથી",
        },
      },
      {
        video: "p4/3.mp4",
        text: {
          en: "Our friends do not mingle with us",
          hi: "हमारे दोस्त हमसे घुलते-मिलते नहीं हैं",
          gu: "આપણા  મિત્રો આપણી સાથે ભળતા નથી",
        },
      },
      {
        video: "p4/4.mp4",
        text: {
          en: "Complaining makes us irritated and everyone dislikes us",
          hi: "शिकायत करने से हम चिड़चिड़े हो जाते हैं और लोग हमें नापसंद करते हैं",
          gu: "ફરિયાદ કરવાથી આપણે ચીડિયાં બની જઈએ છીએ અને લોકો આપણને નાપસંદ કરે છે.",
        },
      },
    ],
  },
  instead: {
    page: "instead.html",
    topic: {
      en: "What should we do instead of complaining?",
      hi: "शिकायत करने के बजाय हमें क्या करना चाहिए ?",
      gu: "ફરિયાદ કરવાને બદલે આપણે શું કરવું જોઈએ?",
    },
    cloudLabel: {
      en: "What should we do instead of complaining?",
      hi: "शिकायत करने के बजाय हमें क्या करना चाहिए ?",
      gu: "ફરિયાદ કરવાને બદલે આપણે શું કરવું જોઈએ?",
    },
    slides: [
      {
        video: "p5/1.mp4",
        text: {
          en: "We must adjust in all situations",
          hi: "हमें सभी परिस्थितियों में स्वयं को ढाल लेना चाहिए।",
          gu: "આપણે આપણી જાતને સંજોગોને અનુરૂપ બનાવવી જોઈએ",
        },
      },
      {
        video: "p5/2.mp4",
        text: {
          en: "We must compromise if things are not perfect.",
          hi: "यदि चीज़ें हमारे हिसाब से नहीं हैं, तब भी हमें समझौता कर लेना चाहिए",
          gu: "જો વસ્તુઓ આપણા મુજબની ન હોય, તો પણ આપણે સમાધાન કરી લેવું જોઈએ",
        },
      },
      {
        video: "p5/3.mp4",
        text: {
          en: "We must appreciate what we have",
          hi: "हमारे पास जो है उसकी कदर करनी चाहिए",
          gu: "આપણી પાસે જે છે તેની આપણે કદર કરવી જોઈએ",
        },
      },
      {
        video: "p5/4.mp4",
        text: {
          en: "We should find satisfaction by considering those who lack what we possess.",
          hi: "जिन लोगों के पास हमारे जितना भी नहीं है, उनका विचार करके हमें संतोषी बनना चाहिए",
          gu: "જેમની પાસે આપણા જેટલું પણ નથી, તેનો વિચાર કરીને આપણે સંતોષી બનવું જોઈએ.",
        },
      },
      {
        video: "p5/5.mp4",
        text: {
          en: "We must look at the positive side of our friends instead of complaining about them",
          hi: "हमें अपने दोस्तों के बारे में शिकायत करने के बजाय उनके सकारात्मक पक्ष को देखना चाहिए",
          gu: "આપણે આપણા મિત્રો વિશે ફરિયાદ કરવાને બદલે તેમની સકારાત્મક બાજુ જોવી જોઈએ",
        },
      },
    ],
  },
  dialogues: [
    {
      en: "He took my pencil",
      hi: "उसने मेरी पेंसिल ले ली",
      gu: "તેણે મારી પેન્સિલ લઈ લીધી",
    },
    {
      en: "Don't complain about small things",
      hi: "छोटी - छोटी बातों पर शिकायत न करें",
      gu: "નાની નાની વાતોમાં ફરિયાદ ન કરવી",
    },
    {
      en: "Papa doesn't take me out",
      hi: "पापा मुझे बाहर नहीं ले जाते",
      gu: "પપ્પા મને બહાર નથી લઈ જતા",
    },
    {
      en: "Why are you not playing with me?",
      hi: "तुम मेरे साथ क्यों नहीं खेल रहे हो?",
      gu: "તમે મારી સાથે કેમ નથી રમતા?",
    },
    {
      en: "Because i have to study",
      hi: "क्योंकि मुझे पढ़ना है",
      gu: "કારણ કે મારે ભણવું છે",
    },
    {
      en: "She (he) got more toys. I didn't get any",
      hi: "उसे ज़्यादा खिलौने मिले। मुझे एक भी नहीं मिला।",
      gu: "એને વધારે રમકડાં મળ્યાં. મને એક પણ ન મળ્યું.",
    },
    {
      en: "He has a video game. I don't",
      hi: "उसके पास वीडियो गेम है। मेरे पास नहीं है।",
      gu: "તેની પાસે વિડીયો ગેમ છે. મારી પાસે નથી.",
    },
    {
      en: "I hate this food",
      hi: "मुझे इस भोजन से नफ़रत है",
      gu: "મને આ ભોજનથી નફરત છે.",
    },
    {
      en: "They have new clothes. I don't",
      hi: "उनके पास नए कपड़े हैं। मेरे पास नहीं हैं।",
      gu: "તેની પાસે નવા કપડાં છે. મારી પાસે નથી.",
    },
    {
      en: "I want a new game, but Papa is not getting it for me",
      hi: "मुझे एक नया गेम चाहिए, पर पापा मेरे लिए नहीं ला रहे हैं।",
      gu: "મને એક નવી ગેમ જોઈએ છે, પણ પપ્પા મારા માટે તે લાવી રહ્યા નથી.",
    },
    {
      en: "He has more toys than I do",
      hi: "उसके पास मुझसे ज़्यादा खिलौने हैं।",
      gu: "તેની પાસે મારા કરતાં વધુ રમકડાં છે",
    },
    {
      en: "i want more toys",
      hi: "मुझे और खिलौने चाहिए",
      gu: "મારે વધુ રમકડાં જોઈએ છે",
    },
    {
      en: "i hate my clothes",
      hi: "मुझे अपने कपड़ों से नफ़रत है",
      gu: "મને મારા કપડાંથી નફરત છે",
    },
    {
      en: "Why are you not playing hide and seek with me?",
      hi: "आप मेरे साथ लुका - छिपी क्यों नहीं खेल रहे हैं?",
      gu: "તમે મારી સાથે સંતાકૂકડી કેમ નથી રમતા?",
    },
    {
      en: "i want to play with my doll",
      hi: "मैं अपनी गुड़िया के साथ खेलना चाहती हूँ",
      gu: "હું મારી ઢીંગલી સાથે રમવા ઇચ્છું છું",
    },
    {
      en: "Mummy didnt take me to the park",
      hi: "माँ मुझे पार्क में नहीं ले गईं",
      gu: "મમ્મી મને બાગમાં ફરવા ન લઈ ગઈ",
    },
    {
      en: "I don't have any good outfits.",
      hi: "मेरे पास अच्छे कपड़े नहीं हैं",
      gu: "મારી પાસે સારાં કપડાં નથી",
    },
    {
      en: "I want to buy new shoes",
      hi: "मैं नए जूते खरीदना चाहता हूँ",
      gu: "હું નવા પગરખાં ખરીદવા ઈચ્છું છું.",
    },
    {
      en: "I want new colour pencils. These are not good",
      hi: "मुझे नई कलर पेंसिल चाहिए। ये अच्छी नहीं हैं",
      gu: "મને નવી કલર પેન્સિલ જોઈએ છે. આ સારી નથી.",
    },
    {
      en: "Why are you not talking to me?",
      hi: "तुम मुझसे बात क्यों नहीं कर रही हो?",
      gu: "તું મારી સાથે વાત કેમ નથી કરતી?",
    },
    {
      en: "Because you are always complaining",
      hi: "क्योंकि तुम हमेशा शिकायत करते हो",
      gu: "કારણ કે તું હંમેશા ફરિયાદ જ કરે છે",
    },
    {
      en: "Its ok, Mom. We will go the park next time",
      hi: "ठीक है, माँ। हम अगली बार पार्क जाएँगे",
      gu: "ઠીક છે, મમ્મી. આપણે બીજી વાર પાર્કમાં જઈશું.",
    },
    {
      en: "I did not like the food, but i finished it anyway",
      hi: "मुझे खाना पसंद नहीं आया, लेकिन फिर भी मैंने उसे पूरा कर दिया।",
      gu: "મને ખાવાનું ભાવ્યું નહીં, છતાં મેં તે પૂરું કરી દીધું.",
    },
    {
      en: "I have lot of toys",
      hi: "मेरे पास बहुत सारे खिलौने हैं",
      gu: "મારી પાસે ઘણાં બધાં રમકડાં છે",
    },
    {
      en: "I am grateful for everything I have",
      hi: "मेरे पास जो कुछ भी है, उसके लिए मैं आभारी हूँ",
      gu: "મારી પાસે જે કાંઈ પણ છે, એની માટે હું આભારી છું",
    },
    {
      en: "Thank you for always helping me",
      hi: "हमेशा मेरी मदद करने के लिए धन्यवाद",
      gu: "હંમેશા મારી સહાય કરવા માટે આભાર",
    },
  ],
  pranam: {
    arrowLabel: {
      en: "Pranam",
      hi: "प्रणाम",
      gu: "પ્રણામ",
    },
    title: {
      en: "Pranam",
      hi: "प्रणाम",
      gu: "પ્રણામ",
    },
    home: {
      en: "Home",
      hi: "होम",
      gu: "હોમ",
    },
    video: "pranam.mp4",
  },
};
