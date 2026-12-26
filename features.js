/* Reader features: local-only favourites, safe text rendering, and downloadable poem cards. */
(() => {
  "use strict";
  const poems = [
    {id:"hansi-ye-uski-pyari-kitni",title:"हँसी ये उसकी प्यारी कितनी",category:"प्रेम · एहसास · Love & Affection",excerpt:"हँसी ये उसकी प्यारी कितनी, ये जग झूमे जाए रे...",href:"poem-hansi-ye-uski-pyari-kitni.html",text:"हँसी ये उसकी प्यारी कितनी...........\nहँसी ये उसकी प्यारी कितनी,\nये जग झूमे जाए रे।\nउसकी होठों पे बस्ती दुनिया मेरी,\nये जग बड़ा मुस्काए रे।।\n\nजीवन उसके संग जो बीते,\nवो जीवन स्वर्ग सा भाए रे।\nउसकी एक झलक को पाने,\nदिल हर पल मचल जाए रे।।\n\nआंखों में उसके चांद सा नूर,\nमन को शीतल कर जाए रे।\nबोले जब वो धीमे स्वर में,\nहर दर्द मेरा मिट जाए रे।।\n\nउसकी बातों की मिठास सुन,\nमन गीत प्रेम के गाए रे।\n\nहँसी ये उसकी प्यारी कितनी,\nये जग झूमे जाए रे।\n\nसंग उसके हर शाम सुहानी,\nहर सुबह नई आस जगाए रे।\nउसके बिना ये सूना जीवन,\nबस यादों में खो जाए रे।।\n\nजीवन उसके संग जो देखे,\nवो जीवन न उसको भाए रे।\nहँसी ये उसकी प्यारी कितनी,\nये जग झूमे जाए रे।।"},
    {id:"ishwar-maun-kyon-rehta-hai",title:"ईश्वर मौन क्यों रहता है?",category:"आस्था · दर्शन · Faith & Reflection",excerpt:"जब मंदिर टूटते देखे, जब मासूमों पर वार हुआ...",href:"poem-ishwar-maun-kyon-rehta-hai.html",text:"ईश्वर मौन क्यों रहता है?.................\n\nजब मंदिर टूटते देखे,\nजब मासूमों पर वार हुआ।\nजब सच्चाई रोती दिखी,\nतब हर मन लाचार हुआ।\n\nसवाल यही हर मन में उठा,\nयदि ईश्वर सच में होता है,\nतो अन्याय की इस धरा पर\nवो आखिर मौन क्यों होता है?\n\nक्यों अच्छे लोग बिखर जाते?\nक्यों छल करने वाले हँसते हैं?\nक्यों कई सच्चे हाथ यहाँ,\nखाली रहकर तरसते हैं?\n\nकोई कहता - “कर्मों का फल”,\nकोई कहता - “परीक्षा है।”\nपर टूटे दिल से पूछो तो,\nहर उत्तर अधूरा किस्सा है।\n\nशायद ईश्वर शोर नहीं,\nअंदर की एक चेतना है।\nजो गिरकर फिर उठना सिखाए,\nवही उसकी साधना है।\n\nया फिर, सच ये भी हो सकता,\nईश्वर हर बार उतरता नहीं।\nइंसानों के कर्मों से ही,\nदुनिया को बदलता कहीं।\n\nइसलिए प्रश्न आज भी जीवित,\nईश्वर मौन क्यों रहता है?\nशायद उत्तर खोजते-खोजते,\nमन स्वयं ईश्वर बन जाता है।"},
    {id:"ek-mauka-do",title:"एक मौका दो",category:"प्रेरणा · आत्मसुधार · Motivation",excerpt:"जो बीत गया, उसे जाने दो, मुझे स्वयं को अब आजमाने दो...",href:"poem-ek-mauka-do.html",text:"एक मौका दो।...................\n\nजो बीत गया, उसे जाने दो,\nमुझे स्वयं को अब आजमाने दो।\nसारे बंधन तोड़ूंगा अब मैं,\nमुझे लहू को आग बनाने दो।\n\nजो बीत गया, उसे जाने दो।।\n\nजीवन की नौका पार करूंगा,\nशत्रुओं पर अब हुंकार भरूंगा।\nनिरर्थक मैं इनके वार करूंगा,\nबस मुझे अंगार उगलने दो।\n\nजो बीत गया, उसे जाने दो,\nमुझे स्वयं को अब आजमाने दो।।\n\nअब लक्ष्य को मैं प्राथमिकता दूंगा,\nमोह से अब मैं दूर रहूंगा।\nजिस कृत्य से वक्त बर्बाद किया है,\nसभी कृत्यों का अब मैं त्याग करूंगा।\n\nबस मुझे सुधार का मौका दो,\nजो बीत गया, उसे जाने दो,\nमुझे स्वयं को आजमाने दो।।"},
    {id:"radhe-radhe",title:"राधे-राधे",category:"भक्ति · राधा-कृष्ण · Devotion",excerpt:"राधे-राधे जपते-जपते, राधे में ही खो गए...",href:"poem-radhe-radhe.html",text:"राधे-राधे..........\n\nराधे-राधे जपते-जपते,\nराधे में ही खो गए।\n\nराधा है केवल कान्हा की,\nअब हम उनके हो गए।\nचाहूं न मैं कुछ भी तुमसे,\nहम खुद को ही तुम्हें सौंप गए।\n\nराधे-राधे जपते-जपते,\nराधे में ही खो गए…\n\nदिन-रात तुम्हारा नाम जपूं मैं,\nसुध-बुध खोता जाऊं मैं।\nभूल जाऊं हर काम अब मैं,\nतुझमें बस खो जाऊं मैं।\n\nसंसार का अब क्या करूं,\nतुझमें मिले आराम है।\nहर पल, हर दम, हर वस्तु में,\nखोजूं तेरा नाम मैं।\n\nअपने इस जीवन की नैया\nहम तेरे हवाले कर गए,\nराधे-राधे जपते-जपते,\nराधे में ही खो गए…"},
    {id:"mere-sapnon-ka-desh",title:"मेरे सपनों का देश",category:"सामाजिक समानता · न्याय · मानवता",excerpt:"मेरे सपनों का देश, कट्टरता से मुक्त है...",href:"poem-mere-sapnon-ka-desh.html",text:"मेरे सपनों का देश...........\nमेरे सपनों का देश,\nकट्टरता से मुक्त है,\nप्रेम है हर हृदय में,\nये जातिवाद से स्वतंत्र है।\n\nसहानुभूति, मानवता,\nजिसका परम धर्म है,\nहिंदू, मुस्लिम, सिख, इसाई, सब व्यक्तिगत,\nदेश सर्वप्रथम है।\n\nजहां गुनहगार केवल गुनहगार है,\nना कोई उसकी जाति, धर्म और यार है,\nजहां न्याय गुनाह देखकर एवं\nसम्मानित कर्म देखकर है।\n\nमेरे सपनों का देश,\nनारी अपमान से मुक्त है।\nमेरे सपनों का देश,\nहर दोष से स्वतंत्र है।।"},
    {id:"ek-bharat-shreshtha-bharat",title:"एक भारत श्रेष्ठ भारत",category:"देशभक्ति · राष्ट्रीय एकता",excerpt:"अलग-अलग है वेश हमारे, अलग-अलग है भाषा...",href:"poem-ek-bharat-shreshtha-bharat.html",text:"एक भारत श्रेष्ठ भारत..........\nअलग-अलग है वेश हमारे,\nअलग-अलग है भाषा,\nफिर भी हम सब एक रहे,\nयही देश की आशा।\n\nकश्मीर से कन्याकुमारी तक,\nहै हर हृदय भारत के नाम,\nसब मिलकर आगे बढ़े,\nकरते इसका रोशन नाम।\n\nधर्म अनेक, पर मन एक है,\nयही हमारी है पहचान,\nहिंदू, मुस्लिम, सिख, इसाई,\nयहां सबका है सम्मान।\n\nइसी एकता की शक्ति से,\nबढ़ता है हिंदुस्तान,\nएक भारत, श्रेष्ठ भारत,\nयही हम सबकी पहचान।।"},
    {id:"azadi-ka-savera",title:"आजादी का सवेरा",category:"देशभक्ति · स्वतंत्रता दिवस",excerpt:"आज का दिन है खूब निराला, ये है देश के नाम...",href:"poem-azadi-ka-savera.html",text:"आजादी का सवेरा.........\n\nभोर हो गई,\nउठ जा कुकड़ू,\nजल्दी से दे बान,\nआज का दिन है खूब निराला,\nये है देश के नाम।\n\nलहराएंगे तिरंगा अपना,\nजश्न होगा सुबह-शाम,\nहर घर से लड्डू बांटेंगे,\nजुबान पर होगा भारत का नाम।\n\nइंकलाब जिंदाबाद, वंदे मातरम्, जय हिंद, जय भारत\nके नारे लगेंगे,\nदिखेगा देशभक्ति और\nजगमग आसमान。\n\nउठ जाओ यारो,\nभोर हो गई,\nकरते हैं कुछ अच्छा काम,\nआज का दिन है खूब निराला,\nये है देश के नाम।।"},
    {id:"seema-sipahi",title:"हम हैं सीमा के सिपाही",category:"देशभक्ति · सीमा के रक्षक",excerpt:"हम है सीमा के सिपाही, चाहते देश की भलाई...",href:"poem-seema-sipahi.html",text:"हम है सीमा के सिपाही.............\n\nहम है सीमा के सिपाही,\nचाहते देश की भलाई,\nहर क्षण रहते हम तैनात,\nदुश्मन होते है परास्त,\nहम है सीमा के सिपाही...\n\nदुश्मन डरते हमसे खूब,\nभागे कोसो-कोस ये दूर,\nहोती भारत है जीत,\nनाचे जीव जंतु सब मीत,\nहम है सीमा के सिपाही......\n\nहोती जग में जय-जयकार,\nहम है बलशाली अपार,\nगूंजे दुनिया में हुंकार,\nकंपे दुश्मन बारंबार,\nहम है सीमा के सिपाही.....\n\nअगर तुम करते हमसे प्रेम,\nबोलो जय भारत शेर,\nहम है सीमा के सिपाही....."},
    {id:"bharat-ekta",title:"भारत को न बंटने देंगे",category:"देशभक्ति · राष्ट्रीय एकता",excerpt:"कटें चाहे शीश हमारे, भारत को न बंटने देंगे...",href:"poem-bharat-ekta.html",text:"कटें चाहे शीश हमारे,\nभारत को न बंटने देंगे,\nजलेंगे बलिदान की अग्नि में, पर\nतिरंगा न झुकने देंगे।\n\nसीना तान खड़े हैं हम,\nहर सीमा पर डट जाएंगे,\nमिट्टी की कसम ये खाई है,\nजीते जी न हट पाएंगे।\n\nरग-रग में है देश-प्रेम हमारे,\nहर धड़कन में भारत है,\nजो आँख उठाए इस धरती पर,\nउसका अंत अब निश्चित है।\n\nमाँ भारती की रक्षा में,\nप्राणों का दान करेंगे,\nकटें चाहे शीश हमारे,\nभारत को न बंटने देंगे।।"},
    {id:"bharat",title:"ये भारत देश हमारा है",category:"देशभक्ति · Patriotism",excerpt:"यह माटी वीरों वाली है, यह भारत देश हमारा है।",href:"poem-bharat.html",text:"ये भारत देश हमारा है।\n\nजहाँ रात सुकून का एक नाम है,\nसुबह नई आशाओं की पहचान है।\nजहाँ चिड़ियाँ भी गीत गाती हैं,\nवायु भी मधुर धुन सुनाती है।\nमंदिर की घंटियों की आवाज़ सुन,\nमोर भी अपने पंख खिलाते हैं।\nयह देश हमारा निराला है,\nयह भारत देश हमारा है।\n\nजहाँ श्रीराम जैसे महापुरुष जन्मे,\nजिन्होंने वानरों की सेना लेकर महावीर रावण को मार गिराया था।\nजहाँ श्रीकृष्ण ने महाबली कंस को\nधराशायी कर दिखाया था।\nये वही श्रीकृष्ण हैं, हे बालक,\nजिन्होंने गीता कंठस्थ सुनाया है।\nधर्मरथ के सारथी बनकर,\nअधर्म पर धर्म की विजय कराई है।\nयह देश महापुरुषों वाला है,\nयह भारत देश हमारा है।\n\nजहाँ अर्जुन जैसा योद्धा जन्मा,\nकर्ण जैसा दानवीर है।\nसहस्र हाथियों का बल रखने वाला\nजन्मा बकुंदर भीम है।\n\nजहाँ परशुराम जैसे महापुरुष जन्मे,\nजिन्होंने देवों को भी पराजित कर दिखाया था।\nये वही परशुराम हैं, हे बालक,\nजिन्होंने इसी धरती को 21 बार क्षत्रिय-विहीन कर दिखाया था।\n\nऔर फिर कहता है, क्या है इस माटी में?\nहे मूर्ख, तिलक लगा तू इस माटी का।\nयह माटी वीरों वाली है,\nयह भारत देश हमारा है,\nयह भारत देश हमारा है।"},

    {id:"matribhumi",title:"हे मातृभूमि, तू क्यों इतना सहती है?",category:"प्रकृति · पर्यावरण",excerpt:"दी न इज्जत हमने, फिर भी हमें प्रेम क्यों देती है...",href:"poem-matribhumi.html",text:"जीवन दान दिया है हमको,\nसदियों से पाला है हमको।\nभूख लगी, खाने को फल दिया है हमको,\nजान पर बन आई तो लड़ने की शक्ति दी है हमको।\n\nदी न इज्जत हमने, फिर भी हमें प्रेम क्यों देती है,\nहे मातृभूमि, तू क्यों इतना सहती है?\n\nजिस धरा पर रहने दिया,\nउसी पर कचरा फैलाया हमने।\nजिस पेड़ से फल खिलाया,\nउसी को काट गिराया हमने।\n\nतनिक न सोचा भूमि का हमने, फिर भी हमें गले लगाती है,\nहे मातृभूमि, तू क्यों इतना सहती है?\n\nठंड लगी तो आग जलाने को लकड़ी दी तूने हमको,\nधूप से बचने को पेड़ों की छांव दी तूने हमको।\nप्यास लगी तो पर्वत फाड़ पानी दिया तूने हमको,\nबिना सोचे उसी पानी को हम गंदा करते जाते हैं।\n\nतू ये होते देख क्यों कुछ नहीं कहती है?\nहे मातृभूमि, तू क्यों इतना सहती है?\n\nहरी-भरी धरती को हमने बंजर बना डाला है,\nस्वर्ग-सी सुंदर इस धरती को नर्क-सा बना डाला है।\nअंगिनित कष्ट दिए हैं तुझको हमने,\nक्षमा-याचना करने के बदले सदैव तुझे सताया है।\n\nहै अपार शक्ति, मां, तुझमें,\nफिर किस कारणवश तू यूं चुपचाप बैठी है?\nमां, क्या तू कोई कर्ज चुका रही है?\nहे मातृभूमि, तू क्यों इतना सह रही है?\n\nहे मातृभूमि, तू क्यों इतना सह रही है।"},
    {id:"jago-deshwasiyon",title:"जागो देशवासियों",category:"नागरिक जागरूकता · Civic Awareness",excerpt:"उठो भारत के सपूतों, इन मुद्दों पर मैं तुम्हारा ध्यान मांगता हूँ...",href:"poem-jago-deshwasiyon.html",text:"मैं आज भारत माता के पुत्रों से साथ मांगता हूँ,\nचल रहा जो देश में गुलामी, उसका बहिष्कार मानता हूँ।\nचल रहे ऋषि-मुनियों पर जो लाठी,\nउसका मैं इंसाफ मांगता हूँ।\n\nमैं आज भारत माता के पुत्रों से साथ मांगता हूँ।\n\nन्याय की आंखों पर धर्म की पट्टी इन्होंने बांध दी है,\nहो रहे स्त्रियों पर अत्याचारों को\nइन्होंने राम के नाम से छिपाया है।\nबलात्कारी सड़क पर सीना चौड़ा कर घूम रहे,\nजब-जब मांगा इंसाफ, इन्होंने “जय श्री राम” का नारा लगाया है।\n\nहो रहे स्त्रियों पर अन्याय,\nउनका न्याय मैं मांगता हूँ।\nमैं आज भारत माता के पुत्रों से साथ मांगता हूँ।\n\nमनुष्य तो छोड़ो,\nजिन गाय को माता कहते,\nप्रजाति के आधार पर उनमें भी अंतर इन्होंने किया है।\nएक की ये पूजा करते,\nदूसरे को काट खाने की स्वीकृति इन्होंने दी है।\n\nमाता में अंतर करने वाले इन गद्दारों से\nमैं देश की आज़ादी मांगता हूँ।\nमैं आज भारत माता के पुत्रों से साथ मांगता हूँ।\n\nबेरोज़गारी बढ़ रही,\nरोज़गार पर न किसी का ध्यान है।\nजल, थल एवं वायु\nसब प्रदूषित हो चुके हैं,\nफिर भी कट रहे पेड़।\n\nये वही देश है जहाँ प्रकृति सबसे पहले पूजी जाती है,\nउसी देश में प्रदूषण से इनके हाल बेहाल हैं।\nइन महत्वपूर्ण बिंदुओं पर\nदेश के लोगों का मैं ध्यान मांगता हूँ।\n\nमैं आज भारत माता के पुत्रों से साथ मांगता हूँ।\n\nकाला बाजारी, भ्रष्टाचार,\nजनसंख्या वृद्धि, महंगाई,\nवनों की कटाई, कृषि संकट,\nशिक्षा, स्वास्थ्य, भुखमरी,\nजातिवाद, नशाखोरी\nऔर काले धन व कर की चोरी—\n\nसमस्याएं अनगिनत यहाँ व्याप्त हैं,\nसमाधान नहीं,\nबस यहाँ हिंदू और मुसलमान है।\n\nयुवाओं, नेत्र खोलकर देखो देश का क्या हाल है,\nइसके समाधान हेतु\nमैं तुम सबकी आवाज मांगता हूँ।\n\nमैं आज भारत माता के पुत्रों से साथ मांगता हूँ।\n\nऔर आँखें खोलो,\nदेखो देश को—कौन यहाँ संकट में है।\nधर्म आस्था का नाम है, बंधु,\nना कोई ये सामाजिक मुद्दा है।\n\nऔर अगर है तो,\nजिनको तुम रक्षक कहते,\nउन्होंने ही मंदिर तुम्हारी तोड़ी है।\nमाता-माता कहकर,\nबलात्कारियों को पार्टी में सम्मिलित इन्होंने कर लिया है।\n\nन जाएगा इन पर ध्यान तुम्हारा,\nतुम अंधभक्ति के शिकार हुए हो।\nआँखें खोलो, देश को देखो,\nऔर ज़रा शास्त्र को पढ़ लो तुम।\n\nजिस राम का नाम हो लेते,\nउस राम नाम को समझो तुम।\nसारे कुकृत्य करके\nराम नाम के पीछे ये छिपते हैं।\nहोके बलात्कारी, और पहन के भगवा,\nस्वयं को सनातन रक्षक ये कहते हैं।\n\nउठो भारत के सपूतों,\nइन मुद्दों पर मैं तुम्हारा ध्यान मांगता हूँ।\nमैं आज भारत माता के पुत्रों से साथ मांगता हूँ।"},
    {id:"swabhimaan",title:"स्वाभिमान",category:"आत्मसम्मान · Motivation",excerpt:"पा लूंगा मैं खुद ही सब, ले लूंगा मैं खुद ही सब...",href:"poem-swabhimaan.html",text:"मिले मुझे कुछ मांग कर,\nऐसी भीख मुझे न चाहिए,\nपा लूंगा मैं खुद ही सब,\nले लूंगा मैं खुद ही सब,\nमुझे दया न किसी की चाहिए।\n\nमिले मुझे कुछ मांग कर,\nऐसी भीख मुझे न चाहिए।\n\nकरता रहूंगा प्रयत्न मैं तब-तक,\nजब-तक किरण जीत का न मिल जाए,\nमुस्काएं होठ मेरे,\nऔर देख पिता हर्षाएं,\nनौबत ही न ऐसी आने दूंगा,\nलोग मुझे अपने उपकार गिनवाएं।\n\nकरता रहूंगा प्रयत्न मैं तब-तक,\nजब-तक किरण जीत का न मिल जाए।\n\nसांस आखिरी बची हो फिर भी,\nकर्म न अपने छोड़ूंगा,\nलाऊंगा मैं कफन भी खुद का,\nऔर मृत्यु-शैया भी स्वयं सजाऊंगा।\n\nचाहे भाई हो, चाहे बहन,\nचाहे मात-पिता का लाड़ हो,\nउनको भी मैं कुछ कहने का,\nमौका न कोई छोड़ूंगा।\n\nसांस आखिरी बची हो फिर भी,\nकर्म न अपने छोड़ूंगा।\n\nआखिरी वक्त में,\nयदि ईश्वर पूछे मुझसे—\nक्या तुझको है चाहिए,\nबोलूं— अगर कर्म-फल है तो,\nभारत की भूमि में पुनः जन्म चाहिए,\nऔर अगर नहीं, तो\nपुनः जीवन ही न मुझको चाहिए।।"},
    {id:"yakeen",title:"कर यकीन तू खुद पे",category:"प्रेरणा · Motivation",excerpt:"कामयाबी की राह पर कदम-कदम तू बढ़ाए जा...",href:"poem-yakeen.html",text:"कर यकीन तू खुद पे।...........\nकामयाबी की राह पर\nकदम-कदम तू बढ़ाए जा।\nना सोच तू परिणाम का,\nबस कर्म तू अपना करते जा।\n\nदेख जमाना तेरी हिम्मत को,\nतुझको पीछे खींचेगी।\nबार-बार, हजार बार\nतेरी राह को रोकेगी।।\n\nना रुकना तू उनके कहने से,\nना गिरना तू उनके दुराचारों से।\nकरते रहना प्रयास तू हर क्षण,\nबढ़ाते रहना कदम तू हर क्षण।\n\nकामयाबी तेरे कदम चूमेगी,\nकर यकीन तू खुद पे,\nये दुनिया तेरे सामने झुकेगी।।\n\nकदम-कदम पर तेरे पग कांपेंगे,\nनिराशा के बादल हर क्षण\nतुझको धमकाएंगे।\n\nमन कहेगा —\nतू छोड़ दे अब सब,\nतेरे भीषण प्रयास का\nक्या कोई परिणाम आएगा?\n\nसुन इस चंचल मन की बात,\nना भटकना तू।\nकरते रहना प्रयास तू हर क्षण,\nकभी न रुकना तू।।\n\nकर यकीन तू खुद पे,\nये दुनिया तेरे सामने झुकेगी।।\n\nहटेंगे निराशा के बादल,\nसूरज काले बादल का\nसीना फाड़ निकलेंगे।\nतू करता जा प्रयास,\nये दुनिया तेरा गुणगान करेगी।\n\nकर यकीन तू खुद पे,\nये दुनिया तेरे सामने झुकेगी।।"}
    {id:"bharat-bharti",title:"भारत भारती नाम पुकारो",category:"देशभक्ति · Patriotism",excerpt:"न्याय-धर्म के इस राह पर कांटे बड़े घने मिलेंगे...",href:"poem-bharat-bharti.html",text:"भारत भारती नाम पुकारो,\nकदम-कदम पर तुम बाण चलाओ।\nअधर्मियों का नाश कर तुम,\nधर्मार्थियों की तुम शान बचाओ।\n\nभारत भारती नाम पुकारो…\n\nन्याय-धर्म के इस राह पर\nकांटे बड़े घने मिलेंगे,\nचलेगा जब तू उस राह पर\nपग में तेरे खूब चुभेंगे।\n\nपग में तेरे खूब चुभेंगे,\nआंखों से अश्रु खूब बहेंगे,\nउन अश्रुओं को तुम अपनी ढाल बनाओ,\n\nभारत भारती नाम पुकारो…\n\nधीरे-धीरे राह ये तेरा\nकठिनाइयों से बढ़ता रहेगा,\nलोग कहेंगे मूर्ख व पागल,\nताने और व्यंग्य कसेंगे।\n\nधर्म के इस युद्ध में\nना तेरा ये साहस बनेंगे,\nसौ कूटनीतियों का निर्माण कर\nतेरे पग ये पीछे खींचेंगे।\n\nऐसे घोर कलयुग के मंजर देख कर भी\nतुम अपने कदम न पीछे हटाओ,\nभारत भारती नाम पुकारो…\n\nजितने आए साथ में तेरे,\nवो सब तेरा साथ छोड़ेंगे,\nकुछ वीर कुर्बानी देंगे,\nकुछ अपना अलग राह चुनेंगे।\n\nइनके साथ छोड़ने पर भी\nअपने कदम न डगमगाना तुम,\nइन वीरों की कुर्बानी को\nबरबाद न होने देना तुम।\n\nतेरे इस साहस को देख\nईश्वर भी तेरा नमन करेंगे,\nतेरे हर एक घाव का दर्द\nवो भी खूब सहेंगे।\n\nफिर ऐसा एक मंजर आएगा,\nतेरे धर्म की राह का वो मंजिल आएगा,\nवरदान-स्वरूप तू इस संसार को\nन्याय-धर्म से परिपूर्ण करेगा।\n\nफिर अपने पग-चरणों से तुम\nइस भूमि का उद्धार कराओ,\nअपने पग-चरणों से तुम\nइस भूमि का उद्धार कराओ।\n\nभारत भारती नाम पुकारो,\nभारत भारती नाम पुकारो…"},
    {id:"hindi-bharat-pran",title:"हिंदी: भारत का प्राण",category:"हिंदी · भारतीय संस्कृति",excerpt:"भारत देश की शान है हिंदी, भारतीयों के रग में बसने वाली प्राण है हिंदी...",href:"poem-hindi-bharat-pran.html",text:"चलो भारत को समझता हूँ मैं,\nकुछ और निकट इसके तुम्हें लाता हूँ मैं।\nभारतीय हो, गर्व करने के अनेकों किस्से-कहानियां हैं पास तुम्हारे,\nकहानियों से हट, आज एक विषय हिंदी से परिचय करवाता हूँ मैं।\n\nचलो भारत को समझता हूँ मैं,\nकुछ और निकट इसके तुम्हें लाता हूँ मैं।\n\nदेव भाषा से जन्म है जिसका,\nहजारों वर्षों का इतिहास है जिसका,\nझेले कई गुलामियां जिसने,\nउससे साक्षात्कार करवाता हूँ मैं।\n\nचलो भारत को समझता हूँ मैं,\nकुछ और निकट इसके लाता हूँ मैं।।\n\nभारत देश की शान है हिंदी,\nभारतीयों के रग में बसने वाली प्राण है हिंदी,\nसंपूर्ण भारत का संक्षिप्त इतिहास है हिंदी,\nसंघर्षों में अडिग रहने वाला,\nसदैव देश प्रेम समझाने वाला भाव है हिंदी।\n\nचलो आज इस भाव का अनुभव करवाता हूँ मैं,\nचलो भारत को समझता हूँ मैं,\nकुछ और निकट इसके तुम्हें लाता हूँ मैं।।\n\nभारतीय एकता का मार्ग है हिंदी,\nविभिन्नता से भरे इस देश में सबको समान दर्शाने वाला साधन है हिंदी,\nइंसानियत पर सरल सत्य विश्वास है हिंदी,\nदृढ़ संकल्प, करुणा भाव और रिश्तों की जान है हिंदी।\n\nहिंदी ही भारत के संघर्ष और भारतीय का अपने देश के प्रति प्रेम को प्रदर्शित करती है।\nचलो आज भारतीय होने पर गर्व करने का एक कारण देता हूँ मैं,\nचलो भारत को समझता हूँ मैं,\nकुछ और निकट इसके तुम्हें लाता हूँ मैं।।\n\nअंतिम पंक्ति :\n\nछूटी गुलामी अंग्रेजों से, अंग्रेजी न साथ छोड़ रही,\nएकता में ये फूट डालकर, हमारी संस्कृति को बर्बाद कर रही।\n\nहिंदी की पुकार है ऐसी—\n\nमुझे आज बचा लो तुम,\nसंघर्षों में मैं साथ तेरे थी,\n\nआज मुझे न त्यागो तुम।\n\nबचा लो मुझको खत्म होने से,\n\nमैं तेरा ही एक अंग हूँ,\nभारत को तुम माता कहते,\n\nमैं भारत का प्राण हिंदी हूँ।\n\nमैं भारत का प्राण हिंदी हूँ।।"},
    {id:"khuli-aankhon-se-khwab",title:"खुली आंखों से मैं ख्वाब देखता हूं",category:"प्रेम · विरह · Love & Longing",excerpt:"खुली आंखों से मैं ख्वाब देखता हूं, उसे अपनी बाहों में सोचता हूं...",href:"poem-khuli-aankhon-se-khwab.html",text:"खुली आंखों से मैं ख्वाब देखता हूं।..............\n\nखुली आंखों से मैं ख्वाब देखता हूं,\nउसे अपनी बाहों में सोचता हूं।\nरातें परेशान हैं मुझे इस कदर देखकर,\nजो संभव ही नहीं,\nउसके होने का इंतजार मैं सुबह-शाम करता हूं।\n\nखुली आंखों से मैं ख्वाब देखता हूं।।\n\nजिस्मों की तमन्ना नहीं,\nबस अपने हाथों में तेरा हाथ देखता हूं।\nसच में,\nखुली आंखों से मैं ख्वाब देखता हूं।।\n\nजमाने को छोड़ बस तुझको अपना कहा,\nखुद को छोड़ मैंने तुझमें खुद को देखा।\nतेरे जाने पे मैं\nअपने आप को ही ढूंढता रहता हूं।\n\nअपनी वास्तविकता को मैं\nअपना एक बुरा ख्वाब समझता हूं।\nसच में,\nखुली आंखों से मैं ख्वाब देखता हूं।।"},
    {id:"yaad-hai",title:"याद है",category:"यादें · प्रेम-विरह · Memories & Longing",excerpt:"बात हुए भले ही वर्षों हो गए,...",href:"poem-yaad-hai.html",text:"याद है।...........\n\nबात हुए भले ही वर्षों हो गए,\nबातें मुझे सब याद हैं।\nजख्म भले ही भर से गए हों,\nदर्द मुझे सब याद है।।\n\nपल जो तेरे साथ गुजारे,\nहर पल मुझको याद है।\nहर पल तेरे ख्वाब जो देखे,\nख्वाब वो सारे याद हैं।।\n\nदुःख-चैन सब खो से गए हैं,\nदुखों का कारण याद है।\nनेत्रों से अश्रु सूख गए हैं,\nकिन्तु जीवन अब भी वीरान है।।\n\nतेरी बातें, तेरी यादें,\nआज भी दिल के पास हैं।\nभूलना चाहूं लाख मगर,\nवो लम्हे अब भी खास हैं।।\n\nबात हुए भले ही वर्षों हो गए,\nबातें मुझे सब याद हैं।।"},
    {id:"karvat-karvat-raat",title:"करवट-करवट रात कट गई",category:"प्रेम · विरह · Love & Heartbreak",excerpt:"करवट-करवट रात कटे, न आए नींद इन आंखों में...",href:"poem-karvat-karvat-raat.html",text:"करवट-करवट रात कटे,\nन आए नींद इन आंखों में।\nसोचूं जब भी मैं उसकी फितरत,\nसोच में पड़ जाऊं रातों में।\n\nप्रेम शब्द बस एक नाम बचा है,\nहुआ इस्तेमाल जिसमें भोले-भाले का।\nकरता भी क्या उसमें भोला,\nसफर जो लिखे उसके बातों का।\n\nसोच में डूबा रहता हर क्षण,\nन जाने क्या गलती मेरी थी।\nक्या थी प्रेम में कमी मेरे,\nया कोई बददुआ दे रही थी।\n\nजिसने कहा था —\n“छोड़ेंगे न साथ हम तेरा”,\nवो अन्यों को भी\nमुझसे दूर करती है।\n\nथी क्या कोई गलती मेरी,\nया मुझसे दूर होना चाहती है।\nदूर तो तू मुझसे पहले से है,\nअब कितना दूर तुझे होना था।\n\nकहती — “तेरे होने से,\nतकलीफ़ है मुझको…”\nमैंने हर उम्मीद तुझ पर वार दी थी।\n\nकरवट-करवट रात कट गई,\nआंखों में नींद न पहरा दे रही थी।।"},
    {id:"tum-pehli-ladki-ho",title:"तुम वो पहली लड़की हो",category:"प्रेम · रोमांटिक एहसास · Love & Affection",excerpt:"काफी अरसों से चैन से सोया नहीं हूँ,...",href:"poem-tum-pehli-ladki-ho.html",text:"तुम वो पहली लड़की हो,\nजिससे दिल लगाने को जी करता है।\nजब भी देखता हूँ,\nतुझे गले लगाने को जी करता है।\n\nकाफी अरसों से चैन से सोया नहीं हूँ,\nतू बैठे अगर दो पल के लिए,\nतेरी गोद में सर रख\nसोने को जी करता है।\n\nतुम वो पहली लड़की हो,\nजिससे दिल लगाने को जी करता है।।\n\nतेरी सूरत जब भी देखूं,\nदिल खिल सा जाता है।\nयूँ कभी नरम, तो कभी गरम\nतेरा मिजाज देख,\nमेरा दिल पिघल सा जाता है।\n\nतू बैठ कभी सुकून से,\nतुझे अपना हर ख्वाब\nबताने को जी करता है।\n\nतुम वो पहली लड़की हो,\nजिससे दिल लगाने को जी करता है।।\n\nतेरी हर मुस्कुराहट पे\nहजारों खुशियाँ लुटाने को जी करता है।\nतुम वो पहली लड़की हो,\nजिससे दिल लगाने को जी करता है।।"},
    {id:"woman",title:"क्या खूब होगी वो स्त्री",category:"नारी · जीवन",excerpt:"जिसने अपना सब कुछ छोड़ तुझे चुना होगा...",href:"poem-woman.html",text:"क्या खूब होगी वो स्त्री,\nजिसने अपना सब कुछ छोड़ तुझे चुना होगा।\n\nअपने ख़्वाब छोड़,\nतेरे संग नया ख़्वाब बुना होगा।\n\nउसने तेरे घर को सुंदरता से सँवारा होगा,\nऔर तेरे हर कठिन समय में साथ निभाया होगा।\n\nत्याग की पराकाष्ठा है वो,\nउस पर ये सवाल करने का तुझे अधिकार नहीं।\n\nईश्वर भी जिसके समक्ष नतमस्तक हो,\nवो देवी है—वो केवल नारी नहीं, सच कहें तो जीवन है।"},
    {id:"jeete-ji-mrit",title:"जीते-जी मृत",category:"प्रेम · विरह · Love & Heartbreak",excerpt:"जब दर्द भरा हो सीने में, फिर कहां मजा है जीने में...",href:"poem-jeete-ji-mrit.html",text:"जीते-जी मृत..............\nजब दर्द भरा हो सीने में,\nफिर कहां मजा है जीने में।\nआंखों में नींद न बसती है,\nतन-मन छटपट करती रहती है।\n\nतन में घाव का नाम नहीं,\nकिन्तु नयनों से अश्रु छलकती हैं।\nजब दर्द भरा हो सीने में,\nफिर कहां मजा है जीने में।।\n\nजीवन एक श्राप लगे है,\nहर पल एक अभिशाप लगे है।\nनयन जो देखे प्रेमी को\nसंग अन्य के,\nहृदय के टुकड़े हजार हुए हैं।\n\nरहे न कोई इच्छा मन में,\nबस राहों से सवाल कर रहे हैं।\nजब दर्द भरा हो सीने में,\nफिर कहां मजा है जीने में।।"},
    {id:"main-bhavheen-musafir",title:"मैं भावहीन मुसाफिर",category:"तन्हाई · प्रेम · Solitude & Love",excerpt:"शब्द, क्या मेरे लिए लिख पाओगे? प्रेम करना चाहते हो मुझसे, बहुत पछताओगे...",href:"poem-main-bhavheen-musafir.html",text:"मैं भावहीन मुसाफिर।..................\nशब्द, क्या मेरे लिए लिख पाओगे?\nप्रेम करना चाहते हो मुझसे,\nबहुत पछताओगे।\n\nमैं मुसाफिर हूँ, आजाद हूँ,\nएक जगह नहीं टिकता।\nतुम कैसे मुझे खुद से बांधोगे?\n\nसोच लो,\nकरोगे अगर प्रेम मुझसे, तो\nबहुत पछताओगे।।\n\nशिवाय अश्रु, तन्हाई, गम और रोग के,\nमेरे पास कुछ नहीं तुम्हें देने को।\nदूर रहो मुझसे,\nमेरी दुआ भी श्राप सी है।\n\nलगे न किसी को मेरी दुआ,\nये बददुआ मेरे अपनों की है।\nपल-पल तड़पता हूँ\nइस श्राप को लिए।\n\nसड़कें, पेड़, तन्हाई, भय, वीरानी —\nयही मेरे अपने हैं।\nक्या इनके साथ\nअपना जीवन गुजार पाओगी?\n\nसंभल कर करना प्रेम मुझसे,\nसच कहता हूँ,\nआँसुओं से भीग जाओगी।।"},
    {id:"nastik",title:"नास्तिक मैं",category:"विचार · जीवन",excerpt:"नास्तिक मैं, खुदा की बातें करता हूं...",href:"poem-nastik.html",text:"नास्तिक मैं, खुदा की बातें करता हूं,\nतितलियाँ जीतने को, फूलों की बातें करता हूं,\n\nजब अपनी मनवानी हो, आँखों में पानी रखता हूं,\nजब तक ध्येय पूरा न हो, वफ़ा की बातें करता हूं,\n\nमतलबी दुनिया है, मैं भी मतलब से चलता हूं,\nयारों की महफ़िल में भी खंजर रखता हूं,\n\nनास्तिक मैं, खुदा की बातें करता हूं।।"}
    {id:"kathan-prem-ke",title:"कथन प्रेम के",category:"प्रेम · दर्शन · Love & Philosophy",excerpt:"मैं यहीं हूँ, मुझे ढूंढते कहां हो? सफर में साथ हूँ...",href:"poem-kathan-prem-ke.html",text:"मैं यहीं हूँ,\nमुझे ढूंढते कहां हो?\nसफर में साथ हूँ,\nढाई लफ्जों की बात हूँ।\nमुझे सुनते कहां हो?\n\nमुझे अपना जीवन मानते हो,\nकिन्तु डरते भी हो।\nहो न जाओ पागल इसमें,\nइसलिए मुझसे बचते भी हो।\n\nदेखो, सुकून तो तुझे\nमेरे पास ही मिलेगा,\nये तुम्हें पता भी है।\nकिन्तु जान-बूझकर\nअनजान बनते हो।\n\nमैं तो यहीं तुम्हारे पास हूँ,\nफिर मुझे ढूंढते कहां हो?।।\n\nये जहां मुझे नकारता है,\nकिन्तु जीता भी मुझसे ही है।\nप्रेम हूँ न,\nसुकून से पहले\nठोकर बहुत देता हूँ।\n\nसारे बंधन तोड़,\nमनुष्य को आजाद करता हूँ।\nसमस्याओं में तपाकर,\nमनुष्य को हीरे सा निखारता हूँ।\n\nजब मेरे सारे परीक्षाओं में\nमनुष्य उत्तीर्ण हो,\nतभी उसे प्रेम का सुकून देता हूँ।\n\nप्रेम शुद्धता का नाम है,\nफिर इसे पाने को\nइतना आसान क्यों समझते हो?\n\nमैं तो यहीं तुम्हारे पास हूँ,\nफिर मुझे ढूंढते कहां हो?।।"},

    {id:"mujhe-laga",title:"मुझे लगा",category:"विचार · आत्मचिंतन · Reflection & Perspective",excerpt:"न बात हुई और न ही कोई मुलाकात हुई, न अर्थ समझा...",href:"poem-mujhe-laga.html",text:"लगना कुछ क्या बात है,\nया कोई मुलाकात है।\nन बात हुई और न ही कोई मुलाकात हुई,\nन अर्थ समझा, न शब्दों का तात्पर्य।\n\nबस सोच लिया मन ही मन में\nकि उसका तात्पर्य कुछ ऐसा था।।\n\nस्वयं की सब प्रशंसा करे हैं,\nअन्यों को ये ज्ञान दिए हैं।\nफिर न जाने, कैसा ज्ञान\nये खुद को ऐसे सौंप दिया है।\n\nबिना बात के ही\nस्वयं परिस्थिति का तात्पर्य निकाल लिया है,\nऔर अन्यों को ठहराया दोषी।\n\nकैसा दोषी है ये ज्ञानी?\nक्या तुमने उससे प्रश्न किया है?\nनिकाला तुमने जो अर्थ शब्दों का,\nउसे क्या तुमने सिद्ध किया है?\n\nया मान लिया मन ही मन में\nकि उसका तात्पर्य कुछ ऐसा था?\n\nलगना कुछ की बात है,\nया कोई मुलाकात है?।।"},

    {id:"khyal-karun-main-tera-agar",title:"ख्याल करूं मैं तेरा अगर",category:"प्रेम · विश्वास · Love & Trust",excerpt:"ख्याल करूं मैं तेरा अगर, तो खुद को भूल जाता हूं...",href:"poem-khyal-karun-main-tera-agar.html",text:"ख्याल करूं मैं तेरा अगर,\nतो खुद को भूल जाता हूं।\nनखरे याद रहते हैं तेरे,\nअपनी गलतियां भूल जाता हूं।।\n\nऔर करूं यकीन कैसे मैं\nकि तू मुझे दगा दे गई,\nजब तेरी आंखों में मैं\nसदैव अपने लिए प्रेम देखता हूं।\n\nचलो मान लेता हूं,\nये भी माया है।\nतू रहना चाहती है पास मेरे,\nइसका कारण\nमेरा भोलापन और शोहरत का साया है।।\n\nकिन्तु,\nमेरे लिए तेरा फूट-फूट कर रोने को क्या कहूं?\nकाफी समय बाद मिलने पर\nतेरे लिपटने को क्या कहूं?\n\nतेरा मुझसे आंखें न हटाना,\nमेरा हाथ थामे रहना —\nन जाने क्यों,\nमैं इसे झुठला न पाता हूं।।\n\nख्याल करूं मैं तेरा अगर,\nतो खुद को भूल जाता हूं।।"},

    {id:"viraah-ek-param-prem",title:"विरह : एक परम प्रेम",category:"विरह · भक्ति · Love & Devotion",excerpt:"विरह में ऐसे प्रेम छिपा। प्रेम-विरह ही परम प्रेम है...",href:"poem-viraah-ek-param-prem.html",text:"खत में मैं अगर प्रेम लिखूं,\nतो नाम सदा तेरा याद आए।\nप्रेम शब्द को सोचूं जब मैं,\nबात सदा तेरी याद आए।।\n\nजी भर तारूं चांद रात भर,\nतेरा चेहरा नूर लगे।\nअगर देख ले मुझे प्रेम से,\nरातों में फिर प्यार जगे।।\n\nजग सारा ये विरह भवन है,\nइसमें तेरा नाम नहीं।\nकण-कण में जब तू ही बसे है,\nफिर तेरा क्यों आभास नहीं।।\n\nप्रेम से देखूं हृदय जो अपना,\nयहीं तेरा संसार बसे।\nप्रेम व्याप्त जो इस घर में है,\nफिर घर ये क्यों उदास लगे।।\n\nछटपट, छटपट करूं रात भर,\nआंखों में क्यों न नींद बसे।\nहर पल बस बेचैनी पनपे,\nतू क्यों मुझसे दूर रहे।।\n\nब्रह्मांड मेरा जब बसे है तुझमें,\nतुझसे फर्क सवाल नहीं।\nप्रेम करूं मैं भक्ति-भाव से,\nतू क्यों न उसे देख सके।।\n\nप्रेम-विरह में तप-तप कर मैं,\nसोने सा परिशुद्ध बना।\nरटता रहा नाम बस तेरा,\nजैसे बिछड़ा शिशु लगा।।\n\nआंखों में बस अश्रु दिखे हैं,\nज़ुबान पे तेरा बस नाम रहा।\nहर पल में बस ढूंढूं तुझको,\nतुझसे ही जो प्रेम हुआ।।\n\nहार गया इस प्रेम-परख में,\nमोह मुझे क्यों न त्याग रहा।\nपाना चाहे तुमको हर क्षण,\nक्यों न ये कुछ समझ रहा।।\n\nजिद्दी बन ये क्यों\nअंदर ही अंदर खुद से हार रहा।\nजीना चाहे क्यों न अब ये,\nखुद में ही क्यों सिमट रहा।।\n\nप्रेम-विरह के इस पंक्ति में,\nविरह को मैंने प्रेम कहा।\nपाया जिसको वर्षों पहले,\nउसको क्यों मैं ढूंढ रहा।।\n\nसातों रंग जैसे छिपे सूर्य में,\nविरह में ऐसे प्रेम छिपा।\nप्रेम-विरह ही परम प्रेम है,\nअब मैंने ये मान लिया।।\n\n“कृष्ण रोए राधा के प्रेम में,\nमीरा रोए कृष्ण प्रेम में।\nभक्त रोए भगवान प्रेम में,\nहे सखी, हम रोए हैं तोर प्रेम में…\nहम रोए हैं तोर प्रेम में…”"},
    {id:"bikhar-raha-hoon",title:"बिखर रहा हूं",category:"एकतरफ़ा प्रेम · यादें · Love & Longing",excerpt:"सच कहूं तो तेरी यादों में, मैं बिखर रहा हूं...",href:"poem-bikhar-raha-hoon.html",text:"सच कहूं तो तेरी यादों में,\nमैं बिखर रहा हूं।\nचाह कर भी मैं तुझको\nन भूल पा रहा हूं।।\n\nये जमाना क्या कहेगा,\nन सोचता हूं।\nयूँ कहूं तो तेरे प्रेम में\nमैं सुध-बुध खो रहा हूं।।\n\nसच कहूं तो तेरी यादों में,\nमैं बिखर रहा हूं।।\n\nहर खुशी जो थी मेरी,\nतेरे नाम कर रहा हूं।\nहर दुआ और हर पल में\nबस तुझको मैं सोच रहा हूं।।\n\nये जमाना क्या कहेगा,\nन सोचता हूं।\nयूँ कहूं तो तेरी पूजा-भक्ति\nमैं कर रहा हूं।।\n\nसच कहूं तो तेरी यादों में,\nमैं बिखर रहा हूं।।\n\nहकीकत जानकर भी\nमैं अनजान बन रहा हूं।\nजानता हूं साथ है तू किसी के,\nइसे मैं झुठला रहा हूं।।\n\nये जमाना क्या कहेगा,\nन सोचता हूं।\nयूँ कहूं तो सब जानते हुए भी\nमैं तुझसे प्रेम कर रहा हूं।।\n\nसच कहूं तो तेरी यादों में,\nमैं बिखर रहा हूं।।\n\nजानता हूं मैं\nकि तेरा प्रेम ना मुझे मिल पाएगा।\nमैं कर लूं कितना भी प्रेम तुझे,\nतू “हां” न कह पाएगी।।\n\nये जमाना क्या कहेगा,\nन सोचता हूं।\nयूँ कहूं तो सब जानते हुए भी\nतेरा इंतज़ार कर रहा हूं।।\n\nसच कहूं तो तेरी यादों में,\nमैं बिखर रहा हूं।।"},
  ];
  const storageKey="rohan-poetry-favourites-v1";
  const getSaved=()=>{try{const value=JSON.parse(localStorage.getItem(storageKey)||"[]");return Array.isArray(value)?value.filter(id=>poems.some(p=>p.id===id)):[];}catch(_){return[];}};
  const setSaved=value=>{try{localStorage.setItem(storageKey,JSON.stringify(value));}catch(_){}};
  const saved=getSaved();
  const getPoem=id=>poems.find(p=>p.id===id);
  const canvasCard=(poem)=>{
    const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1350;
    const ctx=canvas.getContext("2d");if(!ctx)return;
    const W=canvas.width,H=canvas.height;
    // Layered illustrated midnight sky: generated locally, no remote images or requests.
    const sky=ctx.createLinearGradient(0,0,W,H);
    sky.addColorStop(0,"#080f20");sky.addColorStop(.52,"#172943");sky.addColorStop(1,"#513d3a");
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    const glow=ctx.createRadialGradient(790,350,20,790,350,620);
    glow.addColorStop(0,"rgba(222,177,111,.32)");glow.addColorStop(1,"rgba(222,177,111,0)");
    ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
    // Stars
    let seed=poem.id==="woman"?29:73;
    const random=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
    for(let i=0;i<105;i++){
      const x=65+random()*950,y=65+random()*760,r=1+random()*2.1;
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fillStyle="rgba(255,235,197,"+(.25+random()*.6)+")";ctx.fill();
    }
    // Crescent moon
    ctx.save();ctx.shadowColor="rgba(244,210,157,.55)";ctx.shadowBlur=35;
    ctx.beginPath();ctx.arc(835,270,76,0,Math.PI*2);ctx.fillStyle="#f0d8ad";ctx.fill();
    ctx.globalCompositeOperation="destination-out";
    ctx.beginPath();ctx.arc(870,238,70,0,Math.PI*2);ctx.fill();ctx.restore();
    // Distant layered mountain silhouettes
    const mountain=(y,color,shift)=>{
      ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(0,y+110);
      for(let x=0;x<=W;x+=90)ctx.lineTo(x,y+Math.sin((x+shift)/115)*46+Math.cos((x+shift)/67)*22);
      ctx.lineTo(W,H);ctx.closePath();ctx.fillStyle=color;ctx.fill();
    };
    mountain(770,"#101c2a",0);mountain(845,"#0b1522",60);
    const fade=ctx.createLinearGradient(0,650,0,1130);
    fade.addColorStop(0,"rgba(7,14,27,0)");fade.addColorStop(.35,"rgba(7,14,27,.72)");fade.addColorStop(1,"rgba(7,14,27,.97)");
    ctx.fillStyle=fade;ctx.fillRect(0,650,W,480);
    // Elegant double frame and corner details
    ctx.strokeStyle="rgba(224,190,137,.85)";ctx.lineWidth=2;ctx.strokeRect(42,42,W-84,H-84);
    ctx.strokeStyle="rgba(224,190,137,.32)";ctx.lineWidth=1;ctx.strokeRect(56,56,W-112,H-112);
    ctx.fillStyle="#e7c99a";ctx.textAlign="center";
    ctx.font="600 22px 'DM Sans',sans-serif";ctx.letterSpacing="5px";
    ctx.fillText("ROHAN PRATIHAST",W/2,130);
    ctx.font="16px 'DM Sans',sans-serif";ctx.letterSpacing="4px";
    ctx.fillStyle="rgba(239,220,188,.75)";ctx.fillText("POETRY  •  READ · FEEL · REFLECT",W/2,168);
    // Title wraps safely into available space.
    ctx.textAlign="center";ctx.fillStyle="#f5e6cc";ctx.letterSpacing="0px";
    let titleSize=58;let titleLines=[];
    const makeLines=(text,font,maxWidth)=>{
      ctx.font=font;const result=[];let line="";
      String(text).split(/\s+/).forEach(word=>{
        const test=line?line+" "+word:word;
        if(line&&ctx.measureText(test).width>maxWidth){result.push(line);line=word;}else line=test;
      });if(line)result.push(line);return result;
    };
    do{titleLines=makeLines(poem.title,"600 "+titleSize+"px 'Noto Serif Devanagari',serif",820);if(titleLines.length>2)titleSize-=3;}while(titleLines.length>2&&titleSize>36);
    ctx.font="600 "+titleSize+"px 'Noto Serif Devanagari',serif";
    let titleY=300;titleLines.forEach(line=>{ctx.fillText(line,W/2,titleY);titleY+=titleSize*1.45;});
    ctx.fillStyle="#dfbd87";ctx.font="18px 'DM Sans',sans-serif";ctx.letterSpacing="3px";
    ctx.fillText(String(poem.category||"HINDI POETRY").toUpperCase(),W/2,titleY+12);
    // Full poem, automatically wrapped and scaled to fit the available composition.
    const raw=String(poem.text||"").split("\n");
    let fontSize=34,blocks=[],lineHeight=48,totalHeight=0;
    const build=()=>{
      ctx.font=fontSize+"px 'Noto Serif Devanagari',serif";
      blocks=[];totalHeight=0;
      raw.forEach(paragraph=>{
        if(!paragraph.trim()){totalHeight+=fontSize*.55;blocks.push({gap:true});return;}
        const lines=makeLines(paragraph,""+fontSize+"px 'Noto Serif Devanagari',serif",850);
        blocks.push({lines});totalHeight+=lines.length*lineHeight+fontSize*.48;
      });
    };
    do{lineHeight=fontSize*1.58;build();if(totalHeight>670)fontSize-=2;}while(totalHeight>670&&fontSize>22);
    let y=Math.max(titleY+100,520)+(Math.max(0,700-totalHeight)/2);
    ctx.fillStyle="#fff8ed";ctx.font=fontSize+"px 'Noto Serif Devanagari',serif";
    ctx.shadowColor="rgba(0,0,0,.35)";ctx.shadowBlur=5;
    blocks.forEach(block=>{
      if(block.gap){y+=fontSize*.55;return;}
      block.lines.forEach(line=>{ctx.fillText(line,W/2,y);y+=lineHeight;});
      y+=fontSize*.48;
    });
    ctx.shadowBlur=0;
    ctx.fillStyle="rgba(231,201,154,.9)";ctx.fillRect(W/2-42,1182,84,2);
    ctx.fillStyle="#e7c99a";ctx.font="19px 'DM Sans',sans-serif";ctx.letterSpacing="3px";
    ctx.fillText("WORDS THAT STAY",W/2,1230);
    ctx.fillStyle="rgba(245,230,204,.65)";ctx.font="15px 'DM Sans',sans-serif";ctx.letterSpacing="1px";
    ctx.fillText("rohanpratihast.github.io/rohan-poems-site",W/2,1265);
    canvas.toBlob(blob=>{
      if(!blob)return;
      const url=URL.createObjectURL(blob);const a=document.createElement("a");
      a.href=url;a.download=poem.id+"-cinematic-poetry-card.png";
      document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1500);
    },"image/png");
  };
  function wrapText(ctx,text,x,y,maxWidth,lineHeight){const words=String(text).split(/\s+/);let line="";for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);line=word;y+=lineHeight;}else line=test;}if(line)ctx.fillText(line,x,y);}
  const renderSaved=()=>{
    const list=document.getElementById("saved-poems-list"),count=document.getElementById("saved-count");if(!list)return;
    const current=getSaved();if(count)count.textContent=current.length+" saved";list.replaceChildren();
    if(!current.length){const p=document.createElement("p");p.className="muted";p.textContent="किसी कविता पर ♥ दबाएँ, वह यहाँ दिखेगी।";list.append(p);return;}
    current.map(getPoem).filter(Boolean).forEach(poem=>{const a=document.createElement("a");a.href=poem.href;a.textContent=poem.title+" ↗";list.append(a);});
  };
  document.querySelectorAll(".poem-list-card").forEach(card=>{
    const href=card.querySelector('a[href^="poem-"]')?.getAttribute("href");
    const poem=poems.find(p=>p.href===href);if(!poem)return;
    const actions=document.createElement("div");actions.className="poem-card-actions";
    const fav=document.createElement("button");fav.type="button";fav.className="mini-action favourite-toggle";fav.dataset.poem=poem.id;fav.setAttribute("aria-label","Save "+poem.title);fav.textContent=getSaved().includes(poem.id)?"♥ Saved":"♡ Save";
    fav.addEventListener("click",()=>{const current=getSaved();const next=current.includes(poem.id)?current.filter(id=>id!==poem.id):[...current,poem.id];setSaved(next);fav.textContent=next.includes(poem.id)?"♥ Saved":"♡ Save";renderSaved();});
    const share=document.createElement("button");share.type="button";share.className="mini-action";share.textContent="Share card";share.addEventListener("click",()=>canvasCard(poem));
    actions.append(fav,share);card.append(actions);
  });
  document.querySelectorAll(".poem-reading").forEach(article=>{
    const title=article.querySelector("h1")?.textContent?.trim();const poem=poems.find(p=>p.title===title);if(!poem)return;
    const row=article.querySelector(".share-row");if(!row)return;
    const fav=document.createElement("button");fav.type="button";fav.className="button button-outline";fav.textContent=getSaved().includes(poem.id)?"♥ Saved":"♡ Save poem";
    fav.addEventListener("click",()=>{const current=getSaved();const next=current.includes(poem.id)?current.filter(id=>id!==poem.id):[...current,poem.id];setSaved(next);fav.textContent=next.includes(poem.id)?"♥ Saved":"♡ Save poem";});
    const card=document.createElement("button");card.type="button";card.className="button button-outline";card.textContent="Download poetry card";card.addEventListener("click",()=>canvasCard(poem));row.append(fav,card);
  });
  document.querySelectorAll(".mood-btn").forEach(button=>button.addEventListener("click",()=>{
    const filter=button.dataset.mood||"all";const target=document.querySelector('.filter-btn[data-filter="'+filter+'"]');if(target)target.click();
    document.querySelectorAll(".mood-btn").forEach(item=>item.classList.toggle("active",item===button));
  }));
  const dailyTitle=document.getElementById("daily-title");
  if(dailyTitle){
    const day=Math.floor(Date.now()/86400000);const poem=poems[day%poems.length];
    dailyTitle.textContent=poem.title;
    document.getElementById("daily-category").textContent=poem.category;
    document.getElementById("daily-excerpt").textContent=poem.excerpt;
    document.getElementById("daily-link").href=poem.href;
    const date=document.getElementById("daily-date");if(date)date.textContent=new Intl.DateTimeFormat("hi-IN",{day:"numeric",month:"long"}).format(new Date());
    const share=document.getElementById("daily-share");if(share)share.addEventListener("click",()=>canvasCard(poem));
  }
  renderSaved();
})();


/* Editorial features: quote of the day, recommendations and reader comments. */
(() => {
  "use strict";
  const bookPoems = [
    {title:"भारत को न बंटने देंगे",category:"देशभक्ति · राष्ट्रीय एकता",href:"poem-bharat-ekta.html",body:["कटें चाहे शीश हमारे,\nभारत को न बंटने देंगे।"]},
    {title:"ये भारत देश हमारा है",category:"देशभक्ति · Patriotism",href:"poem-bharat.html",body:["यह भारत देश हमारा है।"]},
    {title:"हे मातृभूमि, तू क्यों इतना सहती है?",category:"प्रकृति · पर्यावरण",href:"poem-matribhumi.html",body:["हे मातृभूमि, तू क्यों इतना सहती है?"]},
    {title:"जागो देशवासियों",category:"नागरिक जागरूकता · Civic Awareness",href:"poem-jago-deshwasiyon.html",body:["मैं आज भारत माता के पुत्रों से साथ मांगता हूँ।"]},
    {title:"स्वाभिमान",category:"आत्मसम्मान · Motivation",href:"poem-swabhimaan.html",body:["मिले मुझे कुछ मांग कर,\nऐसी भीख मुझे न चाहिए।"]},
    {title:"कर यकीन तू खुद पे",category:"प्रेरणा · Motivation",href:"poem-yakeen.html",body:["कर यकीन तू खुद पे…"]},
    {title:"क्या खूब होगी वो स्त्री",category:"नारी · जीवन",href:"poem-woman.html",body:["क्या खूब होगी वो स्त्री,\nजिसने अपना सब कुछ छोड़ तुझे चुना होगा।","अपने ख़्वाब छोड़,\nतेरे संग नया ख़्वाब बुना होगा।","उसने तेरे घर को सुंदरता से सँवारा होगा,\nऔर तेरे हर कठिन समय में साथ निभाया होगा।","त्याग की पराकाष्ठा है वो,\nउस पर ये सवाल करने का तुझे अधिकार नहीं।","ईश्वर भी जिसके समक्ष नतमस्तक हो,\nवो देवी है—वो केवल नारी नहीं, सच कहें तो जीवन है।"]},
    {title:"नास्तिक मैं",category:"विचार · जीवन",href:"poem-nastik.html",body:["नास्तिक मैं, खुदा की बातें करता हूं,\nतितलियाँ जीतने को, फूलों की बातें करता हूं,","जब अपनी मनवानी हो, आँखों में पानी रखता हूं,\nजब तक ध्येय पूरा न हो, वफ़ा की बातें करता हूं,","मतलबी दुनिया है, मैं भी मतलब से चलता हूं,\nयारों की महफ़िल में भी खंजर रखता हूं,","नास्तिक मैं, खुदा की बातें करता हूं।।"]}
  ];

  document.querySelectorAll(".poem-reading").forEach(article=>{
    const current=article.querySelector("h1")?.textContent?.trim();
    const other=bookPoems.find(poem=>poem.title!==current);
    if(!other||article.querySelector(".related-poems"))return;
    const section=document.createElement("section");
    section.className="related-poems";
    const eyebrow=document.createElement("span");eyebrow.className="section-kicker";eyebrow.textContent="Continue reading";
    const heading=document.createElement("h2");heading.textContent="You may also like";
    const link=document.createElement("a");link.className="related-poem-link";link.href=other.href;
    const name=document.createElement("strong");name.textContent=other.title;
    const detail=document.createElement("span");detail.textContent=other.category+" · Read poem ↗";
    link.append(name,detail);section.append(eyebrow,heading,link);
    article.parentElement.append(section);

    // Reader comments live in a GitHub issue thread; no third-party script or user data collection on the site.
    if(!article.parentElement.querySelector(".reader-comments")){
      const comments=document.createElement("section");
      comments.className="reader-comments";
      const label=document.createElement("span");label.className="section-kicker";label.textContent="Readers’ corner";
      const commentTitle=document.createElement("h2");commentTitle.textContent="Share your thoughts";
      const note=document.createElement("p");note.textContent="इस कविता पर अपनी राय, पसंदीदा पंक्ति या सुझाव साझा करें। सम्मानजनक भाषा रखें और निजी जानकारी पोस्ट न करें।";
      const actions=document.createElement("div");actions.className="reader-comment-actions";
      const add=document.createElement("a");add.className="button button-maroon";add.href="https://github.com/therohanpratihast-wq/rohan-poems-site/issues/1";add.target="_blank";add.rel="noopener noreferrer";add.textContent="Write a comment ↗";
      const view=document.createElement("a");view.className="reader-comments-link";view.href="https://github.com/therohanpratihast-wq/rohan-poems-site/issues/1";view.target="_blank";view.rel="noopener noreferrer";view.textContent="Read all reader comments";
      actions.append(add,view);comments.append(label,commentTitle,note,actions);
      article.parentElement.append(comments);
    }
  });

})();
