// Poetry library for /off-the-clock/poetry, copied from Haris's Notion "Poetry" page.
//
// How to add: one entry per block, blocks separated by a blank line.
//   @ Poet name | https://rekhta link | best | fav     <- header: every field is optional
//   Urdu misra 1
//   Urdu misra 2                                         <- every two lines make one sher
//   ~                                                    <- then the same lines in Roman Urdu
//   roman misra 1
// One sher = "Sher"; two or more = "Ghazal". Radeef, qafia and topics are worked out by the code.
// best = marked "Amazing / Outclass / Most favourite" in Notion; fav = "My personal favorites".

const raw = `
@ Ahmad Faraz | https://www.rekhta.org/ghazals/aankh-se-duur-na-ho-dil-se-utar-jaaegaa-ahmad-faraz-ghazals | fav
آنکھ سے دور نہ ہو دل سے اتر جائے گا
وقت کا کیا ہے گزرتا ہے گزر جائے گا
اتنا مانوس نہ ہو خلوتِ غم سے اپنی
تو کبھی خود کو بھی دیکھے گا تو ڈر جائے گا
ڈوبتے ڈوبتے کشتی کو اچھالا دے دوں
میں نہیں کوئی تو ساحل پہ اتر جائے گا
زندگی تیری عطا ہے تو یہ جانے والا
تیری بخشش تری دہلیز پہ دھر جائے گا
ضبط لازم ہے مگر دکھ ہے قیامت کا 'فراز'
ظالم اب کے بھی نہ روئے گا تو مر جائے گا
~
aankh se duur na ho dil se utar jaaega
vaqt ka kya hai guzarta hai guzar jaaega
itna maanus na ho khalvat-e-gham se apni
tu kabhi khud ko bhi dekhega to dar jaaega
doobte doobte kashti ko uchhaala de duun
main nahin koi to saahil pe utar jaaega
zindagi teri ata hai to ye jaane vaala
teri bakhshish tiri dahliz pe dhar jaaega
zabt laazim hai magar dukh hai qayamat ka 'faraz'
zaalim ab ke bhi na roega to mar jaaega

@ Ahmad Faraz | https://www.rekhta.org/ghazals/silsile-tod-gayaa-vo-sabhii-jaate-jaate-ahmad-faraz-ghazals | best
سلسلے توڑ گیا وہ سبھی جاتے جاتے
ورنہ اتنے تو مراسم تھے کہ آتے جاتے
شکوۂ ظلمت شب سے تو کہیں بہتر تھا
اپنے حصے کی کوئی شمع جلاتے جاتے
کتنا آساں تھا ترے ہجر میں مرنا جاناں
پھر بھی اک عمر لگی جان سے جاتے جاتے
جشن مقتل ہی نہ برپا ہوا ورنہ ہم بھی
پا بجولاں ہی سہی ناچتے گاتے جاتے
اس کی وہ جانے اسے پاس وفا تھا کہ نہ تھا
تم فرازؔ اپنی طرف سے تو نبھاتے جاتے
~
silsile tod gaya vo sabhi jaate jaate
varna itne to maraasim the ki aate jaate
shikva-e-zulmat-e-shab se to kahin behtar tha
apne hisse ki koi shama jalaate jaate
kitna aasaan tha tire hijr mein marna jaanaan
phir bhi ik umr lagi jaan se jaate jaate
jashn-e-maqtal hi na barpa hua varna ham bhi
paa-ba-jaulaan hi sahi naachte gaate jaate
us ki vo jaane use paas-e-vafa tha ki na tha
tum 'faraz' apni taraf se to nibhaate jaate

@ Hafeez Jalandhari | https://www.rekhta.org/couplets/ham-hii-men-thii-na-koii-baat-yaad-na-tum-ko-aa-sake-hafeez-jalandhari-couplets | best
ہم ہی میں تھی نہ کوئی بات یاد نہ تم کو آ سکے
تم نے ہمیں بھلا دیا ہم نہ تمہیں بھلا سکے
~
ham hī meñ thī na koī baat yaad na tum ko aa sake
tum ne hameñ bhulā diyā ham na tumheñ bhulā sake

@ Anwar Shuoor | https://www.rekhta.org/couplets/achchhaa-khaasaa-baithe-baithe-gum-ho-jaataa-huun-anwar-shuoor-couplets-1
اچھا خاصا بیٹھے بیٹھے گم ہو جاتا ہوں
اب میں اکثر میں نہیں رہتا تم ہو جاتا ہوں
~
achchhā ḳhāsā baiThe baiThe gum ho jaatā huuñ
ab maiñ aksar maiñ nahīñ rahtā tum ho jaatā huuñ

@ Akhtar Ansari | https://www.rekhta.org/couplets/yaad-e-maazii-azaab-hai-yaa-rab-akhtar-ansari-couplets-1
یاد ماضی عذاب ہے یا رب
چھین لے مجھ سے حافظہ میرا
~
yād-e-māzī 'azāb hai yā-rab
chhīn le mujh se hāfiza merā

@ Nasir Kazmi | https://www.rekhta.org/couplets/dil-dhadakne-kaa-sabab-yaad-aayaa-nasir-kazmi-couplets
دل دھڑکنے کا سبب یاد آیا
وہ تری یاد تھی اب یاد آیا
~
dil dhaḌakne kā sabab yaad aayā
vo tirī yaad thī ab yaad aayā

@ Gulzar | https://www.rekhta.org/couplets/aap-ke-baad-har-ghadii-ham-ne-gulzar-couplets
آپ کے بعد ہر گھڑی ہم نے
آپ کے ساتھ ہی گزاری ہے
~
aap ke baa'd har ghaḌī ham ne
aap ke saath hī guzārī hai

@ Hasrat Mohani | https://www.rekhta.org/couplets/nahiin-aatii-to-yaad-un-kii-mahiinon-tak-nahiin-aatii-hasrat-mohani-couplets
نہیں آتی تو یاد ان کی مہینوں تک نہیں آتی
مگر جب یاد آتے ہیں تو اکثر یاد آتے ہیں
~
nahīñ aatī to yaad un kī mahīnoñ tak nahīñ aatī
magar jab yaad aate haiñ to aksar yaad aate haiñ

@ Ahmad Faraz | https://www.rekhta.org/couplets/aaj-ik-aur-baras-biit-gayaa-us-ke-bagair-ahmad-faraz-couplets
آج اک اور برس بیت گیا اس کے بغیر
جس کے ہوتے ہوئے ہوتے تھے زمانے میرے
~
aaj ik aur baras biit gayā us ke baġhair
jis ke hote hue hote the zamāne mere

@ Faiz Ahmad Faiz | https://www.rekhta.org/couplets/tumhaarii-yaad-ke-jab-zakhm-bharne-lagte-hain-faiz-ahmad-faiz-couplets
تمہاری یاد کے جب زخم بھرنے لگتے ہیں
کسی بہانے تمہیں یاد کرنے لگتے ہیں
~
tumhārī yaad ke jab zaḳhm bharne lagte haiñ
kisī bahāne tumheñ yaad karne lagte haiñ

@ Jaleel Manikpuri | https://www.rekhta.org/couplets/tasadduq-is-karam-ke-main-kabhii-tanhaa-nahiin-rahtaa-jaleel-manikpuri-couplets
تصدق اس کرم کے میں کبھی تنہا نہیں رہتا
کہ جس دن تم نہیں آتے تمہاری یاد آتی ہے
~
tasadduq is karam ke maiñ kabhī tanhā nahīñ rahtā
ki jis din tum nahīñ aate tumhārī yaad aatī hai

@ Faiz Ahmad Faiz | https://www.rekhta.org/couplets/aap-kii-yaad-aatii-rahii-raat-bhar-faiz-ahmad-faiz-couplets
''آپ کی یاد آتی رہی رات بھر''
چاندنی دل دکھاتی رہی رات بھر
~
''aap kī yaad aatī rahī raat bhar''
chāñdnī dil dukhātī rahī raat bhar

@ Jaleel Manikpuri | https://www.rekhta.org/couplets/jaate-ho-khudaa-haafiz-haan-itnii-guzaarish-hai-jaleel-manikpuri-couplets-1-1
جاتے ہو خدا حافظ ہاں اتنی گزارش ہے
جب یاد ہم آ جائیں ملنے کی دعا کرنا
~
jaate ho ḳhudā-hāfiz haañ itnī guzārish hai
jab yaad ham aa jaa.eñ milne kī duā karnā

@ Momin Khan Momin | https://www.rekhta.org/couplets/vo-jo-ham-men-tum-men-qaraar-thaa-tumhen-yaad-ho-ki-na-yaad-ho-momin-khan-momin-couplets
وہ جو ہم میں تم میں قرار تھا تمہیں یاد ہو کہ نہ یاد ہو
وہی یعنی وعدہ نباہ کا تمہیں یاد ہو کہ نہ یاد ہو
~
vo jo ham meñ tum meñ qarār thā tumheñ yaad ho ki na yaad ho
vahī yaanī va.ada nibāh kā tumheñ yaad ho ki na yaad ho

@ Ahmad Faraz | https://www.rekhta.org/couplets/yaad-aaii-hai-to-phir-tuut-ke-yaad-aaii-hai-ahmad-faraz-couplets
یاد آئی ہے تو پھر ٹوٹ کے یاد آئی ہے
کوئی گزری ہوئی منزل کوئی بھولی ہوئی دوست
~
yaad aa.ī hai to phir TuuT ke yaad aa.ī hai
koī guzrī huī manzil koī bhūlī huī dost

@ Saqi Farooqi | https://www.rekhta.org/couplets/ik-yaad-kii-maujuudgii-sah-bhii-nahiin-sakte-saqi-faruqi-couplets
اک یاد کی موجودگی سہہ بھی نہیں سکتے
یہ بات کسی اور سے کہہ بھی نہیں سکتے
~
ik yaad kī maujūdgī sah bhī nahīñ sakte
ye baat kisī aur se kah bhī nahīñ sakte

@ Ahmad Nadeem Qasmi | https://www.rekhta.org/couplets/ik-safiina-hai-tirii-yaad-agar-ahmad-nadeem-qasmi-couplets
اک سفینہ ہے تری یاد اگر
اک سمندر ہے مری تنہائی
~
ik safīna hai tirī yaad agar
ik samundar hai mirī tanhā.ī

@ Ibn-e-Insha | https://www.rekhta.org/couplets/vo-raaten-chaand-ke-saath-gaiin-vo-baaten-chaand-ke-saath-gaiin-ibn-e-insha-couplets
وہ راتیں چاند کے ساتھ گئیں وہ باتیں چاند کے ساتھ گئیں
اب سکھ کے سپنے کیا دیکھیں جب دکھ کا سورج سر پر ہو
~
vo rāteñ chāñd ke saath ga.iiñ vo bāteñ chāñd ke saath ga.iiñ
ab sukh ke sapne kyā dekheñ jab dukh kā sūraj sar par ho

@ Mahshar Inayati | https://www.rekhta.org/couplets/un-kaa-gam-un-kaa-tasavvur-un-kii-yaad-mahshar-inayati-couplets
ان کا غم ان کا تصور ان کی یاد
کٹ رہی ہے زندگی آرام سے
~
un kā ġham un kā tasavvur un kī yaad
kaT rahī hai zindagī ārām se

@ Nasir Kazmi | https://www.rekhta.org/couplets/is-qadar-royaa-huun-terii-yaad-men-nasir-kazmi-couplets
اس قدر رویا ہوں تیری یاد میں
آئنے آنکھوں کے دھندلے ہو گئے
~
is qadar royā huuñ terī yaad meñ
ā.īne āñkhoñ ke dhundle ho ga.e

@ Akhtar Saeed Khan | https://www.rekhta.org/couplets/zindagii-kyaa-hue-vo-apne-zamaane-vaale-akhtar-saeed-khan-couplets
زندگی کیا ہوئے وہ اپنے زمانے والے
یاد آتے ہیں بہت دل کو دکھانے والے
~
zindagī kyā hue vo apne zamāne vaale
yaad aate haiñ bahut dil ko dukhāne vaale

@ Qateel Shifai | https://www.rekhta.org/couplets/ham-use-yaad-bahut-aaenge-qateel-shifai-couplets
ہم اسے یاد بہت آئیں گے
جب اسے بھی کوئی ٹھکرائے گا
~
ham use yaad bahut ā.eñge
jab use bhī koī Thukrā.egā

@ Ahmad Faraz | https://www.rekhta.org/couplets/kitne-naadaan-hain-tire-bhuulne-vaale-ki-tujhe-ahmad-faraz-couplets
کتنے ناداں ہیں ترے بھولنے والے کہ تجھے
یاد کرنے کے لیے عمر پڑی ہو جیسے
~
kitne nādāñ haiñ tire bhūlne vaale ki tujhe
yaad karne ke liye umr paḌī ho jaise

@ Sikandar Ali Wajd | https://www.rekhta.org/couplets/jaane-vaale-kabhii-nahiin-aate-sikandar-ali-wajd-couplets-1
جانے والے کبھی نہیں آتے
جانے والوں کی یاد آتی ہے
~
jaane vaale kabhī nahīñ aate
jaane vāloñ kī yaad aatī hai

@ Zeb Ghauri | https://www.rekhta.org/couplets/dil-hai-ki-tirii-yaad-se-khaalii-nahiin-rahtaa-zeb-ghauri-couplets
دل ہے کہ تری یاد سے خالی نہیں رہتا
شاید ہی کبھی میں نے تجھے یاد کیا ہو
~
dil hai ki tirī yaad se ḳhālī nahīñ rahtā
shāyad hī kabhī maiñ ne tujhe yaad kiyā ho

@ Josh Malsiani | https://www.rekhta.org/couplets/jis-ko-tum-bhuul-gae-yaad-kare-kaun-us-ko-josh-malsiyani-couplets
جس کو تم بھول گئے یاد کرے کون اس کو
جس کو تم یاد ہو وہ اور کسے یاد کرے
~
jis ko tum bhuul ga.e yaad kare kaun us ko
jis ko tum yaad ho vo aur kise yaad kare

@ Qateel Shifai | https://www.rekhta.org/couplets/thak-gayaa-main-karte-karte-yaad-tujh-ko-qateel-shifai-couplets
تھک گیا میں کرتے کرتے یاد تجھ کو
اب تجھے میں یاد آنا چاہتا ہوں
~
thak gayā maiñ karte karte yaad tujh ko
ab tujhe maiñ yaad aanā chāhtā huuñ

@ Iqbal Ashhar | https://www.rekhta.org/couplets/aaj-phir-niind-ko-aankhon-se-bichhadte-dekhaa-iqbal-ashhar-couplets
آج پھر نیند کو آنکھوں سے بچھڑتے دیکھا
آج پھر یاد کوئی چوٹ پرانی آئی
~
aaj phir niiñd ko āñkhoñ se bichhaḌte dekhā
aaj phir yaad koī choT purānī aa.ī

@ Iftikhar Mughal | https://www.rekhta.org/couplets/kisii-sabab-se-agar-boltaa-nahiin-huun-main-iftikhar-mughal-couplets
کسی سبب سے اگر بولتا نہیں ہوں میں
تو یوں نہیں کہ تجھے سوچتا نہیں ہوں میں
~
kisī sabab se agar boltā nahīñ huuñ maiñ
to yuuñ nahīñ ki tujhe sochtā nahīñ huuñ maiñ

@ Imam Bakhsh Nasikh | https://www.rekhta.org/couplets/vo-nahiin-bhuultaa-jahaan-jaauun-imam-bakhsh-nasikh-couplets
وہ نہیں بھولتا جہاں جاؤں
ہائے میں کیا کروں کہاں جاؤں
~
vo nahīñ bhūltā jahāñ jā.ūñ
haa.e maiñ kyā karūñ kahāñ jā.ūñ

@ Khumar Barabankavi | https://www.rekhta.org/couplets/sunaa-hai-hamen-vo-bhulaane-lage-hain-khumar-barabankavi-couplets
سنا ہے ہمیں وہ بھلانے لگے ہیں
تو کیا ہم انہیں یاد آنے لگے ہیں
~
sunā hai hameñ vo bhulāne lage haiñ
to kyā ham unheñ yaad aane lage haiñ

@ Nasir Kazmi | https://www.rekhta.org/couplets/zaraa-sii-baat-sahii-teraa-yaad-aa-jaanaa-nasir-kazmi-couplets
ذرا سی بات سہی تیرا یاد آ جانا
ذرا سی بات بہت دیر تک رلاتی تھی
~
zarā sī baat sahī terā yaad aa jaanā
zarā sī baat bahut der tak rulātī thī

@ Nida Fazli | https://www.rekhta.org/couplets/tum-se-chhut-kar-bhii-tumhen-bhuulnaa-aasaan-na-thaa-nida-fazli-couplets
تم سے چھٹ کر بھی تمہیں بھولنا آسان نہ تھا
تم کو ہی یاد کیا تم کو بھلانے کے لیے
~
tum se chhuT kar bhī tumheñ bhūlnā āsān na thā
tum ko hī yaad kiyā tum ko bhulāne ke liye

@ Firaq Gorakhpuri | https://www.rekhta.org/couplets/ab-to-un-kii-yaad-bhii-aatii-nahiin-firaq-gorakhpuri-couplets
اب تو ان کی یاد بھی آتی نہیں
کتنی تنہا ہو گئیں تنہائیاں
~
ab to un kī yaad bhī aatī nahīñ
kitnī tanhā ho ga.iiñ tanhā.iyāñ

@ Shakeel Badayuni | https://www.rekhta.org/couplets/un-kaa-zikr-un-kii-tamannaa-un-kii-yaad-shakeel-badayuni-3-couplets
ان کا ذکر ان کی تمنا ان کی یاد
وقت کتنا قیمتی ہے آج کل
~
un kā zikr un kī tamannā un kī yaad
vaqt kitnā qīmtī hai aaj kal

@ Meer Taqi Meer | https://www.rekhta.org/couplets/yaad-us-kii-itnii-khuub-nahiin-miir-baaz-aa-mir-taqi-mir-couplets
یاد اس کی اتنی خوب نہیں میرؔ باز آ
نادان پھر وہ جی سے بھلایا نہ جائے گا
~
yaad us kī itnī ḳhuub nahīñ 'mīr' baaz aa
nādān phir vo jī se bhulāyā na jā.egā

@ Ahmad Faraz | https://www.rekhta.org/couplets/is-zindagii-men-itnii-faraagat-kise-nasiib-ahmad-faraz-couplets
اس زندگی میں اتنی فراغت کسے نصیب
اتنا نہ یاد آ کہ تجھے بھول جائیں ہم
~
is zindagī meñ itnī farāġhat kise nasīb
itnā na yaad aa ki tujhe bhuul jaa.eñ ham

@ Jamal Ehsani | https://www.rekhta.org/couplets/yaad-rakhnaa-hii-mohabbat-men-nahiin-hai-sab-kuchh-jamal-ehsani-couplets
یاد رکھنا ہی محبت میں نہیں ہے سب کچھ
بھول جانا بھی بڑی بات ہوا کرتی ہے
~
yaad rakhnā hī mohabbat meñ nahīñ hai sab kuchh
bhuul jaanā bhī baḌī baat huā kartī hai

@ Bahadur Shah Zafar | https://www.rekhta.org/couplets/tum-ne-kiyaa-na-yaad-kabhii-bhuul-kar-hamen-bahadur-shah-zafar-couplets
تم نے کیا نہ یاد کبھی بھول کر ہمیں
ہم نے تمہاری یاد میں سب کچھ بھلا دیا
~
tum ne kiyā na yaad kabhī bhuul kar hameñ
ham ne tumhārī yaad meñ sab kuchh bhulā diyā

@ Shaikh Ibrahim Zauq | https://www.rekhta.org/couplets/tum-bhuul-kar-bhii-yaad-nahiin-karte-ho-kabhii-shaikh-ibrahim-zauq-couplets
تم بھول کر بھی یاد نہیں کرتے ہو کبھی
ہم تو تمہاری یاد میں سب کچھ بھلا چکے
~
tum bhuul kar bhī yaad nahīñ karte ho kabhī
ham to tumhārī yaad meñ sab kuchh bhulā chuke

@ Nasir Kazmi | https://www.rekhta.org/couplets/vo-koii-dost-thaa-achchhe-dinon-kaa-nasir-kazmi-couplets
وہ کوئی دوست تھا اچھے دنوں کا
جو پچھلی رات سے یاد آ رہا ہے
~
vo koī dost thā achchhe dinoñ kā
jo pichhlī raat se yaad aa rahā hai

@ Khumar Barabankavi | https://www.rekhta.org/couplets/vahii-phir-mujhe-yaad-aane-lage-hain-khumar-barabankavi-couplets
وہی پھر مجھے یاد آنے لگے ہیں
جنہیں بھولنے میں زمانے لگے ہیں
~
vahī phir mujhe yaad aane lage haiñ
jinheñ bhūlne meñ zamāne lage haiñ

@ Firaq Gorakhpuri | https://www.rekhta.org/couplets/garaz-ki-kaat-diye-zindagii-ke-din-ai-dost-firaq-gorakhpuri-couplets-1
غرض کہ کاٹ دیے زندگی کے دن اے دوست
وہ تیری یاد میں ہوں یا تجھے بھلانے میں
~
ġharaz ki kaaT diye zindagī ke din ai dost
vo terī yaad meñ hoñ yā tujhe bhulāne meñ

@
دنیا سے دور ہو گیا دیں کا نہیں رہا
اس آگہی سے میں تو کہیں کا نہیں رہا
رگ رگ میں ہے موجزن مرے خوں کے ساتھ ساتھ
اب رنج صرف قلب حزیں کا نہیں رہا
دیوار و در سے ایسے ٹپکتی ہے بے دلی
جیسے مکان اپنے مکیں کا نہیں رہا
تو وہ مہک جو اپنی فضا سے بچھڑ گئی
میں وہ شجر جو اپنی زمیں کا نہیں رہا
سارا وجود محو عبادت ہے سر بسر
سجدہ مرا کبھی جبیں کا نہیں رہا
میرا خدا ازل سے ہے سینوں میں جاگزیں
وہ تو کبھی بھی عرش بریں کا نہیں رہا
~
Dunya say dour ho gaya deen ka nahi raha
is aa'gahi say mai tou kahi ka nahi rahaa
rag rag mai hai moujazan meray khoon k sath sath
ab ran'j sirf kal'b e ha zee ka nahi raha
deevar o dar say aisay tapak'ti hai bay dili
jaisay makan apnay makeen ka nahi raha
tu vo mahak jo apni fiza say bichar gai
mai vo chajar jo apni zamee ka nahi raha
sara vajood mah'vay ibadat hai sar ba sar
sajda mera kabhi jabee ka nahi raha
mera khuda azal say hai seenoo mai ja guzii
vo to kabhi bhi arshay baree ka nahi raha

@ Shahzad Ahmad | https://www.rekhta.org/couplets/hazaar-chehre-hain-maujuud-aadmii-gaaeb-shahzad-ahmad-couplets
ہزار چہرے ہیں موجود آدمی غائب
یہ کس خرابے میں دنیا نے لا کے چھوڑ دیا
میں جا چکا ہوں مرے واسطے اداس نہ ہو
میں وہ ہوں تو نے جسے مسکرا کے چھوڑ دیا
کسی نے یہ نہ بتایا کہ فاصلہ کیا ہے
ہر ایک نے مجھے رستہ دکھا کے چھوڑ دیا
ہمارے دل میں ہے کیا جھانک کر نہ دیکھ سکے
خود اپنی ذات سے پردہ اٹھا کے چھوڑ دیا
وہ تیرا روگ بھی ہے اور ترا علاج بھی ہے
اسی کو ڈھونڈ جسے تنگ آ کے چھوڑ دیا
وہ انجمن میں ملا بھی تو اس نے بات نہ کی
کبھی کبھی کوئی جملہ چھپا کے چھوڑ دیا
~
hazaar chehre hain maujood aadmi ghaayab
ye kis kharaabe mein duniya ne la ke chhod diya
main ja chuka hoon mire vaaste udaas na ho
main vo hoon tu ne jise muskura ke chhod diya
kisi ne ye na bataaya ki faasla kya hai
har ek ne mujhe rasta dikha ke chhod diya
hamaare dil mein hai kya jhaank kar na dekh sake
khud apni zaat se parda utha ke chhod diya
vo tera rog bhi hai aur tira ilaaj bhi hai
usi ko dhoondh jise tang aa ke chhod diya
vo anjuman mein mila bhi to us ne baat na ki
kabhi kabhi koi jumla chhupa ke chhod diya

@ Iqbal Sajid | https://www.rekhta.org/ghazals/sang-dil-huun-is-qadar-aankhen-bhigo-saktaa-nahiin-iqbal-sajid-ghazals
جس نے سمجھا ہو ہمیشہ دوستی کو کاروبار
دوستو وہ تو کسی کا دوست ہو سکتا نہیں
یاد کے شعلوں پہ جلتا ہے اگر میرا بدن
اوڑھ کر پھولوں کی چادر تو بھی سو سکتا نہیں
ایک دو دکھ ہوں تو پھر ان سے کروں جی بھر کے پیار
سب کو سینے سے لگا لوں یہ تو ہو سکتا نہیں
~
jis ne samjha ho hamesha dosti ko kaarobaar
dosto vo to kisi ka dost ho sakta nahin
yaad ke sholon pe jalta hai agar mera badan
odh kar phoolon ki chaadar tu bhi so sakta nahin
ek do dukh hon to phir un se karun ji bhar ke pyaar
sab ko seene se laga loon ye to ho sakta nahin

@ Hafeez Jaunpuri | https://www.rekhta.org/couplets/aadmii-kaa-aadmii-har-haal-men-hamdard-ho-hafeez-jaunpuri-couplets
آدمی کا آدمی ہر حال میں ہمدرد ہو
اک توجہ چاہئے انساں کو انساں کی طرف
~
aadmi ka aadmi har haal mein hamdard ho
ik tavajjoh chaahiye insaan ko insaan ki taraf

@ Aasi Karnali | https://www.rekhta.org/couplets/main-aakhir-aadmii-huun-koii-lagzish-ho-hii-jaatii-hai-aasi-karnali-couplets | best
میں آخر آدمی ہوں کوئی لغزش ہو ہی جاتی ہے
مگر اک وصف ہے مجھ میں دل آزاری نہیں کرتا
مرے بچے تجھے اتنا توکل راس آ جائے
کہ سر پر امتحاں ہے اور تیاری نہیں کرتا
~
main aakhir aadmi hoon koi laghzish ho hi jaati hai
magar ik vasf hai mujh mein dil-aazaari nahin karta
mire bachche tujhe itna tavakkul raas aa jaaye
ki sar par imtihaan hai aur taiyaari nahin karta

@ Anis Moin | https://www.rekhta.org/couplets/na-jaane-baahar-bhii-kitne-aaseb-muntazir-hon-aanis-moin-couplets
نہ جانے باہر بھی کتنے آسیب منتظر ہوں
ابھی میں اندر کے آدمی سے ڈرا ہوا ہوں
~
na jaane baahar bhi kitne aaseb muntazir hon
abhi main andar ke aadmi se dara hua hoon

@ Nida Fazli | https://www.rekhta.org/couplets/khush-haal-ghar-shariif-tabiiat-sabhii-kaa-dost-nida-fazli-couplets
خوش حال گھر شریف طبیعت سبھی کا دوست
وہ شخص تھا زیادہ مگر آدمی تھا کم
~
khush-haal ghar shareef tabiat sabhi ka dost
vo shakhs tha zyaada magar aadmi tha kam

@ Hosh Jaunpuri | https://www.rekhta.org/couplets/khudaa-badal-na-sakaa-aadmii-ko-aaj-bhii-hosh-asghar-mehdi-hosh-couplets | best
خدا بدل نہ سکا آدمی کو آج بھی ہوشؔ
اور اب تک آدمی نے سیکڑوں خدا بدلے
~
khuda badal na saka aadmi ko aaj bhi 'hosh'
aur ab tak aadmi ne saikdon khuda badle

@ Shivendra Singh | https://www.rekhta.org/ghazals/ham-ko-tum-ko-sab-se-pahle-darmiyaan-rakkhaa-gayaa-shivendra-singh-ghazals
ہم کو تم کو سب سے پہلے درمیاں رکھا گیا
پھر کہیں جا کر زمیں پر آسماں رکھا گیا
یعنی اول تم ہماری نیو میں رکھے گئے
یعنی اس بنیاد پر سارا جہاں رکھا گیا
کل ملا کر بس اسی اک بات کا دکھ ہے ہمیں
ہم یہاں کے تھے ہی کب ہم کو یہاں رکھا گیا
~
ham ko tum ko sab se pehle darmiyaan rakha gaya
phir kahin ja kar zameen par aasmaan rakha gaya
yaani avval tum hamaari neev mein rakkhe gaye
yaani is buniyaad par saara jahaan rakha gaya
kul mila kar bas isi ik baat ka dukh hai hamein
ham yahaan ke the hi kab ham ko yahaan rakha gaya

@ Khushbir Singh Shaad | https://www.rekhta.org/ghazals/vahshaten-bhii-kitnii-hain-aagahii-ke-paikar-men-khushbir-singh-shaad-ghazals
روپ رنگ ملتا ہے خد و خال ملتے ہیں
آدمی نہیں ملتا آدمی کے پیکر میں
کیا بتائیں ہم دل پر شادؔ کیا گزرتی ہے
غم چھپانا پڑتا ہے جب خوشی کے پیکر میں
~
roop rang milta hai khad-o-khaal milte hain
aadmi nahin milta aadmi ke paikar mein
kya bataayen ham dil par 'shaad' kya guzarti hai
gham chhupaana padta hai jab khushi ke paikar mein

@ Shaukat Pardesi | https://www.rekhta.org/couplets/husn-e-ikhlaas-hii-nahiin-varna-shaukat-pardesi-couplets
حسن اخلاص ہی نہیں ورنہ
آدمی آدمی تو آج بھی ہے
~
husn-e-ikhlaas hi nahin varna
aadmi aadmi to aaj bhi hai

@ Tahir Faraz | https://www.rekhta.org/ghazals/aadmii-huun-vasf-e-paigambar-na-maang-tahir-faraz-ghazals
آدمی ہوں وصف پیغمبر نہ مانگ
مجھ سے میرے دوست میرا سر نہ مانگ
~
aadmi hoon vasf-e-paighambar na maang
mujh se mere dost mera sar na maang

@ Rais Farogh | https://www.rekhta.org/couplets/meraa-bhii-ek-baap-thaa-achchhaa-saa-ek-baap-rais-farogh-couplets
میرا بھی ایک باپ تھا اچھا سا ایک باپ
وہ جس جگہ پہنچ کے مرا تھا وہیں ہوں میں
~
mera bhi ek baap tha achchha sa ek baap
vo jis jagah pahunch ke mara tha vahin hoon main

@ Tauheed Zeb | https://www.rekhta.org/couplets/rukh-e-aalam-ko-pesh-o-pas-na-kar-den-ye-junuun-pesha-tauheed-zeb-couplets-1
رخ عالم کو پیش و پس نہ کر دیں یہ جنوں پیشہ
خدا نے آدمی کو وقفے وقفے سے پکارا ہے
~
rukh-e-aalam ko pesh-o-pas na kar den ye junoon-pesha
khuda ne aadmi ko vaqfe vaqfe se pukaara hai

@ Mirza Ghalib | https://www.rekhta.org/ghazals/bas-ki-dushvaar-hai-har-kaam-kaa-aasaan-honaa-mirza-ghalib-ghazals
بسکہ دشوار ہے ہر کام کا آساں ہونا
آدمی کو بھی میسر نہیں انساں ہونا
وائے دیوانگی شوق کہ ہر دم مجھ کو
آپ جانا ادھر اور آپ ہی حیراں ہونا
کی مرے قتل کے بعد اس نے جفا سے توبہ
ہائے اس زود پشیماں کا پشیماں ہونا
حیف اس چار گرہ کپڑے کی قسمت غالبؔ
جس کی قسمت میں ہو عاشق کا گریباں ہونا
~
baski dushvaar hai har kaam ka aasaan hona
aadmi ko bhi mayassar nahin insaan hona
vaa-e-divaangi-e-shauq ki har dam mujh ko
aap jaana udhar aur aap hi hairaan hona
ki mire qatl ke baad us ne jafa se tauba
haae us zood-pashemaan ka pashemaan hona
haif us chaar girah kapde ki qismat 'ghalib'
jis ki qismat mein ho aashiq ka garebaan hona

@ Mirza Ghalib | https://www.rekhta.org/couplets/ham-ne-maanaa-ki-tagaaful-na-karoge-lekin-mirza-ghalib-couplets | best
ہم نے مانا کہ تغافل نہ کرو گے لیکن
خاک ہو جائیں گے ہم تم کو خبر ہوتے تک
~
ham ne maana ki taghaful na karoge lekin
khaak ho jaayenge ham tum ko khabar hote tak

@ Kavish Kamal | https://www.rekhta.org/ghazals/kyon-banaa-barq-e-sho-la-sharar-aadmii-kavish-kamal-ghazals
بے ہنر لوگ ہیں منظر عام پر
اور گوشہ نشیں با ہنر آدمی
پہلے رکھتا تھا سینے میں خوف خدا
آج رکھتا ہے دنیا کا ڈر آدمی
گرد میرے سبھی با ہنر لوگ ہیں
میں ہی کاوشؔ ہوں اک بے ہنر آدمی
~
be-hunar log hain manzar-e-aam par
aur gosha-nasheen baa-hunar aadmi
pehle rakhta tha seene mein khauf-e-khuda
aaj rakhta hai duniya ka dar aadmi
gird mere sabhi baa-hunar log hain
main hi 'kaavish' hoon ik be-hunar aadmi

@ Firaq Gorakhpuri | https://www.rekhta.org/ghazals/sar-men-saudaa-bhii-nahiin-dil-men-tamannaa-bhii-nahiin-firaq-gorakhpuri-ghazals
ایک مدت سے تری یاد بھی آئی نہ ہمیں
اور ہم بھول گئے ہوں تجھے ایسا بھی نہیں
یہ بھی سچ ہے کہ محبت پہ نہیں میں مجبور
یہ بھی سچ ہے کہ ترا حسن کچھ ایسا بھی نہیں
یوں تو ہنگامے اٹھاتے نہیں دیوانۂ عشق
مگر اے دوست کچھ ایسوں کا ٹھکانا بھی نہیں
فطرت حسن تو معلوم ہے تجھ کو ہمدم
چارہ ہی کیا ہے بجز صبر سو ہوتا بھی نہیں
منہ سے ہم اپنے برا تو نہیں کہتے کہ فراقؔ
ہے ترا دوست مگر آدمی اچھا بھی نہیں
~
ek muddat se tiri yaad bhi aai na hamein
aur ham bhool gaye hon tujhe aisa bhi nahin
ye bhi sach hai ki mohabbat pe nahin main majboor
ye bhi sach hai ki tira husn kuchh aisa bhi nahin
yun to hangaame uthaate nahin divaana-e-ishq
magar ai dost kuchh aison ka thikaana bhi nahin
fitrat-e-husn to maaloom hai tujh ko hamdam
chaara hi kya hai bajuz sabr so hota bhi nahin
munh se ham apne bura to nahin kehte ki 'firaq'
hai tira dost magar aadmi achchha bhi nahin

@ Gulzar | https://www.rekhta.org/couplets/vaqt-rahtaa-nahiin-kahiin-tik-kar-gulzar-couplets
وقت رہتا نہیں کہیں ٹک کر
عادت اس کی بھی آدمی سی ہے
~
vaqt rehta nahin kahin tik kar
aadat is ki bhi aadmi si hai

@ Sahba Akhtar | https://www.rekhta.org/couplets/agar-shuuur-na-ho-to-bahisht-hai-duniyaa-sahba-akhtar-couplets
اگر شعور نہ ہو تو بہشت ہے دنیا
بڑے عذاب میں گزری ہے آگہی کے ساتھ
~
agar shaoor na ho to bahisht hai duniya
bade azaab mein guzri hai aagahi ke saath

@ Gulzar Dehlvi | https://www.rekhta.org/ghazals/umr-jo-be-khudii-men-guzrii-hai-gulzar-dehlvi-ghazals
عمر جو بے خودی میں گزری ہے
بس وہی آگہی میں گزری ہے
آسرا ان کی رہبری ٹھہری
جن کی خود رہزنی میں گزری ہے
~
umr jo be-khudi mein guzri hai
bas vahi aagahi mein guzri hai
aasra un ki rahbari thehri
jin ki khud rahzani mein guzri hai

@ Javed Akhtar | https://www.rekhta.org/ghazals/na-khushii-de-to-kuchh-dilaasa-de-javed-akhtar-ghazals
نہ خوشی دے تو کچھ دلاسہ دے
دوست جیسے ہو مجھ کو بہلا دے
~
na khushi de to kuchh dilaasa de
dost jaise ho mujh ko behla de

@ Jamal Ehsani | https://www.rekhta.org/ghazals/charaag-saamne-vaale-makaan-men-bhii-na-thaa-jamal-ehsani-ghazals
ہوا نہ جانے کہاں لے گئی وہ تیر کہ جو
نشانے پر بھی نہ تھا اور کمان میں بھی نہ تھا
جمالؔ پہلی شناسائی کا وہ اک لمحہ
اسے بھی یاد نہ تھا میرے دھیان میں بھی نہ تھا
~
hava na jaane kahaan le gayi vo teer ki jo
nishaane par bhi na tha aur kamaan mein bhi na tha
'jamal' pehli shanasaai ka vo ik lamha
use bhi yaad na tha mere dhyaan mein bhi na tha

@ Sada Ambalvi | https://www.rekhta.org/ghazals/tabii-at-rafta-rafta-khuugar-e-gam-hotii-jaatii-hai-sada-ambalvi-ghazals | best
تجھے ہے فکر میری مجھ سے بڑھ کر اے مرے مولا
مجھے درکار ہے جو شے فراہم ہوتی جاتی ہے
اٹھی کیا اک نگاہ لطف پھر اپنی طرف یارو
کہ ہر ٹوٹی ہوئی امید قائم ہوتی جاتی ہے
بڑا گھاٹے کا سودا ہے صداؔ یہ سانس لینا بھی
بڑھے ہے عمر جیوں جیوں زندگی کم ہوتی جاتی ہے
~
tujhe hai fikr meri mujh se badh kar ai mire maula
mujhe darkaar hai jo shai faraaham hoti jaati hai
uthi kya ik nigaah-e-lutf phir apni taraf yaaro
ki har tooti hui ummeed qaayam hoti jaati hai
bada ghaate ka sauda hai 'sada' ye saans lena bhi
badhe hai umr jyon jyon zindagi kam hoti jaati hai

@ Irfan Sattar | https://www.rekhta.org/ghazals/shaguftagii-se-gae-dil-giraftagii-se-gae-irfan-sattar-ghazals
خدا کرے نہ کبھی مل سکے دوام وصال
جئیں گے خاک اگر تیرے خواب ہی سے گئے
ہے یہ بھی خوف ہمیں بے توجہی سے سوا
کہ جس نظر سے توقع ہے گر اسی سے گئے
مقام کس کا کہاں ہے، بلند کس سے ہے کون؟
میاں یہ فکر کرو گے تو شاعری سے گئے
گلی تھی صحن کا حصہ ہمارے بچپن میں
مکاں بڑے ہوئے لیکن کشادگی سے گئے
یہ تیز روشنی راتوں کا حسن کھا گئی ہے
تمہارے شہر میں ہم اپنی چاندنی سے گئے
فقیہ شہر کی ہر بات مان لو چپ چاپ
اگر سوال اٹھایا، تو زندگی سے گئے
نہ پوچھئے کہ وہ کس کرب سے گزرتے ہیں
جو آگہی کے سبب عیش بندگی سے گئے
~
khuda kare na kabhi mil sake davaam-e-visaal
jiyenge khaak agar tere khvaab hi se gaye
hai ye bhi khauf hamein be-tavajjohi se siva
ki jis nazar se tavaqqo hai gar usi se gaye
maqaam kis ka kahaan hai, buland kis se hai kaun?
miyaan ye fikr karoge to shaayari se gaye
gali thi sehn ka hissa hamaare bachpan mein
makaan bade hue lekin kushaadgi se gaye
ye tez raushni raaton ka husn kha gayi hai
tumhaare shehar mein ham apni chaandni se gaye
faqeeh-e-shehr ki har baat maan lo chup-chaap
agar savaal uthaaya, to zindagi se gaye
na poochhiye ki vo kis karb se guzarte hain
jo aagahi ke sabab aish-e-bandagi se gaye

@ Matin Niazi | https://www.rekhta.org/ghazals/yahii-justujuu-kaa-kamaal-hai-yahii-aagahii-kii-talaash-hai-matin-niazi-ghazals
وہ مسرتوں کا ہجوم کیا جو طواف عشق و طرب کرے
وہ خوشی جو اوروں کو دے سکوں مجھے اس خوشی کی تلاش ہے
یہ جو پستیاں ہیں عروج کی یہ تباہیاں جو ہیں ذہن کی
کوئی راہ بر ہے تو آئے پھر انہیں رہبری کی تلاش ہے
~
vo masarraton ka hujoom kya jo tavaaf-e-ishq-o-tarab kare
vo khushi jo auron ko de sakun mujhe us khushi ki talaash hai
ye jo pastiyaan hain urooj ki ye tabaahiyaan jo hain zehn ki
koi raahbar hai to aaye phir unhen rahbari ki talaash hai

@ Zaki Kakorvi | https://www.rekhta.org/ghazals/tire-naaz-o-adaa-ko-tere-diivaane-samajhte-hain-zaki-kakorvi-ghazals
ترے ناز و ادا کو تیرے دیوانے سمجھتے ہیں
حقیقت شمع کی کیا ہے یہ پروانے سمجھتے ہیں
جنوں کے کیف و کم سے آگہی تجھ کو نہیں ناصح
گزرتی ہے جو دیوانوں پہ دیوانے سمجھتے ہیں
تری مخمور آنکھوں کو کوئی کچھ بھی کہے لیکن
ہم ان کو ساقیٔ دوراں کے پیمانے سمجھتے ہیں
نہ کچھ اہل جنوں سمجھے نہ کچھ اہل خرد سمجھے
رموز زندگی کچھ پھر بھی مستانے سمجھتے ہیں
ذکیؔ اپنوں نے تو ہم کو ہمیشہ ہی ستایا ہے
حقیقت کچھ ہماری پھر بھی بے گانے سمجھتے ہیں
~
tire naaz-o-ada ko tere divaane samajhte hain
haqeeqat shama ki kya hai ye parvaane samajhte hain
junoon ke kaif-o-kam se aagahi tujh ko nahin naaseh
guzarti hai jo divaanon pe divaane samajhte hain
tiri makhmoor aankhon ko koi kuchh bhi kahe lekin
ham un ko saaqi-e-dauraan ke paimaane samajhte hain
na kuchh ahl-e-junoon samjhe na kuchh ahl-e-khirad samjhe
rumooz-e-zindagi kuchh phir bhi mastaane samajhte hain
'zaki' apnon ne to ham ko hamesha hi sataaya hai
haqeeqat kuchh hamaari phir bhi begaane samajhte hain

@ Mumtaz Mirza | https://www.rekhta.org/ghazals/phuul-jab-koii-bikhartaa-hai-to-hans-dete-hain-mumtaz-mirza-ghazals
پھول جب کوئی بکھرتا ہے تو ہنس دیتے ہیں
درد جب حد سے گزرتا ہے تو ہنس دیتے ہیں
پردۂ ذہن پہ ماضی کے جھروکوں سے کبھی
ایک چہرہ سا ابھرتا ہے تو ہنس دیتے ہیں
صبح تک جلنا پگھلنا ہے ہماری قسمت
رنگ شب یوں جو نکھرتا ہے تو ہنس دیتے ہیں
آگہی بھولنے دیتی نہیں ہستی کا مآل
ٹوٹ کے خواب بکھرتا ہے تو ہنس دیتے ہیں
زندگی جہد مسلسل ہے ہراساں کیوں ہو
ولولہ جب کوئی مرتا ہے تو ہنس دیتے ہیں
~
phool jab koi bikharta hai to hans dete hain
dard jab had se guzarta hai to hans dete hain
parda-e-zehn pe maazi ke jharokon se kabhi
ek chehra sa ubharta hai to hans dete hain
subh tak jalna pighalna hai hamaari qismat
rang-e-shab yun jo nikharta hai to hans dete hain
aagahi bhoolne deti nahin hasti ka maal
toot ke khvaab bikharta hai to hans dete hain
zindagi jahd-e-musalsal hai haraasaan kyun ho
valvala jab koi marta hai to hans dete hain

@ Qasim Yaqub | https://www.rekhta.org/ghazals/dast-e-hunar-jhatakte-hii-zaaea-hunar-gayaa-qasim-yaqub-ghazals
کیا ہو سکے حساب کہ جب آگہی کہے
اب تک تو رائیگانی میں سارا سفر گیا
دست ہنر جھٹکتے ہی ضائع ہنر گیا
چارہ گری نہیں رہی جب چارہ گر گیا
ہستی سے مل گیا مجھے کچھ نیستی کا فہم
صحرا وہاں ملا جہاں دریا اتر گیا
~
kya ho sake hisaab ki jab aagahi kahe
ab tak to raayegaani mein saara safar gaya
dast-e-hunar jhatakte hi zaaya hunar gaya
chaara-gari nahin rahi jab chaara-gar gaya
hasti se mil gaya mujhe kuchh nesti ka fahm
sehra vahaan mila jahaan dariya utar gaya

@ Azhar Inayati | https://www.rekhta.org/ghazals/ye-kyaa-ki-rang-haathon-se-apne-chhudaaen-ham-azhar-inayati-ghazals
اظہرؔ سماعتیں ہیں لطیفوں کی منتظر
محفل میں اپنے شعر کسے اب سنائیں ہم
~
'azhar' samaaten hain latifon ki muntazir
mehfil mein apne sher kise ab sunaayen ham

@ Javed Kamal Rampuri | https://www.rekhta.org/couplets/aaii-thii-chand-gaam-usii-be-vafaa-ke-saath-javed-kamal-rampuri-couplets
آئی تھی چند گام اسی بے وفا کے ساتھ
پھر عمر بھر کو بھول گئی زندگی ہمیں
~
aai thi chand gaam usi bevafa ke saath
phir umr bhar ko bhool gayi zindagi hamein

@ Faizan Arif | https://www.rekhta.org/couplets/kuchh-ehtimaam-safar-kaa-zaruur-karnaa-hai-faizan-arif-ghazals
پھسل رہی ہے جوانی کی ریت مٹھی سے
گزر رہے ہیں مرے دن انہیں گزرنا ہے
مرا مزاج نہیں ہے مگر مجھے فیضانؔ
کسی کے واسطے اک عہد سے مکرنا ہے
میں چپ نہیں ہوں کسی مصلحت کے پیش نظر
میں جانتا ہوں کہاں اختلاف کرنا ہے
~
phisal rahi hai javaani ki ret mutthi se
guzar rahe hain mire din unhen guzarna hai
mira mizaaj nahin hai magar mujhe 'faizan'
kisi ke vaaste ik ahd se mukarna hai
main chup nahin hoon kisi maslahat ke pesh-e-nazar
main jaanta hoon kahaan ikhtilaaf karna hai

@ Rahbar Tabani Dariyabadi | https://www.rekhta.org/ghazals/maarifat-ke-liye-aagahii-ke-liye-rahbar-tabani-dariyabadi-ghazals
معرفت کے لئے آگہی کے لئے
نور حق چاہئے روشنی کے لئے
جی رہے ہیں کسی کی خوشی کے لئے
ورنہ کیا ہے یہاں زندگی کے لئے
آپ اپنا تعارف سر انجمن
کتنا مشکل ہے اک اجنبی کے لئے
دشت غربت میں کچھ اور ممکن نہیں
جگنوؤں کے سوا روشنی کے لئے
رکھ دیے آبشاروں نے دل کھول کر
دشت میں ایک پیاسی ندی کے لئے
وقت کے آگے اس نے بھی رکھ دی سپر
جو تھا مشہور اپنی خودی کے لئے
رہبرؔ اعزاز عہدہ قیادت انا
مسئلہ بن گئے آدمی کے لئے
~
maarifat ke liye aagahi ke liye
noor-e-haq chaahiye raushni ke liye
ji rahe hain kisi ki khushi ke liye
varna kya hai yahaan zindagi ke liye
aap apna taaruf sar-e-anjuman
kitna mushkil hai ik ajnabi ke liye
dasht-e-ghurbat mein kuchh aur mumkin nahin
jugnuon ke siva raushni ke liye
rakh diye aabshaaron ne dil khol kar
dasht mein ek pyaasi nadi ke liye
vaqt ke aage us ne bhi rakh di sipar
jo tha mashhoor apni khudi ke liye
'rahbar' aizaaz ohda qiyaadat ana
masla ban gaye aadmi ke liye

@ Daniyal Haider Jafri | https://www.rekhta.org/ghazals/roz-o-shab-saahib-e-takraar-se-baaten-karnaa-daniyal-haider-jafri-ghazals
مجھ کو اپنا نہ سمجھ پھر بھی کوئی بات تو کر
باعث اجر ہے بیمار سے باتیں کرنا
~
mujh ko apna na samajh phir bhi koi baat to kar
baais-e-ajr hai beemaar se baaten karna

@ Zaheer Siddiqui | https://www.rekhta.org/ghazals/zakhm-e-taaza-barg-e-gul-men-muntaqil-hote-gae-zaheer-siddiqui-ghazals
جیسے جیسے آگہی بڑھتی گئی ویسے ظہیرؔ
ذہن و دل اک دوسرے سے منفصل ہوتے گئے
~
jaise jaise aagahi badhti gayi vaise 'zaheer'
zehn-o-dil ik doosre se munfasil hote gaye

@ Allama Iqbal | https://www.rekhta.org/ghazals/phir-charaag-e-laala-se-raushan-hue-koh-o-daman-allama-iqbal-ghazals-3
پانی پانی کر گئی مجھ کو قلندر کی یہ بات
تو جھکا جب غیر کے آگے نہ من تیرا نہ تن
اپنے من میں ڈوب کر پا جا سراغ زندگی
تو اگر میرا نہیں بنتا نہ بن اپنا تو بن
~
paani paani kar gayi mujh ko qalandar ki ye baat
tu jhuka jab ghair ke aage na man tera na tan
apne man mein doob kar pa ja suraagh-e-zindagi
tu agar mera nahin banta na ban apna to ban

@ Mohammad Rafi Sauda | https://www.rekhta.org/couplets/saudaa-jo-be-khabar-hai-vahii-yaan-kare-hai-aish-sauda-mohammad-rafi-couplets
سوداؔ جو بے خبر ہے وہی یاں کرے ہے عیش
مشکل بہت ہے ان کو جو رکھتے ہیں آگہی
~
'sauda' jo be-khabar hai vahi yaan kare hai aish
mushkil bahut hai un ko jo rakhte hain aagahi

@ Bashir Farooqi | https://www.rekhta.org/couplets/logo-ham-chhaan-chuke-jaa-ke-samundar-saare-bashir-farooqi-ghazals
قتل گہہ میں یہ چراغاں ہے مرے دم سے بشیرؔ
مجھ کو دیکھا تو چمکنے لگے خنجر سارے
~
qatl-gah mein ye charaaghaan hai mire dam se 'bashir'
mujh ko dekha to chamakne lage khanjar saare

@ Jalaluddin Akbar | https://www.rekhta.org/ghazals/ye-kaaenaat-ye-bazm-e-zuhuur-kuchh-bhii-nahiin-jalaluddin-akbar-ghazals
نگہ اگر ہو تو ہر ذرہ میں ہزاروں طور
نگہ اگر نہ ہو بالائے طور کچھ بھی نہیں
~
nigah agar ho to har zarre mein hazaaron toor
nigah agar na ho baalaa-e-toor kuchh bhi nahin

@ Jalaluddin Akbar | https://www.rekhta.org/couplets/tiraa-vasl-hai-mujhe-be-khudii-tiraa-hijr-hai-mujhe-aagahii-jalaluddin-akbar-couplets
ترا وصل ہے مجھے بے خودی ترا ہجر ہے مجھے آگہی
ترا وصل مجھ کو فراق ہے ترا ہجر مجھ کو وصال ہے
میں ہوں در پر اس کے پڑا ہوا مجھے اور چاہیئے کیا بھلا
مجھے بے پری کا ہو کیا گلا مری بے پری پر و بال ہے
وہی میں ہوں اور وہی زندگی وہی صبح و شام کی سر خوشی
وہی میرا حسن خیال ہے وہی ان کی شان جمال ہے
~
tira vasl hai mujhe be-khudi tira hijr hai mujhe aagahi
tira vasl mujh ko firaaq hai tira hijr mujh ko visaal hai
main hoon dar par us ke pada hua mujhe aur chaahiye kya bhala
mujhe be-pari ka ho kya gila miri be-pari par-o-baal hai
vahi main hoon aur vahi zindagi vahi subh-o-shaam ki sar-khushi
vahi mera husn-e-khayaal hai vahi un ki shaan-e-jamaal hai

@ Fana Nizami Kanpuri | https://www.rekhta.org/couplets/duniyaa-e-tasavvur-ham-aabaad-nahiin-karte-fana-nizami-kanpuri-couplets | fav
دنیائے تصور ہم آباد نہیں کرتے
یاد آتے ہو تم خود ہی ہم یاد نہیں کرتے
~
duniyā-e-tasavvur ham ābād nahīñ karte
yaad aate ho tum ḳhud hī ham yaad nahīñ karte

@ Aasi Ghazipuri | https://www.rekhta.org/couplets/hirs-daulat-kii-na-izz-o-jaah-kii-aasi-ghazipuri-ghazals | fav
حرص دولت کی نہ عز و جاہ کی
بس تمنا ہے دل آگاہ کی
~
hirs daulat ki na izz-o-jaah ki
bas tamanna hai dil-e-aagaah ki

@ Andaleeb Shadani | https://www.rekhta.org/couplets/dil-par-chot-padii-hai-tab-to-aah-labon-tak-aaii-hai-andaleeb-shadani-couplets | fav
دل پر چوٹ پڑی ہے تب تو آہ لبوں تک آئی ہے
یوں ہی چھن سے بول اٹھنا تو شیشہ کا دستور نہیں
~
dil par chot padi hai tab to aah labon tak aai hai
yun hi chhan se bol uthna to sheesha ka dastoor nahin

@ Umair Najmi | https://www.rekhta.org/couplets/kitaab-e-ishq-men-har-aah-ek-aayat-hai-umair-najmi-couplets | fav
کتاب عشق میں ہر آہ ایک آیت ہے
پر آنسوؤں کو حروف مقطعات سمجھ
~
kitaab-e-ishq mein har aah ek aayat hai
par aansuon ko huroof-e-muqattaat samajh

@ Ameer Minai | https://www.rekhta.org/couplets/zabt-dekho-udhar-nigaah-na-kii-ameer-minai-couplets | fav
ضبط دیکھو ادھر نگاہ نہ کی
مر گئے مرتے مرتے آہ نہ کی
~
zabt dekho idhar nigaah na ki
mar gaye marte marte aah na ki

@ Ghulam Bhik Nairang | https://www.rekhta.org/couplets/kis-tarah-vaaqif-hon-haal-e-aashiq-e-jaan-baaz-se-ghulam-bhik-nairang-ghazals | fav
دل گئے ایماں گئے عقلیں گئیں جانیں گئیں
تم نے کیا کیا کر دکھایا اک نگاہ ناز سے
آہ کل تک وہ نوازش آج اتنی بے رخی
کچھ تو نسبت چاہئے انجام کو آغاز سے
~
dil gaye imaan gaye aqlen gayin jaanen gayin
tum ne kya kya kar dikhaaya ik nigaah-e-naaz se
aah kal tak vo navaazish aaj itni be-rukhi
kuchh to nisbat chaahiye anjaam ko aaghaaz se

@ Jigar Moradabadi | https://www.rekhta.org/ghazals/tire-jamaal-e-haqiiqat-kii-taab-hii-na-huii-jigar-moradabadi-ghazals?sort=&lang=ur | fav
تری خوشی سے اگر غم میں بھی خوشی نہ ہوئی
وہ زندگی تو محبت کی زندگی نہ ہوئی
کہاں وہ شوخ ملاقات خود سے بھی نہ ہوئی
بس ایک بار ہوئی اور پھر کبھی نہ ہوئی
ٹھہر ٹھہر دل بے تاب پیار تو کر لوں
اب اس کے بعد ملاقات پھر ہوئی نہ ہوئی
صبا یہ ان سے ہمارا پیام کہہ دینا
گئے ہو جب سے یہاں صبح و شام ہی نہ ہوئی
ادھر سے بھی ہے سوا کچھ ادھر کی مجبوری
کہ ہم نے آہ تو کی ان سے آہ بھی نہ ہوئی
خیال یار سلامت تجھے خدا رکھے
ترے بغیر کبھی گھر میں روشنی نہ ہوئی
گئے تھے ہم بھی جگرؔ جلوہ گاہ جاناں میں
وہ پوچھتے ہی رہے ہم سے بات بھی نہ ہوئی
~
tiri khushi se agar gham mein bhi khushi na hui
vo zindagi to mohabbat ki zindagi na hui
kahaan vo shokh mulaaqaat khud se bhi na hui
bas ek baar hui aur phir kabhi na hui
thehar thehar dil-e-betaab pyaar to kar loon
ab is ke baad mulaaqaat phir hui na hui
saba ye un se hamaara payaam keh dena
gaye ho jab se yahaan subh-o-shaam hi na hui
idhar se bhi hai siva kuchh udhar ki majboori
ki ham ne aah to ki un se aah bhi na hui
khayaal-e-yaar salaamat tujhe khuda rakkhe
tire baghair kabhi ghar mein raushni na hui
gaye the ham bhi 'jigar' jalva-gaah-e-jaanaan mein
vo poochhte hi rahe ham se baat bhi na hui

@ Akhtar Ansari | https://www.rekhta.org/ghazals/mohabbat-hai-aziyyat-hai-hujuum-e-yaas-o-hasrat-hai-akhtar-ansari-ghazals | fav
محبت ہے اذیت ہے ہجوم یاس و حسرت ہے
جوانی اور اتنی دکھ بھری کیسی قیامت ہے
~
mohabbat hai aziyyat hai hujoom-e-yaas-o-hasrat hai
javaani aur itni dukh bhari kaisi qayaamat hai

@ Mirza Raza Barq | https://www.rekhta.org/ghazals/dekhii-jo-zulf-e-yaar-tabiiat-sambhal-gaii-barq-mirza-raza-ghazals | fav
اس کے دہان تنگ کی تنگی نہ پوچھئے
اعجاز سمجھے بات جو منہ سے نکل گئی
~
us ke dahaan-e-tang ki tangi na poochhiye
ejaaz samjhe baat jo munh se nikal gayi

@ Hafeez Jalandhari | https://www.rekhta.org/ghazals/koii-chaaraa-nahiin-duaa-ke-sivaa-hafeez-jalandhari-ghazals?sort=&lang=ur | fav
کوئی چارہ نہیں دعا کے سوا
کوئی سنتا نہیں خدا کے سوا
دل سبھی کچھ زبان پر لایا
اک فقط عرض مدعا کے سوا
کوئی راضی نہ رہ سکا مجھ سے
میرے اللہ تری رضا کے سوا
بت کدے سے چلے ہو کعبے کو
کیا ملے گا تمہیں خدا کے سوا
دوستوں کے یہ مخلصانہ تیر
کچھ نہیں میری ہی خطا کے سوا
اے حفیظؔ آہ آہ پر آخر
کیا کہیں دوست واہ وا کے سوا
~
koi chaara nahin dua ke siva
koi sunta nahin khuda ke siva
dil sabhi kuchh zabaan par laaya
ik faqat arz-e-mudda ke siva
koi raazi na reh saka mujh se
mere allah tiri raza ke siva
but-kade se chale ho kaabe ko
kya milega tumhen khuda ke siva
doston ke ye mukhlisaana teer
kuchh nahin meri hi khata ke siva
ai 'hafeez' aah aah par aakhir
kya kahen dost vaah-va ke siva

@ Karamat Bukhari | https://www.rekhta.org/ghazals/jis-shajar-par-samar-nahiin-hotaa-karamat-bukhari-ghazals?sort=&lang=ur | fav
جس شجر پر ثمر نہیں ہوتا
اس کو پتھر کا ڈر نہیں ہوتا
آنکھ میں بھی چمک نہیں ہوتی
جب وہ پیش نظر نہیں ہوتا
آہ تو اب بھی دل سے اٹھتی ہے
لیکن اس میں اثر نہیں ہوتا
غم کے ماروں کا جو بھی مسکن ہو
گھر تو ہوتا ہے پر نہیں ہوتا
اہل دل جو بھی کام کرتے ہیں
اس میں شیطاں کا شر نہیں ہوتا
~
jis shajar par samar nahin hota
us ko patthar ka dar nahin hota
aankh mein bhi chamak nahin hoti
jab vo pesh-e-nazar nahin hota
aah to ab bhi dil se uthti hai
lekin us mein asar nahin hota
gham ke maaron ka jo bhi maskan ho
ghar to hota hai par nahin hota
ahl-e-dil jo bhi kaam karte hain
us mein shaitaan ka shar nahin hota

@ Sehr Ishqabadi | https://www.rekhta.org/ghazals/merii-qismat-se-qafas-kaa-yaa-to-dar-khultaa-nahiin-sehr-ishqabadi-ghazals | fav
میری قسمت سے قفس کا یا تو در کھلتا نہیں
در جو کھلتا ہے تو بند بال و پر کھلتا نہیں
رفتہ رفتہ ہی نقاب اٹھے گی روئے حسن سے
وہ تو وہ ہے ایک دم کوئی بشر کھلتا نہیں
~
meri qismat se qafas ka ya to dar khulta nahin
dar jo khulta hai to band-e-baal-o-par khulta nahin
rafta rafta hi naqaab uthegi roo-e-husn se
vo to vo hai ek dam koi bashar khulta nahin

@ Aziz Qaisi | https://www.rekhta.org/ghazals/aah-e-be-asar-niklii-naala-naa-rasaa-niklaa-aziz-qaisi-ghazals?sort=&lang=ur | fav
کاش وہ مریض غم یہ بھی دیکھتا عالم
چارہ گر یہ کیا گزری درد جب دوا نکلا
اہل خیر ڈوبے تھے نیکیوں کی مستی میں
جو خراب صہبا تھا بس وہ پارسا نکلا
خضر جان کر ہم نے جس سے راہ پوچھی تھی
آ کے بیچ جنگل میں کیا بتائیں کیا نکلا
~
kaash vo mareez-e-gham ye bhi dekhta aalam
chaara-gar ye kya guzri dard jab dava nikla
ahl-e-khair doobe the nekiyon ki masti mein
jo kharaab-e-sahba tha bas vo paarsa nikla
khizr jaan kar ham ne jis se raah poochhi thi
aa ke beech jangal mein kya bataayen kya nikla

@ Natiq Gulavthi | https://www.rekhta.org/ghazals/kis-ko-mehrbaan-kahiye-kaun-mehrbaan-apnaa-natiq-gulavthi-ghazals | fav
نامراد دنیا میں رہ کے خوب بھر پائے
چل نکل چلیں اے دل کچھ نہیں یہاں اپنا
~
naamuraad duniya mein reh ke khoob bhar paaye
chal nikal chalen ai dil kuchh nahin yahaan apna

@ Shakeb Jalali | https://www.rekhta.org/ghazals/gam-e-dil-hiita-e-tahriir-men-aataa-hii-nahiin-shakeb-jalali-ghazals | fav
بوجھ لمحوں کا ہر اک سر پہ اٹھائے گزرا
کوئی اس شہر میں سستانے کو ٹھہرا ہی نہیں
~
bojh lamhon ka har ik sar pe uthaaye guzra
koi is shehar mein sustaane ko thehra hi nahin

@ Safi Aurangabadi | https://www.rekhta.org/ghazals/tabiiat-bujh-gaii-jab-se-tire-diidaar-ko-tarse-safi-aurangabadi-ghazals | fav
زباں سے آہ نکلی دل سے نالہ آنکھوں سے آنسو
مگر اک تیری دھن ہے جو نکلتی ہی نہیں سر سے
ارے نادان سچا چاہنے والا نہیں ملتا
وو لیلیٰ تھی کہ جس کو مل گیا مجنوں مقدر سے
خدا کی شان مطلب آشنا ایسے بھی ہوتے ہیں
بتوں نے بن کے بت سجدہ کرایا پہلے بت گر سے
صفیؔ کو مسکرا کر دیکھ لو غصہ سے کیا حاصل
اسے تم زہر کیوں دیتے ہو جو مرتا ہے شکر سے
~
zabaan se aah nikli dil se naala aankhon se aansu
magar ik teri dhun hai jo nikalti hi nahin sar se
are naadaan sachcha chaahne vaala nahin milta
vo laila thi ki jis ko mil gaya majnun muqaddar se
khuda ki shaan matlab-aashna aise bhi hote hain
buton ne ban ke but sajda karaaya pehle but-gar se
'safi' ko muskura kar dekh lo ghusse se kya haasil
use tum zehr kyun dete ho jo marta hai shakkar se

@ Haneef Kaifi | https://www.rekhta.org/ghazals/kii-nazar-main-ne-jab-ehsaas-ke-aaiine-men-haneef-kaifi-ghazals | fav
اپنے انداز سے اندازہ لگایا سب نے
مجھ کو یاروں نے غلط کر لیا تخمینے میں
ایک لمحے کو ہی آ جائے میسر کیفیؔ
وہ نظر جو مجھے دیکھے مرے آئینے میں
~
apne andaaz se andaaza lagaaya sab ne
mujh ko yaaron ne ghalat kar liya takhmeene mein
ek lamhe ko hi aa jaaye mayassar 'kaifi'
vo nazar jo mujhe dekhe mire aaine mein

@ Ameer Minai | https://www.rekhta.org/couplets/mushkil-bahut-padegii-baraabar-kii-chot-hai-ameer-minai-couplets | fav
مشکل بہت پڑے گی برابر کی چوٹ ہے
آئینہ دیکھئے گا ذرا دیکھ بھال کے
~
mushkil bahut padegi baraabar ki chot hai
aaina dekhiyega zara dekh-bhaal ke

@ Krishn Bihari Noor | https://www.rekhta.org/couplets/itne-hisson-men-bat-gayaa-huun-main-krishn-bihari-noor-couplets | fav
اتنے حصوں میں بٹ گیا ہوں میں
میرے حصے میں کچھ بچا ہی نہیں
زندگی موت تیری منزل ہے
دوسرا کوئی راستہ ہی نہیں
سچ گھٹے یا بڑھے تو سچ نہ رہے
جھوٹ کی کوئی انتہا ہی نہیں
زندگی اب بتا کہاں جائیں
زہر بازار میں ملا ہی نہیں
جس کے کارن فساد ہوتے ہیں
اس کا کوئی اتا پتا ہی نہیں
~
itne hisson mein bat gaya hoon main
mere hisse mein kuchh bacha hi nahin
zindagi maut teri manzil hai
doosra koi raasta hi nahin
sach ghate ya badhe to sach na rahe
jhooth ki koi intiha hi nahin
zindagi ab bata kahaan jaayen
zehr baazaar mein mila hi nahin
jis ke kaaran fasaad hote hain
us ka koi ata-pata hi nahin

@ Malikzada Manzoor Ahmad | https://www.rekhta.org/ghazals/khvaab-kaa-rishta-haqiiqat-se-na-jodaa-jaae-malikzada-manzoor-ahmad-ghazals | fav
خواب کا رشتہ حقیقت سے نہ جوڑا جائے
آئینہ ہے اسے پتھر سے نہ توڑا جائے
~
khvaab ka rishta haqeeqat se na joda jaaye
aaina hai ise patthar se na toda jaaye

@ Bekhud Dehlvi | https://www.rekhta.org/ghazals/hijaab-duur-tumhaaraa-shabaab-kar-degaa-bekhud-dehlvi-ghazals | fav
مری دعا کو خدا مستجاب کر دے گا
ترا غرور مجھے کامیاب کر دے گا
کیا ہے جس کے لڑکپن نے دل مرا ٹکڑے
کلیجہ خون اب اس کا شباب کر دے گا
جواب صاف نہ دے مجھ کو یہ وہ آفت ہے
مرے سکون کو بھی اضطراب کر دے گا
بڑوں کی بات بڑی ہے ہمیں نہیں باور
جو آسماں سے نہ ہوگا حباب کر دے گا
بھلائی اپنی ہے سب کی بھلائی میں بیخودؔ
کبھی ہمیں بھی خدا کامیاب کر دے گا
~
miri dua ko khuda mustajaab kar dega
tira ghuroor mujhe kaamyaab kar dega
kiya hai jis ke ladakpan ne dil mira tukde
kaleja khoon ab us ka shabaab kar dega
javaab saaf na de mujh ko ye vo aafat hai
mire sukoon ko bhi iztiraab kar dega
badon ki baat badi hai hamein nahin baavar
jo aasmaan se na hoga habaab kar dega
bhalaai apni hai sab ki bhalaai mein 'bekhud'
kabhi hamein bhi khuda kaamyaab kar dega

@ Tahzeeb Hafi | https://www.rekhta.org/ghazals/jab-kisii-ek-ko-rihaa-kiyaa-jaae-tahzeeb-hafi-ghazals | fav
عشق کرنے میں کیا برائی ہے
ہاں کیا جائے بارہا کیا جائے
~
ishq karne mein kya buraai hai
haan kiya jaaye baarha kiya jaaye

@ Khwaja Meer Dard | https://www.rekhta.org/ghazals/arz-o-samaa-kahaan-tirii-vusat-ko-paa-sake-khwaja-meer-dard-ghazals | fav
ارض و سما کہاں تری وسعت کو پا سکے
میرا ہی دل ہے وہ کہ جہاں تو سما سکے
قاصد نہیں یہ کام ترا اپنی راہ لے
اس کا پیام دل کے سوا کون لا سکے
گو بحث کر کے بات بٹھائی بھی کیا حصول
دل سے اٹھا غلاف اگر تو اٹھا سکے
~
arz-o-sama kahaan tiri vusat ko pa sake
mera hi dil hai vo ki jahaan tu sama sake
qaasid nahin ye kaam tira apni raah le
us ka payaam dil ke siva kaun la sake
go bahs kar ke baat bithaai bhi kya husool
dil se utha ghilaaf agar tu utha sake

@ Imdad Imam Asar | https://www.rekhta.org/ghazals/rote-hain-sun-ke-kahaanii-merii-imdad-imam-asar-ghazals | fav
پھر تمہیں نیند نہیں آنے کی
کہیں سن لی جو کہانی میری
~
phir tumhen neend nahin aane ki
kahin sun li jo kahaani meri

@ Raza Hamdani | https://www.rekhta.org/couplets/ik-baar-jo-tuute-to-kabhii-jud-nahiin-saktaa-raza-hamdani-couplets | fav
اک بار جو ٹوٹے تو کبھی جڑ نہیں سکتا
آئینہ نہیں دل مگر آئینہ نما ہے
~
ik baar jo toote to kabhi jud nahin sakta
aaina nahin dil magar aaina-numa hai

@ Ahmad Husain Mail | https://www.rekhta.org/ghazals/pyaar-apne-pe-jo-aataa-hai-to-kyaa-karte-hain-ahmad-husain-mail-ghazals?sort=&lang=ur | fav
اس قدر تھا مجھے الفت میں بھروسا ان پر
کی جفا بھی تو یہ سمجھا کہ وفا کرتے ہیں
ہے یہی عرض خدا سے کہ فلاں بت مل جائے
وہی اچھے جو نمازوں میں دعا کرتے ہیں
لب کسی کے جو ہلے کان ادھر دھیان ادھر
دل لگا کر وہ مرا ذکر سنا کرتے ہیں
کان باتوں کی طرف آنکھ ہے کاموں کی طرف
ہو کے انجان مرا ذکر سنا کرتے ہیں
صبح کو دیکھ کے آئینہ میں بوسے کا نشاں
مسکراتے ہوئے ہونٹوں میں گلا کرتے ہیں
کیسے کیسے مجھے بے ساختہ ملتے ہیں خطاب
غصہ آتا ہے تو کیا کیا وہ کہا کرتے ہیں
کیا ہوا مجھ کو رقیبوں نے اگر دی تعظیم
تیری محفل میں تو فتنے ہی اٹھا کرتے ہیں
چین پیشانی پہ ہے موج تبسم لب میں
ایسے ہنس مکھ ہیں کہ غصے میں ہنسا کرتے ہیں
عاشقانہ ہے عقیدہ بھی ہمارا مائلؔ
لے کے ہم نام بتاں ذکر خدا کرتے ہیں
~
is qadar tha mujhe ulfat mein bharosa un par
ki jafa bhi to ye samjha ki vafa karte hain
hai yahi arz khuda se ki falaan but mil jaaye
vahi achchhe jo namaazon mein dua karte hain
lab kisi ke jo hile kaan idhar dhyaan idhar
dil laga kar vo mira zikr suna karte hain
kaan baaton ki taraf aankh hai kaamon ki taraf
ho ke anjaan mira zikr suna karte hain
subh ko dekh ke aaine mein bose ka nishaan
muskuraate hue honton mein gila karte hain
kaise kaise mujhe be-saakhta milte hain khitaab
ghussa aata hai to kya kya vo kaha karte hain
kya hua mujh ko raqeebon ne agar di taazeem
teri mehfil mein to fitne hi utha karte hain
cheen peshaani pe hai mauj-e-tabassum lab mein
aise hans-mukh hain ki ghusse mein hansa karte hain
aashiqaana hai aqeeda bhi hamaara 'mail'
le ke ham naam-e-butaan zikr-e-khuda karte hain

@ Krishn Bihari Noor | https://www.rekhta.org/ghazals/aag-hai-paanii-hai-mittii-hai-havaa-hai-mujh-men-krishn-bihari-noor-ghazals | fav
اب تو لے دے کے وہی شخص بچا ہے مجھ میں
مجھ کو مجھ سے جو جدا کر کے چھپا ہے مجھ میں
آئنہ یہ تو بتاتا ہے میں کیا ہوں لیکن
آئنہ اس پہ ہے خاموش کہ کیا ہے مجھ میں
اب تو بس جان ہی دینے کی ہے باری اے نورؔ
میں کہاں تک کروں ثابت کہ وفا ہے مجھ میں
~
ab to le de ke vahi shakhs bacha hai mujh mein
mujh ko mujh se jo juda kar ke chhupa hai mujh mein
aaina ye to bataata hai main kya hoon lekin
aaina is pe hai khaamosh ki kya hai mujh mein
ab to bas jaan hi dene ki hai baari ai 'noor'
main kahaan tak karun saabit ki vafa hai mujh mein

@ Ahmad Zafar | https://www.rekhta.org/ghazals/falak-pe-chaand-nahiin-koii-abr-paara-nahiin-ahmad-zafar-ghazals | fav
یہ انکشاف ستاروں سے بھر گیا دامن
کسی نے اتنا کہا جب کہ وہ ہمارا نہیں
جو ریزہ ریزہ نہیں دل اسے نہیں کہتے
کہیں نہ آئینہ اس کو جو پارہ پارہ نہیں
~
ye inkishaaf sitaaron se bhar gaya daaman
kisi ne itna kaha jab ki vo hamaara nahin
jo reza reza nahin dil use nahin kehte
kahin na aaina us ko jo paara paara nahin

@ Raj Narayan Raaz | https://www.rekhta.org/ghazals/kyaa-baat-hai-ki-baat-hii-dil-kii-adaa-na-ho-raj-narayan-raaz-ghazals | fav
کیا بات ہے کہ بات ہی دل کی ادا نہ ہو
مطلب کا میرے جیسے کوئی قافیہ نہ ہو
~
kya baat hai ki baat hi dil ki ada na ho
matlab ka mere jaise koi qaafiya na ho

@ Muzaffar Mumtaz | https://www.rekhta.org/ghazals/khud-se-uktaae-hue-apnaa-buraa-chaahte-hain-muzaffar-mumtaz-ghazals | fav
زندگی ضبط کی قائل ہے کہ سنتی ہی نہیں
ایسے زخموں کی صدائیں جو دوا چاہتے ہیں
ہم کہ خود‌ سوز ہیں جینے نہیں دیتے خود کو
تو میسر ہے تو کچھ تیرے سوا چاہتے ہیں
~
zindagi zabt ki qaayal hai ki sunti hi nahin
aise zakhmon ki sadaayen jo dava chaahte hain
ham ki khud-soz hain jeene nahin dete khud ko
tu mayassar hai to kuchh tere siva chaahte hain

@ Arman Ahmad | https://www.rekhta.org/couplets/aap-ko-khud-kii-nazar-lag-jaaegii-arman-ahmad-couplets | fav
آپ کو خود کی نظر لگ جائے گی
آئنے سے فاصلہ رکھا کرو
~
aap ko khud ki nazar lag jaayegi
aaine se faasla rakkha karo

@ Ibn-e-Mufti | https://www.rekhta.org/ghazals/kar-buraa-to-bhalaa-nahiin-hotaa-ibn-e-mufti-ghazals?sort=&lang=ur | fav
اک وہی لاپتہ نہیں ہوتا
جس کو اپنا پتا نہیں ہوتا
کون عاشق ہے کون ہے معشوق
پیار میں فیصلہ نہیں ہوتا
کوئی ایسی جگہ ہی دکھلاؤ
جس جگہ پر خدا نہیں ہوتا
ساری دنیا تو ہو گئی میری
اک فقط تو مرا نہیں ہوتا
دل نظر پر اگر نظر رکھتے
پیار کا حادثہ نہیں ہوتا
اس کی مخمور آنکھ کے آگے
مے کدہ مے کدہ نہیں ہوتا
~
ik vahi laapata nahin hota
jis ko apna pata nahin hota
kaun aashiq hai kaun hai maashooq
pyaar mein faisla nahin hota
koi aisi jagah hi dikhlaao
jis jagah par khuda nahin hota
saari duniya to ho gayi meri
ik faqat tu mira nahin hota
dil nazar par agar nazar rakhte
pyaar ka haadsa nahin hota
us ki makhmoor aankh ke aage
mai-kada mai-kada nahin hota

@ Shahrukh Abeer | https://www.rekhta.org/ghazals/khud-se-jo-raabta-nahiin-karte-shahrukh-abeer-ghazals?lang=ur | fav
خود سے جو رابطہ نہیں کرتے
زندگی سے وفا نہیں کرتے
~
khud se jo raabta nahin karte
zindagi se vafa nahin karte

@ Jamal Ehsani | https://www.rekhta.org/ghazals/koii-mauzuu-ho-teraa-havaala-achchhaa-lagtaa-hai-jamal-ehsani-ghazals?lang=ur | fav
کوئی موضوع ہو تیرا حوالہ اچھا لگتا ہے
پھر اس کے بعد ہر چپ رہنے والا اچھا لگتا ہے
~
koi mauzoo ho tera havaala achchha lagta hai
phir us ke baad har chup rehne vaala achchha lagta hai

@ Jaleel Manikpuri | https://www.rekhta.org/ghazals/husn-kii-laaii-huii-ek-bhii-aafat-na-gaii-jaleel-manikpuri-ghazals?lang=ur | fav
حسن دل کش اسے کہتے ہیں کہ ہم ساری عمر
ان کو دیکھا کیے دیدار کی حسرت نہ گئی
میں زمانے میں ہوں آئینۂ تصویر جلیلؔ
کہ تصور سے کبھی یار کی صورت نہ گئی
~
husn-e-dil-kash use kehte hain ki ham saari umr
un ko dekha kiye deedaar ki hasrat na gayi
main zamaane mein hoon aaina-e-tasveer 'jaleel'
ki tasavvur se kabhi yaar ki soorat na gayi

@ Mohsin Bhopali | https://www.rekhta.org/ghazals/zaaviya-koii-muqarrar-nahiin-hone-paataa-mohsin-bhopali-ghazals | fav
فن کے کچھ اور بھی ہوتے ہیں تقاضے محسنؔ
ہر سخن گو تو سخن ور نہیں ہونے پاتا
~
fan ke kuchh aur bhi hote hain taqaaze 'mohsin'
har sukhan-go to sukhan-var nahin hone paata

@ Waseem Barelvi | https://www.rekhta.org/ghazals/aiina-shayari/apne-har-har-lafz-kaa-khud-aaina-ho-jaauungaa-waseem-barelvi-ghazals?sort=&lang=ur | fav
اپنے ہر ہر لفظ کا خود آئنہ ہو جاؤں گا
اس کو چھوٹا کہہ کے میں کیسے بڑا ہو جاؤں گا
تم گرانے میں لگے تھے تم نے سوچا ہی نہیں
میں گرا تو مسئلہ بن کر کھڑا ہو جاؤں گا
~
apne har har lafz ka khud aaina ho jaaunga
us ko chhota keh ke main kaise bada ho jaaunga
tum giraane mein lage the tum ne socha hi nahin
main gira to masla ban kar khada ho jaaunga

@ Rahat Indori | https://www.rekhta.org/ghazals/aiina-shayari/roz-taaron-ko-numaaish-men-khalal-padtaa-hai-rahat-indori-ghazals?sort=&lang=ur | fav
روز پتھر کی حمایت میں غزل لکھتے ہیں
روز شیشوں سے کوئی کام نکل پڑتا ہے
اس کی یاد آئی ہے سانسو ذرا آہستہ چلو
دھڑکنوں سے بھی عبادت میں خلل پڑتا ہے
~
roz patthar ki himaayat mein ghazal likhte hain
roz sheeshon se koi kaam nikal padta hai
us ki yaad aai hai saanso zara aahista chalo
dhadkanon se bhi ibaadat mein khalal padta hai

@ Rajendra Kalkal | https://www.rekhta.org/ghazals/aiina-shayari/khvaab-aankhon-ko-hamaarii-jo-dikhaae-aaina-rajendra-kalkal-ghazals?sort=&lang=ur | fav
بانٹنا تو چاہتا ہے دکھ بزرگوں کے مگر
جھریوں کو کس طرح ان کی چھپائے آئنہ
~
baantna to chaahta hai dukh buzurgon ke magar
jhurriyon ko kis tarah un ki chhupaaye aaina

@ Parveen Umm-e-Mushtaq | https://www.rekhta.org/ghazals/aiina-shayari/pahluu-o-pusht-o-siina-o-rukhsaar-aaina-parveen-umm-e-mushtaq-ghazals?sort=&lang=ur | fav
غش کھا کے گر پڑے نہ کہیں رعب حسن سے
اس واسطے ہے پشت بہ دیوار آئنہ
کس میں ہے آب و تاب سوا دیکھ لیجئے
اک بار اس کا چہرہ اور اک بار آئنہ
~
ghash kha ke gir pade na kahin raab-e-husn se
is vaaste hai pusht-ba-divaar aaina
kis mein hai aab-o-taab siva dekh lijiye
ik baar us ka chehra aur ik baar aaina

@ Hamza Hassam | https://www.rekhta.org/ghazals/pichhle-pahar-ajiib-saa-ik-khvaab-dekh-kar-hamza-hassam-ghazals | fav
کن کن کو اپنا دوست سمجھتا رہا ہوں میں
ہنستا ہوں اپنا حلقۂ احباب دیکھ کر
اس کا مقام اور تھا حسامؔ دکھ ہوا
ان عام پتھروں میں وہ نایاب دیکھ کر
~
kin kin ko apna dost samajhta raha hoon main
hansta hoon apna halqa-e-ahbaab dekh kar
us ka maqaam aur tha 'husaam' dukh hua
in aam pattharon mein vo naayaab dekh kar

@ Sanaullah Zaheer | https://www.rekhta.org/ghazals/aiina-shayari/kuchh-is-liye-bhii-mujhe-aaina-pasand-nahiin-sanaullah-zaheer-ghazals?sort=&lang=ur | fav
تمہارے سامنے سچ بولنے سے رک گئے ہیں
ہمیں بتاؤ تمہیں اور کیا پسند نہیں
یہ اور بات کہ دل میں جگہ نہ دیں گے اسے
مگر وہ شخص ہمیں اب بھی نا پسند نہیں
ظہیرؔ اس کو بچانا ہے ڈوبنے سے مجھے
وہ دوست جس کو مرا تیرنا پسند نہیں
~
tumhaare saamne sach bolne se ruk gaye hain
hamein batao tumhen aur kya pasand nahin
ye aur baat ki dil mein jagah na denge use
magar vo shakhs hamein ab bhi na-pasand nahin
'zaheer' us ko bachaana hai doobne se mujhe
vo dost jis ko mira tairna pasand nahin

@ Ahmad Alvi | https://www.rekhta.org/ghazals/sitam-gar-be-vafaa-koii-to-hogaa-ahmad-alvi-ghazals | fav
ستمگر بے وفا کوئی تو ہوگا
مرے محبوب سا کوئی تو ہوگا
~
sitamgar bevafa koi to hoga
mire mehboob sa koi to hoga

@ Sanaullah Zaheer | https://www.rekhta.org/ghazals/zamiin-ke-saath-bhii-rahtaa-thaa-raabta-meraa-sanaullah-zaheer-ghazals | fav
بھنور میں چھوڑ دیا گرچہ نا خدا نے ظہیرؔ
نہ دیکھ پائے گا لیکن وہ ڈوبنا میرا
~
bhanvar mein chhod diya garche na-khuda ne 'zaheer'
na dekh paayega lekin vo doobna mera

@ Naeem Akhtar Khadimi | https://www.rekhta.org/ghazals/aiina-shayari/tuu-kisii-aur-se-na-haaregaa-naeem-akhtar-khadimi-ghazals?sort=&lang=ur | fav
تو کسی اور سے نہ ہارے گا
تجھ کو تیرا غرور مارے گا
~
tu kisi aur se na haarega
tujh ko tera ghuroor maarega

@ Wasif Ali Wasif | https://www.rekhta.org/ghazals/aiina-shayari/dil-un-se-jo-maangaa-to-pashemaan-hue-ham-wasif-ali-wasif-ghazals?sort=&lang=ur | fav
پہچان گئے تجھ کو زلیخائے زمانہ
بدنام ہوئے یوسف کنعان ہوئے ہم
~
pehchaan gaye tujh ko zulekha-e-zamaana
badnaam hue yusuf-e-kanaan hue ham

@ Umair Samar | https://www.rekhta.org/ghazals/aiina-shayari/dil-bataa-kaun-saa-qudrat-kaa-karishma-dekhuun-umair-samar-ghazals?sort=&lang=ur | fav
دل بتا کون سا قدرت کا کرشمہ دیکھوں
چاند دیکھوں یا اسے چھت پہ ٹہلتا دیکھوں
کاش تقدیر وہ لمحہ بھی میسر کر دے
آئنہ بن کے میں جب اس کا سنورنا دیکھوں
کس سے حاصل ہوئی تہذیب کی دولت تجھ کو
تیری پوشاک کو دیکھوں ترا لہجہ دیکھوں
فکر بچوں کہ مجھے جب بھی پریشان کرے
بے زباں اڑتے پرندوں کا عقیدہ دیکھوں
جس نے لوگوں کی حقیقت کو سمجھ رکھا ہے
بس اسی شخص کو دنیا میں اکیلا دیکھوں
~
dil bata kaun sa qudrat ka karishma dekhoon
chaand dekhoon ya use chhat pe tahalta dekhoon
kaash taqdeer vo lamha bhi mayassar kar de
aaina ban ke main jab us ka sanvarna dekhoon
kis se haasil hui tehzeeb ki daulat tujh ko
teri poshaak ko dekhoon tira lehja dekhoon
fikr bachchon ki mujhe jab bhi pareshaan kare
be-zabaan udte parindon ka aqeeda dekhoon
jis ne logon ki haqeeqat ko samajh rakkha hai
bas usi shakhs ko duniya mein akela dekhoon

@ Umair Samar | https://www.rekhta.org/ghazals/aiina-shayari/har-gunah-gaar-paarsaa-hogaa-umair-samar-ghazals?sort=&lang=ur | fav
ہر گنہگار پارسا ہوگا
یہ عدالت کا فیصلہ ہوگا
اس کو غدار مانا جائے گا
جس کے ہاتھوں میں آئنہ ہوگا
~
har gunahgaar paarsa hoga
ye adaalat ka faisla hoga
us ko ghaddaar maana jaayega
jis ke haathon mein aaina hoga

@ Sanaullah Zaheer | https://www.rekhta.org/ghazals/aiina-shayari/mujhe-to-tere-alaava-pata-kisii-kaa-nahiin-sanaullah-zaheer-ghazals?sort=&lang=ur | fav
مجھے تو تیرے علاوہ پتہ کسی کا نہیں
تو جانتا ہے میں تیرا ہوں یا کسی کا نہیں
اتار لیتا ہے سب کے نقوش سینے میں
یہ اور بات کہ یہ آئنہ کسی کا نہیں
اگر ملے تھے تو اک دن جدا بھی ہونا تھا
قصور اس میں ترا یا مرا کسی کا نہیں
ظہیرؔ ہم ہی چلاتے تھے روشنی کے تیر
ہمارے بعد تو یہ مشغلہ کسی کا نہیں
~
mujhe to tere ilaava pata kisi ka nahin
tu jaanta hai main tera hoon ya kisi ka nahin
utaar leta hai sab ke nuqoosh seene mein
ye aur baat ki ye aaina kisi ka nahin
agar mile the to ik din juda bhi hona tha
qusoor is mein tira ya mira kisi ka nahin
'zaheer' ham hi chalaate the raushni ke teer
hamaare baad to ye mashghala kisi ka nahin

@ Sahil Sahri | https://www.rekhta.org/ghazals/ham-us-bastii-men-aksar-aaine-le-kar-nikalte-hain-sahil-sahri-ghazals | fav
ہنر مندی کا دعویٰ مت کرو ساحلؔ کہ دنیا میں
جنہیں کچھ بھی نہیں آتا وہ سب کچھ کر نکلتے ہیں
~
hunar-mandi ka daava mat karo 'sahil' ki duniya mein
jinhen kuchh bhi nahin aata vo sab kuchh kar nikalte hain

@ Deepesh Sharma Soubhari | https://www.rekhta.org/ghazals/aiina-shayari/dhuul-aankhon-se-abhii-niklii-nahiin-deepesh-sharma-soubhari-ghazals?sort=&lang=ur | fav
یوں بھی تجھ کو بھولنا دشوار ہے
اور تجھ میں عیب بھی کوئی نہیں
دھوپ اتنی تیز تھی کہنا پڑا
سائے کی مجھ کو ضرورت ہی نہیں
~
yun bhi tujh ko bhoolna dushvaar hai
aur tujh mein aib bhi koi nahin
dhoop itni tez thi kehna pada
saaye ki mujh ko zaroorat hi nahin

@ Naeem Akhtar Khadimi | https://www.rekhta.org/ghazals/aiina-shayari/kahaa-ye-kis-ne-ki-chehra-nayaa-lagaao-mat-naeem-akhtar-khadimi-ghazals?sort=&lang=ur | fav
کہیں یہ دائرۂ طنز میں نہ آ جائے
ہمارے سامنے اس طرح مسکراؤ مت
عجب نہیں کہ یہ دنیا گلے میں آ جائے
بہت زیادہ گلے سے اسے لگاؤ مت
~
kahin ye daaira-e-tanz mein na aa jaaye
hamaare saamne is tarah muskurao mat
ajab nahin ki ye duniya gale mein aa jaaye
bahut zyaada gale se ise lagao mat

@ Kesar Khan Qais | https://www.rekhta.org/ghazals/ik-khvaab-e-raaegaan-ko-sajaane-nikal-gaye-kesar-khan-qais-ghazals | fav
اک خواب رائیگاں کو سجانے نکل گئے
ہم بھی ہوا پہ نقش بنانے نکل گئے
آنکھوں کے آئنے میں لکھی تھیں اداسیاں
ہم مسکرا کے ان کو چھپانے نکل گئے
~
ik khvaab-e-raayegaan ko sajaane nikal gaye
ham bhi hava pe naqsh banaane nikal gaye
aankhon ke aaine mein likhi thin udaasiyaan
ham muskura ke un ko chhupaane nikal gaye

@ Naeem Akhtar Khadimi | https://www.rekhta.org/ghazals/aiina-shayari/use-har-rukh-se-todaa-jaa-rahaa-hai-naeem-akhtar-khadimi-ghazals?sort=&lang=ur | fav
جہاں تک مجھ سے مطلب ہے جہاں کو
وہیں تک مجھ کو پوچھا جا رہا ہے
زمانے پر بھروسہ کرنے والو
بھروسے کا زمانہ جا رہا ہے
~
jahaan tak mujh se matlab hai jahaan ko
vahin tak mujh ko poochha ja raha hai
zamaane par bharosa karne vaalo
bharose ka zamaana ja raha hai

@ Farhan Khan Farhan | https://www.rekhta.org/ghazals/aiina-shayari/silsila-tuutne-bikharne-kaa-farhan-khan-farhan-ghazals?sort=&lang=ur | fav
آپ کے ساتھ ہی ارادہ ہے
اب تو فرحانؔ جینے مرنے کا
~
aap ke saath hi iraada hai
ab to 'farhan' jeene marne ka

@ Hayat Sheikhpurvi | https://www.rekhta.org/ghazals/aiina-shayari/insaan-ke-saath-jism-kaa-saaya-na-jaaegaa-hayat-sheikhpurvi-ghazals?sort=&lang=ur | fav
جانا ہے جس کو اٹھ کے مرے سامنے سے جائے
نظروں سے اب کسی کو گرایا نہ جائے گا
ہم آئنہ صفات ہیں چلمن صفت نہیں
دل میں جو ہے وہ ہم سے چھپایا نا جائے گا
کوئی خبر تو دے کہ نشانے پہ ہم بھی ہیں
اس کا پھر ایک تیر بھی ضائع نہ جائے گا
~
jaana hai jis ko uth ke mire saamne se jaaye
nazron se ab kisi ko giraaya na jaayega
ham aaina-sifaat hain chilman-sifat nahin
dil mein jo hai vo ham se chhupaaya na jaayega
koi khabar to de ki nishaane pe ham bhi hain
us ka phir ek teer bhi zaaya na jaayega

@ Iqbal Aazar | https://www.rekhta.org/ghazals/aiina-shayari/aasmaan-bijliyaan-giraa-detaa-iqbal-aazar-ghazals?lang=ur | fav
آسماں بجلیاں گرا دیتا
میں اگر دل سے بد دعا دیتا
ساری دنیا ہی راکھ ہو جاتی
وہ جو پردے سبھی اٹھا دیتا
شکر ہے ہم بھی پیڑ رکھتے ہیں
ورنہ موسم ہمیں جلا دیتا
میں بھی سب کچھ خرید سکتا تھا
کھوٹے سکے اگر چلا دیتا
زلف برہم سنوارتا تو کوئی
خود کو میں آئنہ بنا دیتا
عزم میرا پہاڑ جیسا تھا
ورنہ دریا مجھے بہا دیتا
ہم بھی مدت کے بک چکے ہوتے
کوئی بولی اگر لگا دیتا
ظلم کی ایک ہی ادا کیوں ہے
درد ہر روز اک نیا دیتا
تم اگر دل پہ ہاتھ رکھ دیتے
دل سے آذرؔ تمہیں دعا دیتا
~
aasmaan bijliyaan gira deta
main agar dil se bad-dua deta
saari duniya hi raakh ho jaati
vo jo parde sabhi utha deta
shukr hai ham bhi ped rakhte hain
varna mausam hamein jala deta
main bhi sab kuchh khareed sakta tha
khote sikke agar chala deta
zulf-e-barham sanvaarta to koi
khud ko main aaina bana deta
azm mera pahaad jaisa tha
varna dariya mujhe baha deta
ham bhi muddat ke bik chuke hote
koi boli agar laga deta
zulm ki ek hi ada kyun hai
dard har roz ik naya deta
tum agar dil pe haath rakh dete
dil se 'aazar' tumhen dua deta

@ Asia Aslam | https://www.rekhta.org/ghazals/kabhii-hangaama-e-jaan-se-nikal-kar-khud-se-milnaa-tum-asia-aslam-aas-ghazals | fav
وہاں حرف و بیاں کے سب حوالے ٹوٹ جاتے ہیں
وہاں خاموش آنکھوں میں عجب اظہار رہتا ہے
وہاں مٹی کی صورت میں کوئی ملتا نہیں ہم کو
وہاں خود آئنہ بن کر ترا کردار رہتا ہے
~
vahaan harf-o-bayaan ke sab havaale toot jaate hain
vahaan khaamosh aankhon mein ajab izhaar rehta hai
vahaan mitti ki soorat mein koi milta nahin ham ko
vahaan khud aaina ban kar tira kirdaar rehta hai

@ Naeem Akhtar Khadimi | https://www.rekhta.org/ghazals/dil-ko-yuun-dard-e-miir-khiinchtaa-hai-naeem-akhtar-khadimi-ghazals | fav
خود نشانہ چلا ہے تیر کے پاس
یا نشانے کو تیر کھینچتا ہے
دست‌ مفلس تو ناتواں ہے نعیمؔ
مال و زر تو امیر کھینچتا ہے
~
khud nishaana chala hai teer ke paas
ya nishaane ko teer khenchta hai
dast-e-muflis to naatavaan hai 'naeem'
maal-o-zar to ameer khenchta hai

@ Zamin Jafri | https://www.rekhta.org/ghazals/vo-merii-ayaadat-par-tayyaar-nazar-aae-zamin-jafri-ghazals | fav
وہ میری عیادت پر تیار نظر آئے
صد شکر کہ صحت کے آثار نظر آئے
میدان سیاست میں یہ گر ہی تو سب کچھ ہے
انکار کرو ایسے اقرار نظر آئے
اللہ کے اور بندوں کے بیچ میں حائل ہیں
ضامنؔ ہمیں کچھ ایسے دیں دار نظر آئے
~
vo meri iyaadat par taiyaar nazar aaye
sad shukr ki sehat ke aasaar nazar aaye
maidaan-e-siyaasat mein ye gur hi to sab kuchh hai
inkaar karo aise iqraar nazar aaye
allah ke aur bandon ke beech mein haayal hain
'zamin' hamein kuchh aise deen-daar nazar aaye

@ Mubasshir Saleem Bashar | https://www.rekhta.org/ghazals/jalaauun-jaan-bhii-to-itnaa-dikhaaii-detaa-hai-mubasshir-saleem-bashar-ghazals | fav
بشرؔ یہ عشق تو جیسے کوئی کرامت ہے
مجھے تو دشت بھی دریا دکھائی دیتا ہے
~
'bashar' ye ishq to jaise koi karaamat hai
mujhe to dasht bhi dariya dikhaai deta hai

@ Kausar Rizvi | https://www.rekhta.org/ghazals/aiina-shayari/ik-jhalak-kaa-faqat-zuhuur-huaa-kausar-rizvi-ghazals?sort=&lang=ur | fav
بے وفائی نہ کی مگر کوثرؔ
کچھ تو تھا اس لیے وہ دور ہوا
~
bevafaai na ki magar 'kausar'
kuchh to tha is liye vo door hua

@ Shoaib Akhtar | https://www.rekhta.org/ghazals/zamaane-kaa-yaqiinan-aaina-huun-shoaib-akhtar-ghazals | fav
کوئی آئینہ میری ذات کا ہے
کسی کی ذات کا میں آئنہ ہوں
بہت آئے گئے دنیا میں اخترؔ
جو کہتے تھے کہ میں ہی تو خدا ہوں
~
koi aaina meri zaat ka hai
kisi ki zaat ka main aaina hoon
bahut aaye gaye duniya mein 'akhtar'
jo kehte the ki main hi to khuda hoon

@ Animesh Sharma Aatish | https://www.rekhta.org/ghazals/dars-e-ilm-e-ishq-ne-itnaa-munavvar-kar-diyaa-animesh-sharma-aatish-ghazals | fav
کم سے کم اب آپ تو میرا ہنر پہچانئے
میں صدف ہی رہ گیا کتنوں کو گوہر کر دیا
جانتے ہیں ہم کہ وہ احسان مانیں گے نہیں
جن کو آتشؔ نے سراپا عشق میں تر کر دیا
~
kam se kam ab aap to mera hunar pehchaaniye
main sadaf hi reh gaya kitnon ko gauhar kar diya
jaante hain ham ki vo ehsaan maanenge nahin
jin ko 'aatish' ne saraapa ishq mein tar kar diya

@ Prashant Kumar | https://www.rekhta.org/ghazals/aiina-shayari/haan-maante-hain-sach-hii-bataataa-hai-aaina-prashant-kumar-ghazals?sort=&lang=ur | fav
ہاں مانتے ہیں سچ ہی بتاتا ہے آئنہ
پھر بھی بہت سے راز چھپاتا ہے آئنہ
گزرے قریب سے تو حقیقت پتہ چلی
دایاں ہمیشہ بایاں دکھاتا ہے آئنہ
جب رات خود پہ گزری تو ہم کو یقیں ہوا
روتے ہوئے کو اور رلاتا ہے آئنہ
غم زندگی کے ہوں یا محبت کا درد ہو
ہر وقت ہنستے رہنا سکھاتا ہے آئنہ
ویسے یہ خاص بات تو ہر آئنے میں ہے
روؤ گے تم تو اشک بہاتا ہے آئنہ
~
haan maante hain sach hi bataata hai aaina
phir bhi bahut se raaz chhupaata hai aaina
guzre qareeb se to haqeeqat pata chali
daayaan hamesha baayaan dikhaata hai aaina
jab raat khud pe guzri to ham ko yaqeen hua
rote hue ko aur rulaata hai aaina
gham zindagi ke hon ya mohabbat ka dard ho
har vaqt hanste rehna sikhaata hai aaina
vaise ye khaas baat to har aaine mein hai
rooge tum to ashk bahaata hai aaina

@ Bhawna Kunwar | https://www.rekhta.org/ghazals/jo-gayaa-thaa-chhod-ke-be-sabab-use-dard-e-dil-kaa-pata-nahiin-dr-bhawna-kunwar-ghazals | fav
جو گیا تھا چھوڑ کے بے سبب اسے درد دل کا پتہ نہیں
کہ چراغ یاد کا بام پر جو جلا تھا اب بھی بجھا نہیں
~
jo gaya tha chhod ke be-sabab use dard-e-dil ka pata nahin
ki charaagh yaad ka baam par jo jala tha ab bhi bujha nahin

@ Salman Sarwat | https://www.rekhta.org/ghazals/apnii-misaal-aap-hai-ye-tajziya-miraa-salman-sarwat-ghazals | fav
تکمیل فن کے نام پہ مٹتا رہا ہوں میں
نقصان دہ رہا ہے مجھے فائدہ مرا
~
takmeel-e-fan ke naam pe mitta raha hoon main
nuqsaan-deh raha hai mujhe faaida mira

@ Kavish Kamal | https://www.rekhta.org/ghazals/surkh-ruu-khud-ko-karen-ham-aap-ko-rusvaa-karen-kavish-kamal-ghazals | fav
سرخ رو خود کو کریں ہم آپ کو رسوا کریں
وقت ایسا دن نہ دکھلائے کہ ہم ایسا کریں
~
surkh-roo khud ko karen ham aap ko rusva karen
vaqt aisa din na dikhlaaye ki ham aisa karen

@ Mahnoor Rana | https://www.rekhta.org/ghazals/aadmii-apne-hii-andar-jast-bhar-paataa-hai-kyaa-mahnoor-rana-ghazals | fav
فکر کا یہ جانور پالا ہوا ہے شوق سے
کیا بتائیں اب تمہیں پیتا ہے کیا کھاتا ہے کیا
~
fikr ka ye jaanvar paala hua hai shauq se
kya bataayen ab tumhen peeta hai kya khaata hai kya

@ Atif Rais Siddiqui | https://www.rekhta.org/ghazals/aiina-shayari/aainon-par-jamii-aziyyat-hai-atif-rais-siddiqui-ghazals?sort=&lang=ur | fav
یاد اک درد مستقل عاطفؔ
یہ کہاں موسمی اذیت ہے
~
yaad ik dard-e-mustaqil 'atif'
ye kahaan mausami aziyyat hai

@ Mohsin Ehsan | https://www.rekhta.org/ghazals/sajaa-sajaa-ke-rakhaa-jin-ko-aainon-kii-tarah-mohsin-ehsan-ghazals | fav
تری طلب کا دل آویز حادثہ ہم نے
بھلا دیا ہے کئی اور حادثوں کی طرح
نہیں کسی سے شکایت کہ بارہا ہم نے
خود اپنے گھر کو جلایا ہے مشعلوں کی طرح
یہی مزاج ہے اپنا کسی کا دل نہ دکھے
جدائیوں کو بھی چاہا ہے قربتوں کی طرح
~
tiri talab ka dil-aavez haadsa ham ne
bhula diya hai kai aur haadson ki tarah
nahin kisi se shikaayat ki baarha ham ne
khud apne ghar ko jalaaya hai mashalon ki tarah
yahi mizaaj hai apna kisi ka dil na dukhe
judaaiyon ko bhi chaaha hai qurbaton ki tarah

@ Raza Hamdani | https://www.rekhta.org/ghazals/maamuura-e-afkaar-men-ik-hashr-bapaa-hai-raza-hamdani-ghazals | fav
ہونٹوں پہ ہنسی سینوں میں کہرام بپا ہے
دیوانوں نے جینے کا چلن سیکھ لیا ہے
~
honton pe hansi seenon mein kohraam bapa hai
divaanon ne jeene ka chalan seekh liya hai

@ Bekhud Dehlvi | https://www.rekhta.org/couplets/aaina-dekh-kar-vo-ye-samjhe-bekhud-dehlvi-couplets | fav
آئنہ دیکھ کر وہ یہ سمجھے
مل گیا حسن بے مثال ہمیں
~
aaina dekh kar vo ye samjhe
mil gaya husn-e-be-misaal hamein

@ Nasir Kazmi | https://www.rekhta.org/ghazals/dayaar-e-dil-kii-raat-men-charaag-saa-jalaa-gayaa-nasir-kazmi-ghazals | fav
وہ دوستی تو خیر اب نصیب دشمناں ہوئی
وہ چھوٹی چھوٹی رنجشوں کا لطف بھی چلا گیا
جدائیوں کے زخم درد زندگی نے بھر دیے
تجھے بھی نیند آ گئی مجھے بھی صبر آ گیا
پکارتی ہیں فرصتیں کہاں گئیں وہ صحبتیں
زمیں نگل گئی انہیں کہ آسمان کھا گیا
~
vo dosti to khair ab naseeb-e-dushmanaan hui
vo chhoti chhoti ranjishon ka lutf bhi chala gaya
judaaiyon ke zakhm dard-e-zindagi ne bhar diye
tujhe bhi neend aa gayi mujhe bhi sabr aa gaya
pukaarti hain fursaten kahaan gayin vo sohbaten
zameen nigal gayi unhen ki aasmaan kha gaya

@ Muneer Niyazi | https://www.rekhta.org/couplets/main-to-muniir-aaiine-men-khud-ko-tak-kar-hairaan-huaa-muneer-niyazi-couplets | fav
میں تو منیرؔ آئینے میں خود کو تک کر حیران ہوا
یہ چہرہ کچھ اور طرح تھا پہلے کسی زمانے میں
~
main to 'munir' aaine mein khud ko tak kar hairaan hua
ye chehra kuchh aur tarah tha pehle kisi zamaane mein

@ Jaun Elia | https://www.rekhta.org/ghazals/apnaa-khaaka-lagtaa-huun-jaun-eliya-ghazals | fav
اپنا خاکہ لگتا ہوں
ایک تماشا لگتا ہوں
آئینوں کو زنگ لگا
اب میں کیسا لگتا ہوں
اب میں کوئی شخص نہیں
اس کا سایا لگتا ہوں
سارے رشتے تشنہ ہیں
کیا میں دریا لگتا ہوں
~
apna khaaka lagta hoon
ek tamaasha lagta hoon
aainon ko zang laga
ab main kaisa lagta hoon
ab main koi shakhs nahin
us ka saaya lagta hoon
saare rishte tishna hain
kya main dariya lagta hoon

@ Nawab Saif Ali Sayyaf | https://www.rekhta.org/ghazals/jab-yaad-tumhaarii-aatii-thii-ik-dard-saa-paidaa-hotaa-thaa-nwab-saif-ali-sayyaf-ghazals?sort=&lang=ur | fav
جب یاد تمہاری آتی تھی اک درد سا پیدا ہوتا تھا
کچھ بات نہ ہم سے بنتی تھی کچھ کام نہ اچھا ہوتا تھا
دل جانے والا تھا تو گیا کیوں غم کرتے کیوں پچھتاتے
جب ہاتھ سے اک شے کھو بیٹھے پھر ہاتھ ملے کیا ہوتا تھا
تھی درد کی جب تک دل میں کھٹک ہلتا تھا فلک لرزاں تھی زمیں
ہم آہیں جس دم بھرتے تھے اک محشر برپا ہوتا تھا
جس دن سے تمہیں دیکھا ہم نے آنکھوں میں ہے اب تک وہ نقشہ
جو بیچ میں تم نے ڈالا تھا اس پردے سے کیا ہوتا تھا
~
jab yaad tumhaari aati thi ik dard sa paida hota tha
kuchh baat na ham se banti thi kuchh kaam na achchha hota tha
dil jaane vaala tha to gaya kyun gham karte kyun pachhtaate
jab haath se ik shai kho baithe phir haath male kya hota tha
thi dard ki jab tak dil mein khatak hilta tha falak larzaan thi zameen
ham aahen jis dam bharte the ik mahshar barpa hota tha
jis din se tumhen dekha ham ne aankhon mein hai ab tak vo naqsha
jo beech mein tum ne daala tha us parde se kya hota tha

@ Meer Taqi Meer | https://www.rekhta.org/ghazals/mue-sahte-sahte-jafaa-kaariyaan-mir-taqi-mir-ghazals-137 | fav
تری آشنائی سے ہی حد ہوئی
بہت کی تھیں دنیا میں ہم یاریاں
~
tiri aashnaai se hi had hui
bahut ki thin duniya mein ham yaariyaan

@ Hayat Amrohvi | https://www.rekhta.org/ghazals/chhediye-saaz-e-zindagii-nagma-navaaz-ho-na-ho-hayat-amrohvi-ghazals | fav
دیکھیے قابل قبول اپنی نماز ہو نہ ہو
سجدہ تو کر جبین شوق در گہہ ناز ہو نہ ہو
چھیڑئیے ساز زندگی نغمہ نواز ہو نہ ہو
آہ تو کر کے دیکھیے سوز میں ساز ہو نہ ہو
~
dekhiye qaabil-e-qubool apni namaaz ho na ho
sajda to kar jabeen-e-shauq dar-gah-e-naaz ho na ho
chhediye saaz-e-zindagi naghma-navaaz ho na ho
aah to kar ke dekhiye soz mein saaz ho na ho

@ Qamar Badayuni | https://www.rekhta.org/ghazals/rafta-rafta-merii-aahon-men-asar-aa-hii-gayaa-qamar-badayuni-ghazals | fav
رفتہ رفتہ میری آہوں میں اثر آ ہی گیا
آتے آتے وہ ستم گر راہ پر آ ہی گیا
ہم تو بیٹھے ہی رہے اپنی اسیری کو لئے
بننے والا کام بے وہم و گماں بنتا گیا
خیر وہ دشمن نہ ہوں نفرت تو کرنے ہی لگے
کچھ نہ کچھ دشمن کی صحبت کا اثر آ ہی گیا
یہ تو سچ ہے وصل کا دن میری قسمت میں کہاں
فرض کر لو بھولے دھوکے سے اگر آ ہی گیا
~
rafta rafta meri aahon mein asar aa hi gaya
aate aate vo sitamgar raah par aa hi gaya
ham to baithe hi rahe apni aseeri ko liye
banne vaala kaam be-vahm-o-gumaan banta gaya
khair vo dushman na hon nafrat to karne hi lage
kuchh na kuchh dushman ki sohbat ka asar aa hi gaya
ye to sach hai vasl ka din meri qismat mein kahaan
farz kar lo bhoole dhoke se agar aa hi gaya

@ Munir Arzoo | https://www.rekhta.org/ghazals/zer-e-zamiin-rahe-na-tah-e-aasmaan-rahe-munir-arzoo-ghazals | fav
زیر زمیں رہے نہ تہہ آسماں رہے
عالم وہ کوئی اور ہی تھا ہم جہاں رہے
وہ مہربان ہو کے جو پوچھیں بھی حال زار
قابو میں دل رہے نہ کہے میں زباں رہے
تیور دکھائے اس نے کچھ ایسے کہ ہم منیرؔ
منہ میں زبان ہوتے ہوئے بے زباں رہے
~
zer-e-zameen rahe na tah-e-aasmaan rahe
aalam vo koi aur hi tha ham jahaan rahe
vo mehrbaan ho ke jo poochhen bhi haal-e-zaar
qaabu mein dil rahe na kahe mein zabaan rahe
tevar dikhaaye us ne kuchh aise ki ham 'munir'
munh mein zabaan hote hue be-zabaan rahe

@ Zarwa Roy | https://www.rekhta.org/ghazals/ai-shab-e-dil-figaar-aahista-zarwa-roy-ghazals | fav
معجزے ہوں گے صبر کے بدلے
اے دل بے قرار آہستہ
دن کہیں رات میں نہ ڈھل جائے
اپنی زلفیں سنوار آہستہ
~
mojize honge sabr ke badle
ai dil-e-beqaraar aahista
din kahin raat mein na dhal jaaye
apni zulfen sanvaar aahista

@ Sanjay Shukla Talkh | https://www.rekhta.org/ghazals/merii-aahon-kii-ghataa-chhaaii-thii-sanjay-shukla-talkh-ghazals | fav
کوئی تو بات مری بھی سن لے
خامشی زور سے چلائی تھی
تو نے کیوں زہر پلایا مجھ کو
کیا مری بات میں سچائی تھی
آئنہ سے میں بھلا کیا کہتا
میری دشمن مری بینائی تھی
تو نہ تھا پر میں اکیلا تو نہ تھا
ساتھ میرے مری تنہائی تھی
~
koi to baat miri bhi sun le
khaamushi zor se chillaai thi
tu ne kyun zehr pilaaya mujh ko
kya miri baat mein sachchaai thi
aaina se main bhala kya kehta
meri dushman miri beenaai thi
tu na tha par main akela to na tha
saath mere miri tanhaai thi

@ Qamar Badayuni | https://www.rekhta.org/ghazals/siine-ko-chaak-kar-ke-jigar-se-nikal-gaii-qamar-badayuni-ghazals | fav
سینے کو چاک کر کے جگر سے نکل گئی
ان کی نگاہ ناز چھری تھی کہ چل گئی
وہ صحبتیں وہ عیش وہ دن اب کہاں قمرؔ
ان کی نگاہ پھرتے ہی دنیا بدل گئی
~
seene ko chaak kar ke jigar se nikal gayi
un ki nigaah-e-naaz chhuri thi ki chal gayi
vo sohbaten vo aish vo din ab kahaan 'qamar'
un ki nigaah phirte hi duniya badal gayi

@ Iqbal Safipuri | https://www.rekhta.org/ghazals/bahaar-apnaa-dast-e-karam-jab-badhaae-iqbal-safipuri-ghazals | fav
کچھ ایسے مقام محبت بھی آئے
کہ دل رو دیا اور ہم مسکرائے
ان آنکھوں کی مستی کا عالم نہ پوچھو
تصور سے اکثر قدم لڑکھڑائے
بڑی چیز ہے اس کی گم کردہ راہی
جو منزل پہ ہو اور منزل نہ پائے
تری رہ گزر میں مسافر تو کیا ہیں
یہاں زندگی راستہ بھول جائے
~
kuchh aise maqaam-e-mohabbat bhi aaye
ki dil ro diya aur ham muskuraaye
in aankhon ki masti ka aalam na poochho
tasavvur se aksar qadam ladkhadaaye
badi cheez hai us ki gum-karda-raahi
jo manzil pe ho aur manzil na paaye
tiri rahguzar mein musaafir to kya hain
yahaan zindagi raasta bhool jaaye

@ Firaq Gorakhpuri | https://www.rekhta.org/ghazals/bahut-pahle-se-un-qadmon-kii-aahat-jaan-lete-hain-firaq-gorakhpuri-ghazals | fav
بہت پہلے سے ان قدموں کی آہٹ جان لیتے ہیں
تجھے اے زندگی ہم دور سے پہچان لیتے ہیں
جسے صورت بتاتے ہیں پتہ دیتی ہے سیرت کا
عبارت دیکھ کر جس طرح معنی جان لیتے ہیں
تجھے گھاٹا نہ ہونے دیں گے کاروبار الفت میں
ہم اپنے سر ترا اے دوست ہر احسان لیتے ہیں
فراقؔ اکثر بدل کر بھیس ملتا ہے کوئی کافر
کبھی ہم جان لیتے ہیں کبھی پہچان لیتے ہیں
~
bahut pehle se un qadmon ki aahat jaan lete hain
tujhe ai zindagi ham door se pehchaan lete hain
jise soorat bataate hain pata deti hai seerat ka
ibaarat dekh kar jis tarah maani jaan lete hain
tujhe ghaata na hone denge kaarobaar-e-ulfat mein
ham apne sar tira ai dost har ehsaan lete hain
'firaq' aksar badal kar bhes milta hai koi kaafir
kabhi ham jaan lete hain kabhi pehchaan lete hain

@ Kaif Bhopali | https://www.rekhta.org/ghazals/kaun-aaegaa-yahaan-koii-na-aayaa-hogaa-kaif-bhopali-ghazals | fav
دل ناداں نہ دھڑک اے دل ناداں نہ دھڑک
کوئی خط لے کے پڑوسی کے گھر آیا ہوگا
گل سے لپٹی ہوئی تتلی کو گرا کر دیکھو
آندھیو تم نے درختوں کو گرایا ہوگا
کھیلنے کے لیے بچے نکل آئے ہوں گے
چاند اب اس کی گلی میں اتر آیا ہوگا
کیفؔ پردیس میں مت یاد کرو اپنا مکاں
اب کے بارش نے اسے توڑ گرایا ہوگا
~
dil-e-naadaan na dhadak ai dil-e-naadaan na dhadak
koi khat le ke padosi ke ghar aaya hoga
gul se lipti hui titli ko gira kar dekho
aandhiyo tum ne darakhton ko giraaya hoga
khelne ke liye bachche nikal aaye honge
chaand ab us ki gali mein utar aaya hoga
'kaif' pardes mein mat yaad karo apna makaan
ab ke baarish ne use tod giraaya hoga

@ Gulzar | https://www.rekhta.org/ghazals/khushbuu-jaise-log-mile-afsaane-men-gulzar-ghazals | fav
خوشبو جیسے لوگ ملے افسانے میں
ایک پرانا خط کھولا انجانے میں
~
khushboo jaise log mile afsaane mein
ek puraana khat khola anjaane mein

@ Jan Nisar Akhtar | https://www.rekhta.org/ghazals/aahat-sii-koii-aae-to-lagtaa-hai-ki-tum-ho-jaan-nisar-akhtar-ghazals | fav
آہٹ سی کوئی آئے تو لگتا ہے کہ تم ہو
سایہ کوئی لہرائے تو لگتا ہے کہ تم ہو
جب شاخ کوئی ہاتھ لگاتے ہی چمن میں
شرمائے لچک جائے تو لگتا ہے کہ تم ہو
~
aahat si koi aaye to lagta hai ki tum ho
saaya koi lehraaye to lagta hai ki tum ho
jab shaakh koi haath lagaate hi chaman mein
sharmaaye lachak jaaye to lagta hai ki tum ho

@ Bashir Badr | https://www.rekhta.org/ghazals/merii-aankhon-men-tire-pyaar-kaa-aansuu-aae-bashir-badr-ghazals | fav
میری آنکھوں میں ترے پیار کا آنسو آئے
کوئی خوشبو میں لگاؤں تری خوشبو آئے
وقت رخصت کہیں تارے کہیں جگنو آئے
ہار پہنانے مجھے پھول سے بازو آئے
اس کی باتیں کہ گل و لالہ پہ شبنم برسے
سب کو اپنانے کا اس شوخ کو جادو آئے
اس نے چھو کر مجھے پتھر سے پھر انسان کیا
مدتوں بعد مری آنکھوں میں آنسو آئے
~
meri aankhon mein tire pyaar ka aansu aaye
koi khushboo main lagaaun tiri khushboo aaye
vaqt-e-rukhsat kahin taare kahin jugnu aaye
haar pehnaane mujhe phool se baazu aaye
us ki baaten ki gul-o-laala pe shabnam barse
sab ko apnaane ka us shokh ko jaadu aaye
us ne chhoo kar mujhe patthar se phir insaan kiya
muddaton baad miri aankhon mein aansu aaye

@ Akhtar Hoshiyarpuri | https://www.rekhta.org/ghazals/tuufaan-e-abr-o-baad-se-har-suu-namii-bhii-hai-akhtar-hoshiyarpuri-ghazals | fav
بیگانہ وار گزری چلی جا رہی ہے زیست
مڑ مڑ کے دوستوں کی طرح دیکھتی بھی ہے
~
begaana-vaar guzri chali ja rahi hai zeest
mud mud ke doston ki tarah dekhti bhi hai

@ Ashhad Bilal Ibn-E-Chaman | https://www.rekhta.org/ghazals/zakhm-e-furqat-ko-tirii-yaad-ne-bharne-na-diyaa-ashhad-bilal-ibn-e-chaman-ghazals | fav
ربط جو تجھ سے بنایا سو بنائے رکھا
تو ہی کیا تیرا تصور بھی بکھرنے نہ دیا
ضبط اتنا کہ چراغوں سے ہوئے محو کلام
یاد اتنی کہ تجھے دل سے اترنے نہ دیا
~
rabt jo tujh se banaaya so banaaye rakkha
tu hi kya tera tasavvur bhi bikharne na diya
zabt itna ki charaaghon se hue mahv-e-kalaam
yaad itni ki tujhe dil se utarne na diya

@ Alina Itrat | https://www.rekhta.org/couplets/koii-aavaaz-na-aahat-na-koii-halchal-hai-aleena-itrat-couplets | fav
کوئی آواز نہ آہٹ نہ کوئی ہلچل ہے
ایسی خاموشی سے گزرے تو گزر جائیں گے
~
koi aavaaz na aahat na koi halchal hai
aisi khaamoshi se guzre to guzar jaayenge

@ Saghar Siddiqui | https://www.rekhta.org/ghazals/nazar-nazar-be-qaraar-sii-hai-nafas-nafas-men-sharaar-saa-hai-saghar-siddiqui-ghazals | fav
نظر نظر بیقرار سی ہے نفس نفس میں شرار سا ہے
میں جانتا ہوں کہ تم نہ آؤ گے پھر بھی کچھ انتظار سا ہے
کبھی تو آؤ کبھی تو بیٹھو کبھی تو دیکھو کبھی تو پوچھو
تمہاری بستی میں ہم فقیروں کا حال کیوں سوگوار سا ہے
~
nazar nazar beqaraar si hai nafas nafas mein sharaar sa hai
main jaanta hoon ki tum na aaoge phir bhi kuchh intezaar sa hai
kabhi to aao kabhi to baitho kabhi to dekho kabhi to poochho
tumhaari basti mein ham faqeeron ka haal kyun sogvaar sa hai

@ Khurshid Ahmad Jami | https://www.rekhta.org/couplets/yaad-e-maazii-kii-pur-asraar-hasiin-galiyon-men-khurshid-ahmad-jami-couplets | fav
یاد ماضی کی پراسرار حسیں گلیوں میں
میرے ہم راہ ابھی گھوم رہا ہے کوئی
~
yaad-e-maazi ki pur-asraar haseen galiyon mein
mere hamraah abhi ghoom raha hai koi

@ Mansoor Usmani | https://www.rekhta.org/couplets/pahle-to-us-kii-yaad-ne-sone-nahiin-diyaa-mansoor-usmani-couplets | fav
پہلے تو اس کی یاد نے سونے نہیں دیا
پھر اس کی آہٹوں نے کہا جاگتے رہو
سجدوں میں ہے خلوص تو پھر چاندنی کے ساتھ
اترے گا آنگنوں میں خدا جاگتے رہو
تم بھی سنو کہ شہر خموشاں میں رات دن
سناٹے دے رہے ہیں صدا جاگتے رہو
~
pehle to us ki yaad ne sone nahin diya
phir us ki aahaton ne kaha jaagte raho
sajdon mein hai khuloos to phir chaandni ke saath
utrega aanganon mein khuda jaagte raho
tum bhi suno ki shehr-e-khamoshaan mein raat din
sannaate de rahe hain sada jaagte raho

@ Saleem Shahid | https://www.rekhta.org/ghazals/suuraj-zamiin-kii-kokh-se-baahar-bhii-aaegaa-saleem-shahid-ghazals | fav
پتھر کے ساتھ باندھ کے دریا میں ڈالیے
ورنہ یہ جسم ڈوب کے اوپر بھی آئے گا
~
patthar ke saath baandh ke dariya mein daaliye
varna ye jism doob ke oopar bhi aayega

@ Asad Bhopali | https://www.rekhta.org/ghazals/jab-zaraa-raat-huii-aur-mah-o-anjum-aae-asad-bhopali-ghazals | fav
اے مرے وعدہ شکن ایک نہ آنے سے ترے
دل کو بہکانے کئی تلخ توہم آئے
~
ai mire vaada-shikan ek na aane se tire
dil ko behkaane kai talkh tavahhum aaye

@ Azhar Inayati | https://www.rekhta.org/ghazals/ghar-to-hamaaraa-shoalon-ke-narge-men-aa-gayaa-azhar-inayati-ghazals | fav
ہونٹوں پہ غیبتوں کی خراشیں لیے ہوئے
یہ کون آئنوں کے قبیلے میں آ گیا
کچھ دیر تک تو اس سے مری گفتگو رہی
پھر یہ ہوا کہ وہ مرے لہجے میں آ گیا
~
honton pe ghibaton ki kharaashen liye hue
ye kaun aainon ke qabeele mein aa gaya
kuchh der tak to us se miri guftugu rahi
phir ye hua ki vo mire lehje mein aa gaya

@ Irfan Sattar | https://www.rekhta.org/ghazals/yahaan-takraar-e-saaat-ke-sivaa-kyaa-rah-gayaa-hai-irfan-sattar-ghazals | fav
تمہیں فرصت ہو دنیا سے تو ہم سے آ کے ملنا
ہمارے پاس فرصت کے سوا کیا رہ گیا ہے
بہت ممکن ہے کچھ دن میں اسے ہم ترک کر دیں
تمہارا قرب عادت کے سوا کیا رہ گیا ہے
بہت نادم کیا تھا ہم نے اک شیریں سخن کو
سو اب خود پر ندامت کے سوا کیا رہ گیا ہے
کہاں لے جائیں اے دل ہم تری وسعت پسندی
کہ اب دنیا میں وسعت کے سوا کیا رہ گیا ہے
سلامت ہے کوئی خواہش نہ کوئی یاد زندہ
بتا اے شام وحشت کے سوا کیا رہ گیا ہے
کسی آہٹ میں آہٹ کے سوا کچھ بھی نہیں اب
کسی صورت میں صورت کے سوا کیا رہ گیا ہے
ہمارے درمیاں ساری ہی باتیں ہو چکی ہیں
سو اب ان کی وضاحت کے سوا کیا رہ گیا ہے
بجا کہتے ہو تم ہونی تو ہو کر ہی رہے گی
تو ہونے کو قیامت کے سوا کیا رہ گیا ہے
شمار و بے شماری کے تردد سے گزر کر
مآل عشق وحدت کے سوا کیا رہ گیا ہے
~
tumhen fursat ho duniya se to ham se aa ke milna
hamaare paas fursat ke siva kya reh gaya hai
bahut mumkin hai kuchh din mein ise ham tark kar den
tumhaara qurb aadat ke siva kya reh gaya hai
bahut naadim kiya tha ham ne ik sheereen-sukhan ko
so ab khud par nadaamat ke siva kya reh gaya hai
kahaan le jaayen ai dil ham tiri vusat-pasandi
ki ab duniya mein vusat ke siva kya reh gaya hai
salaamat hai koi khvaahish na koi yaad zinda
bata ai shaam vahshat ke siva kya reh gaya hai
kisi aahat mein aahat ke siva kuchh bhi nahin ab
kisi soorat mein soorat ke siva kya reh gaya hai
hamaare darmiyaan saari hi baaten ho chuki hain
so ab un ki vazaahat ke siva kya reh gaya hai
baja kehte ho tum honi to ho kar hi rahegi
to hone ko qayaamat ke siva kya reh gaya hai
shumaar-o-be-shumaari ke taraddud se guzar kar
maal-e-ishq vahdat ke siva kya reh gaya hai

@ Javed Nasir | https://www.rekhta.org/ghazals/aahat-bhii-agar-kii-to-tah-e-zaat-nahiin-kii-javed-nasir-ghazals | fav
آہٹ بھی اگر کی تو تہہ ذات نہیں کی
لفظوں نے کئی دن سے کوئی بات نہیں کی
اظہار نہ آنکھیں نہ تحکم نہ قرینہ
لہجے نے بھی عرصے سے ملاقات نہیں کی
اصرار تھا ماتھے پہ نہ آنکھوں میں نمی تھی
تم نے تو رعایت بھی مرے ساتھ نہیں کی
ترتیب دیا اس کے لیے شور انا کو
ہم نے بھی کئی دن سے بہت رات نہیں کی
~
aahat bhi agar ki to tah-e-zaat nahin ki
lafzon ne kai din se koi baat nahin ki
izhaar na aankhen na tahakkum na qareena
lehje ne bhi arse se mulaaqaat nahin ki
israar tha maathe pe na aankhon mein nami thi
tum ne to riaayat bhi mire saath nahin ki
tarteeb diya us ke liye shor-e-ana ko
ham ne bhi kai din se bahut raat nahin ki

@ Irfan Siddiqi | https://www.rekhta.org/ghazals/gae-dinon-ke-darakhshanda-raabton-se-na-ruuth-irfan-siddiqi-ghazals | fav
خزاں کی زرد ہوائیں تری تلاش میں ہیں
چمن سے روٹھ درختوں کی ٹہنیوں سے نہ روٹھ
عزیز جان کھلی کھڑکیوں کی خوشبو کو
گلی سے ترک مراسم سہی گھروں سے نہ روٹھ
~
khizaan ki zard havaayen tiri talaash mein hain
chaman se rooth darakhton ki tehniyon se na rooth
aziz jaan khuli khidkiyon ki khushboo ko
gali se tark-e-maraasim sahi gharon se na rooth

@ Hammad Niyazi | https://www.rekhta.org/couplets/subh-savere-nange-paanv-ghaas-pe-chalnaa-aisaa-hai-hammad-niyazi-couplets | fav
صبح سویرے ننگے پاؤں گھاس پہ چلنا ایسا ہے
جیسے باپ کا پہلا بوسہ قربت جیسے ماؤں کی
~
subh savere nange paaon ghaas pe chalna aisa hai
jaise baap ka pehla bosa qurbat jaise maaon ki

@ Mohammad Alvi | https://www.rekhta.org/ghazals/aisaa-huaa-nahiin-hai-par-aisaa-na-ho-kahiin-mohammad-alvi-ghazals | fav
ایسا ہوا نہیں ہے پر ایسا نہ ہو کہیں
اس نے مجھے نہ دیکھ کے دیکھا نہ ہو کہیں
یہ کون جھانکتا ہے کواڑوں کی اوٹ سے
بتی بجھا کے دیکھ سویرا نہ ہو کہیں
~
aisa hua nahin hai par aisa na ho kahin
us ne mujhe na dekh ke dekha na ho kahin
ye kaun jhaankta hai kivaadon ki ot se
batti bujha ke dekh savera na ho kahin

@ Ahmad Nadeem Qasmi | https://www.rekhta.org/ghazals/andaaz-huu-ba-huu-tirii-aavaaz-e-paa-kaa-thaa-ahmad-nadeem-qasmi-ghazals-1 | fav
دل راکھ ہو چکا تو چمک اور بڑھ گئی
یہ تیری یاد تھی کہ عمل کیمیا کا تھا
~
dil raakh ho chuka to chamak aur badh gayi
ye teri yaad thi ki amal keemiya ka tha

@ Gulzar | https://www.rekhta.org/ghazals/din-kuchh-aise-guzaartaa-hai-koii-gulzar-ghazals | fav
دن کچھ ایسے گزارتا ہے کوئی
جیسے احساں اتارتا ہے کوئی
پیڑ پر پک گیا ہے پھل شاید
پھر سے پتھر اچھالتا ہے کوئی
~
din kuchh aise guzaarta hai koi
jaise ehsaan utaarta hai koi
ped par pak gaya hai phal shaayad
phir se patthar uchhaalta hai koi

@ Mirza Ghalib | https://www.rekhta.org/ghazals/aaiina-kyuun-na-duun-ki-tamaashaa-kahen-jise-mirza-ghalib-ghazals | fav
غالبؔ برا نہ مان جو واعظ برا کہے
ایسا بھی کوئی ہے کہ سب اچھا کہیں جسے
یا رب ہمیں تو خواب میں بھی مت دکھائیو
یہ محشر خیال کہ دنیا کہیں جسے
~
'ghalib' bura na maan jo vaaiz bura kahe
aisa bhi koi hai ki sab achchha kahen jise
ya rab hamein to khvaab mein bhi mat dikhaaiyo
ye mahshar-e-khayaal ki duniya kahen jise

@ Khumar Barabankavi | https://www.rekhta.org/ghazals/husn-jab-mehrbaan-ho-to-kyaa-kiijiye-khumar-barabankavi-ghazals | fav
حسن جب مہرباں ہو تو کیا کیجیے
عشق کے مغفرت کی دعا کیجیے
اس سلیقے سے ان سے گلہ کیجیے
جب گلہ کیجیے ہنس دیا کیجیے
دوسروں پر اگر تبصرہ کیجیے
سامنے آئنہ رکھ لیا کیجیے
آپ سکھ سے ہیں ترک تعلق کے بعد
اتنی جلدی نہ یہ فیصلہ کیجیے
زندگی کٹ رہی ہے بڑے چین سے
اور غم ہوں تو وہ بھی عطا کیجیے
کوئی دھوکا نہ کھا جائے میری طرح
ایسے کھل کے نہ سب سے ملا کیجیے
عقل و دل اپنی اپنی کہیں جب خمارؔ
عقل کی سنئے دل کا کہا کیجیے
~
husn jab mehrbaan ho to kya kijiye
ishq ke maghfirat ki dua kijiye
is saleeqe se un se gila kijiye
jab gila kijiye hans diya kijiye
doosron par agar tabsira kijiye
saamne aaina rakh liya kijiye
aap sukh se hain tark-e-taalluq ke baad
itni jaldi na ye faisla kijiye
zindagi kat rahi hai bade chain se
aur gham hon to vo bhi ata kijiye
koi dhoka na kha jaaye meri tarah
aise khul ke na sab se mila kijiye
aql-o-dil apni apni kahen jab 'khumar'
aql ki suniye dil ka kaha kijiye

@ Firaq Gorakhpuri | https://www.rekhta.org/ghazals/rukii-rukii-sii-shab-e-marg-khatm-par-aaii-firaq-gorakhpuri-ghazals-1 | fav
شب فراقؔ اٹھے دل میں اور بھی کچھ درد
کہوں یہ کیسے تری یاد رات بھر آئی
~
shab-e-'firaq' uthe dil mein aur bhi kuchh dard
kahun ye kaise tiri yaad raat bhar aai

@ Zeb Ghauri | https://www.rekhta.org/couplets/mirii-jagah-koii-aaiina-rakh-liyaa-hotaa-zeb-ghauri-couplets | fav
مری جگہ کوئی آئینہ رکھ لیا ہوتا
نہ جانے تیرے تماشے میں میرا کام ہے کیا
~
miri jagah koi aaina rakh liya hota
na jaane tere tamaashe mein mera kaam hai kya

@ Shakeb Jalali | https://www.rekhta.org/ghazals/gam-e-dil-hiita-e-tahriir-men-aataa-hii-nahiin-shakeb-jalali-ghazals | fav
یاد کے دائرے کیوں پھیلتے جاتے ہیں شکیبؔ
اس نے تالاب میں کنکر ابھی پھینکا ہی نہیں
برق کیوں ان کو جلانے پہ کمر بستہ ہے
میں تو چھاؤں میں کسی پیڑ کی بیٹھا ہی نہیں
کوئی بھولا ہوا چہرہ نظر آئے شاید
آئنہ غور سے تو نے کبھی دیکھا ہی نہیں
~
yaad ke daaire kyun phailte jaate hain 'shakeb'
us ne taalaab mein kankar abhi phenka hi nahin
barq kyun un ko jalaane pe kamar-basta hai
main to chhaaon mein kisi ped ki baitha hi nahin
koi bhoola hua chehra nazar aaye shaayad
aaina ghaur se tu ne kabhi dekha hi nahin

@ Ghulam Bhik Nairang | https://www.rekhta.org/ghazals/kat-gaii-be-muddaaa-saarii-kii-saarii-zindagii-ghulam-bhik-nairang-ghazals-3 | fav
آرزوئے زیست بھی یاں آرزوئے دید ہے
تو نہ پیارا ہو تو مجھ کو ہو نہ پیاری زندگی
یاں تو اے نیرنگؔ دونوں کے لیے ساماں نہیں
موت بھی مجھ پر گراں ہے گر ہے بھاری زندگی
~
aarzoo-e-zeest bhi yaan aarzoo-e-deed hai
tu na pyaara ho to mujh ko ho na pyaari zindagi
yaan to ai 'nairang' donon ke liye saamaan nahin
maut bhi mujh par giraan hai gar hai bhaari zindagi

@ Qamar Jalalvi | https://www.rekhta.org/ghazals/husn-kab-ishq-kaa-mamnuun-e-vafaa-hotaa-hai-qamar-jalalvi-ghazals | fav
چاندنی دیکھ کے یاد آتے ہیں کیا کیا وہ مجھے
چاند جب شب کو قمرؔ جلوہ نما ہوتا ہے
ضبط کرتا ہوں تو گھٹتا ہے قفس میں مرا دم
آہ کرتا ہوں تو صیاد خفا ہوتا ہے
~
chaandni dekh ke yaad aate hain kya kya vo mujhe
chaand jab shab ko 'qamar' jalva-numa hota hai
zabt karta hoon to ghutta hai qafas mein mira dam
aah karta hoon to sayyaad khafa hota hai
`;

// Makes spellings comparable: "jaey ga", "jaaega", "jayega" and "جاۓ گا" all fold to one form.
// ponytail: crude phonetic fold (every Roman vowel run becomes "a"), so a few loose matches slip in; swap for a real transliterator if the library grows large.
// loose=false keeps vowels, for whole-word topic matching ("aanā" must not count as "aaina").
export function fold(s: string, loose = true) {
  const t = s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u0640\u200c\u200d]/g, "") // accents, harakat, takhallus mark, joiners
    .replace(/[يىےۓئ]/g, "ی")
    .replace(/[ھۂة]/g, "ہ")
    .replace(/ك/g, "ک")
    .replace(/[أإآ]/g, "ا")
    .replace(/w/g, "v")
    .replace(/q/g, "k")
    .replace(/[^a-z\u0600-\u06ff]/g, "")
    .replace(/ی+/g, "ی");
  return (loose ? t.replace(/[aeiouy]+/g, "a") : t).replace(/([a-z])\1+/g, "$1");
}

// Topics: a poem has a topic when one of its words is one of these, in Urdu or Roman.
const topicWords: Record<string, string> = {
  Yaad: "yaad yad یاد یادیں یادوں",
  Aaina: "aaina aina aaine aainay ā.īne آئینہ آئنہ آئینے آئنے آئینوں آئنوں",
  Aadmi: "aadmi admi insaan insan آدمی انساں انسان",
  Aagahi: "aagahi agahi aa'gahi shaoor آگہی آگاہ شعور",
  Aah: "aah آہ آہیں آہوں",
  Khuda: "khuda ḳhudā allah maula خدا اللہ مولا رب",
  Dost: "dost dosti دوست دوستی دوستو دوستوں احباب",
  Ishq: "ishq mohabbat muhabbat pyar pyaar ulfat عشق محبت پیار الفت",
  Zindagi: "zindagi zindagī zeest زندگی زیست",
  Gham: "gham ġham dard dukh غم درد دکھ",
  Waqt: "waqt vaqt zamana zamāne وقت زمانہ زمانے",
  Dua: "dua duā دعا دعائیں",
  Khwab: "khwab khwaab خواب",
  Tanhai: "tanhai tanhā tanhā.ī tanha تنہائی تنہا اکیلا",
  Chaand: "chand chaand chāñd chāñdnī chandni چاند چاندنی",
  Aankh: "aankh āñkhoñ nazar nigah آنکھ آنکھیں آنکھوں نظر نگاہ",
  Hunar: "hunar ہنر",
  Zabt: "zabt sabr ضبط صبر",
  Wafa: "wafa vafa وفا",
  Maut: "maut موت",
};
const topicIndex = Object.entries(topicWords).map(([name, words]) => ({ name, forms: new Set(words.split(" ").map((w) => fold(w, false))) }));
export const topics = topicIndex.map((t) => t.name);
export const topicOf = (word: string) => topicIndex.find((t) => t.forms.has(fold(word, false)) || t.name.toLowerCase() === word.toLowerCase())?.name;

export type Poem = {
  poet: string;
  link?: string;
  best: boolean;
  fav: boolean;
  lines: string[];
  roman: string[];
  kind: "Ghazal" | "Sher";
  urdu: boolean;
  radeef: string;
  qafia: string[];
  topics: string[];
};

// Radeef = the words every second misra ends with; qafia = the rhyming word just before it.
function rhyme(lines: string[]) {
  const ends = lines.filter((_, i) => i % 2).map((l) => l.replace(/['"؟?،,]/g, "").trim().split(/\s+/));
  if (ends.length < 2) return { radeef: "", qafia: [] as string[] };
  const at = (w: string[], n: number) => fold(w[w.length - 1 - n] ?? "");
  let n = 0;
  while (ends.every((w) => w.length > n + 1 && at(w, n) === at(ends[0], n))) n++;
  return {
    radeef: ends[0].slice(ends[0].length - n).join(" "),
    qafia: [...new Set(ends.map((w) => w[w.length - 1 - n]))],
  };
}

function parse(block: string): Poem {
  const [head, ...body] = block.trim().split("\n").map((l) => l.trim());
  const fields = head.slice(1).split("|").map((f) => f.trim());
  const cut = body.indexOf("~");
  const lines = cut < 0 ? body : body.slice(0, cut);
  const roman = cut < 0 ? [] : body.slice(cut + 1);
  const words = [...lines, ...roman].join(" ").split(/[\s'"،؟?]+/).map((w) => fold(w, false));
  return {
    poet: fields.find((f) => f && !f.startsWith("http") && f !== "best" && f !== "fav") ?? "",
    link: fields.find((f) => f.startsWith("http")),
    best: fields.includes("best"),
    fav: fields.includes("fav"),
    lines,
    roman,
    kind: lines.length > 2 ? "Ghazal" : "Sher",
    urdu: /[\u0600-\u06ff]/.test(lines[0]),
    ...rhyme(lines),
    topics: topicIndex.filter((t) => words.some((w) => t.forms.has(w))).map((t) => t.name),
  };
}

export const poems = raw.trim().split(/\n\s*\n/).map(parse);
