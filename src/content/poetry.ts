// Poetry library for /off-the-clock/poetry, copied from Haris's Notion "Poetry" page.
//
// How to add: one entry per block, blocks separated by a blank line.
//   @ Poet name | https://rekhta link | best | fav     <- header: every field is optional
//   misra 1
//   misra 2                                              <- every two lines make one sher
//   ~                                                    <- optional: Roman lines follow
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

@ Ahmad Faraz | best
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

@ Hafeez Jalandhari | best
ham hī meñ thī na koī baat yaad na tum ko aa sake
tum ne hameñ bhulā diyā ham na tumheñ bhulā sake

@ Anwar Shuoor
achchhā ḳhāsā baiThe baiThe gum ho jaatā huuñ
ab maiñ aksar maiñ nahīñ rahtā tum ho jaatā huuñ

@ Akhtar Ansari
yād-e-māzī 'azāb hai yā-rab
chhīn le mujh se hāfiza merā

@ Nasir Kazmi
dil dhaḌakne kā sabab yaad aayā
vo tirī yaad thī ab yaad aayā

@ Gulzar
aap ke baa'd har ghaḌī ham ne
aap ke saath hī guzārī hai

@ Hasrat Mohani
nahīñ aatī to yaad un kī mahīnoñ tak nahīñ aatī
magar jab yaad aate haiñ to aksar yaad aate haiñ

@ Ahmad Faraz
aaj ik aur baras biit gayā us ke baġhair
jis ke hote hue hote the zamāne mere

@ Faiz Ahmad Faiz
tumhārī yaad ke jab zaḳhm bharne lagte haiñ
kisī bahāne tumheñ yaad karne lagte haiñ

@ Jaleel Manikpuri
tasadduq is karam ke maiñ kabhī tanhā nahīñ rahtā
ki jis din tum nahīñ aate tumhārī yaad aatī hai

@ Faiz Ahmad Faiz
''aap kī yaad aatī rahī raat bhar''
chāñdnī dil dukhātī rahī raat bhar

@ Jaleel Manikpuri
jaate ho ḳhudā-hāfiz haañ itnī guzārish hai
jab yaad ham aa jaa.eñ milne kī duā karnā

@ Momin Khan Momin
vo jo ham meñ tum meñ qarār thā tumheñ yaad ho ki na yaad ho
vahī yaanī va.ada nibāh kā tumheñ yaad ho ki na yaad ho

@ Ahmad Faraz
yaad aa.ī hai to phir TuuT ke yaad aa.ī hai
koī guzrī huī manzil koī bhūlī huī dost

@ Saqi Farooqi
ik yaad kī maujūdgī sah bhī nahīñ sakte
ye baat kisī aur se kah bhī nahīñ sakte

@ Ahmad Nadeem Qasmi
ik safīna hai tirī yaad agar
ik samundar hai mirī tanhā.ī

@ Ibn-e-Insha
vo rāteñ chāñd ke saath ga.iiñ vo bāteñ chāñd ke saath ga.iiñ
ab sukh ke sapne kyā dekheñ jab dukh kā sūraj sar par ho

@ Mahshar Inayati
un kā ġham un kā tasavvur un kī yaad
kaT rahī hai zindagī ārām se

@ Nasir Kazmi
is qadar royā huuñ terī yaad meñ
ā.īne āñkhoñ ke dhundle ho ga.e

@ Akhtar Saeed Khan
zindagī kyā hue vo apne zamāne vaale
yaad aate haiñ bahut dil ko dukhāne vaale

@ Qateel Shifai
ham use yaad bahut ā.eñge
jab use bhī koī Thukrā.egā

@ Ahmad Faraz
kitne nādāñ haiñ tire bhūlne vaale ki tujhe
yaad karne ke liye umr paḌī ho jaise

@ Sikandar Ali Wajd
jaane vaale kabhī nahīñ aate
jaane vāloñ kī yaad aatī hai

@ Zeb Ghauri
dil hai ki tirī yaad se ḳhālī nahīñ rahtā
shāyad hī kabhī maiñ ne tujhe yaad kiyā ho

@ Josh Malsiani
jis ko tum bhuul ga.e yaad kare kaun us ko
jis ko tum yaad ho vo aur kise yaad kare

@ Qateel Shifai
thak gayā maiñ karte karte yaad tujh ko
ab tujhe maiñ yaad aanā chāhtā huuñ

@ Iqbal Ashhar
aaj phir niiñd ko āñkhoñ se bichhaḌte dekhā
aaj phir yaad koī choT purānī aa.ī

@ Iftikhar Mughal
kisī sabab se agar boltā nahīñ huuñ maiñ
to yuuñ nahīñ ki tujhe sochtā nahīñ huuñ maiñ

@ Imam Bakhsh Nasikh
vo nahīñ bhūltā jahāñ jā.ūñ
haa.e maiñ kyā karūñ kahāñ jā.ūñ

@ Khumar Barabankavi
sunā hai hameñ vo bhulāne lage haiñ
to kyā ham unheñ yaad aane lage haiñ

@ Nasir Kazmi
zarā sī baat sahī terā yaad aa jaanā
zarā sī baat bahut der tak rulātī thī

@ Nida Fazli
tum se chhuT kar bhī tumheñ bhūlnā āsān na thā
tum ko hī yaad kiyā tum ko bhulāne ke liye

@ Firaq Gorakhpuri
ab to un kī yaad bhī aatī nahīñ
kitnī tanhā ho ga.iiñ tanhā.iyāñ

@ Shakeel Badayuni
un kā zikr un kī tamannā un kī yaad
vaqt kitnā qīmtī hai aaj kal

@ Meer Taqi Meer
yaad us kī itnī ḳhuub nahīñ 'mīr' baaz aa
nādān phir vo jī se bhulāyā na jā.egā

@ Ahmad Faraz
is zindagī meñ itnī farāġhat kise nasīb
itnā na yaad aa ki tujhe bhuul jaa.eñ ham

@ Jamal Ehsani
yaad rakhnā hī mohabbat meñ nahīñ hai sab kuchh
bhuul jaanā bhī baḌī baat huā kartī hai

@ Bahadur Shah Zafar
tum ne kiyā na yaad kabhī bhuul kar hameñ
ham ne tumhārī yaad meñ sab kuchh bhulā diyā

@ Shaikh Ibrahim Zauq
tum bhuul kar bhī yaad nahīñ karte ho kabhī
ham to tumhārī yaad meñ sab kuchh bhulā chuke

@ Nasir Kazmi
vo koī dost thā achchhe dinoñ kā
jo pichhlī raat se yaad aa rahā hai

@ Khumar Barabankavi
vahī phir mujhe yaad aane lage haiñ
jinheñ bhūlne meñ zamāne lage haiñ

@ Firaq Gorakhpuri
ġharaz ki kaaT diye zindagī ke din ai dost
vo terī yaad meñ hoñ yā tujhe bhulāne meñ

@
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

@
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

@
جس نے سمجھا ہو ہمیشہ دوستی کو کاروبار
دوستو وہ تو کسی کا دوست ہو سکتا نہیں
یاد کے شعلوں پہ جلتا ہے اگر میرا بدن
اوڑھ کر پھولوں کی چادر تو بھی سو سکتا نہیں
ایک دو دکھ ہوں تو پھر ان سے کروں جی بھر کے پیار
سب کو سینے سے لگا لوں یہ تو ہو سکتا نہیں

@
آدمی کا آدمی ہر حال میں ہمدرد ہو
اک توجہ چاہئے انساں کو انساں کی طرف

@ | best
میں آخر آدمی ہوں کوئی لغزش ہو ہی جاتی ہے
مگر اک وصف ہے مجھ میں دل آزاری نہیں کرتا
مرے بچے تجھے اتنا توکل راس آ جائے
کہ سر پر امتحاں ہے اور تیاری نہیں کرتا

@ Anis Moin
نہ جانے باہر بھی کتنے آسیب منتظر ہوں
ابھی میں اندر کے آدمی سے ڈرا ہوا ہوں

@ Nida Fazli
خوش حال گھر شریف طبیعت سبھی کا دوست
وہ شخص تھا زیادہ مگر آدمی تھا کم

@ Hosh Jaunpuri | best
خدا بدل نہ سکا آدمی کو آج بھی ہوشؔ
اور اب تک آدمی نے سیکڑوں خدا بدلے

@
ہم کو تم کو سب سے پہلے درمیاں رکھا گیا
پھر کہیں جا کر زمیں پر آسماں رکھا گیا
یعنی اول تم ہماری نیو میں رکھے گئے
یعنی اس بنیاد پر سارا جہاں رکھا گیا
کل ملا کر بس اسی اک بات کا دکھ ہے ہمیں
ہم یہاں کے تھے ہی کب ہم کو یہاں رکھا گیا

@
روپ رنگ ملتا ہے خد و خال ملتے ہیں
آدمی نہیں ملتا آدمی کے پیکر میں
کیا بتائیں ہم دل پر شادؔ کیا گزرتی ہے
غم چھپانا پڑتا ہے جب خوشی کے پیکر میں

@ Shaukat Pardesi
حسن اخلاص ہی نہیں ورنہ
آدمی آدمی تو آج بھی ہے

@
آدمی ہوں وصف پیغمبر نہ مانگ
مجھ سے میرے دوست میرا سر نہ مانگ

@
میرا بھی ایک باپ تھا اچھا سا ایک باپ
وہ جس جگہ پہنچ کے مرا تھا وہیں ہوں میں

@
رخ عالم کو پیش و پس نہ کر دیں یہ جنوں پیشہ
خدا نے آدمی کو وقفے وقفے سے پکارا ہے

@ Mirza Ghalib
بسکہ دشوار ہے ہر کام کا آساں ہونا
آدمی کو بھی میسر نہیں انساں ہونا
وائے دیوانگی شوق کہ ہر دم مجھ کو
آپ جانا ادھر اور آپ ہی حیراں ہونا
کی مرے قتل کے بعد اس نے جفا سے توبہ
ہائے اس زود پشیماں کا پشیماں ہونا
حیف اس چار گرہ کپڑے کی قسمت غالبؔ
جس کی قسمت میں ہو عاشق کا گریباں ہونا

@ | best
ہم نے مانا کہ تغافل نہ کرو گے لیکن
خاک ہو جائیں گے ہم تم کو خبر ہوتے تک

@
بے ہنر لوگ ہیں منظر عام پر
اور گوشہ نشیں با ہنر آدمی
پہلے رکھتا تھا سینے میں خوف خدا
آج رکھتا ہے دنیا کا ڈر آدمی
گرد میرے سبھی با ہنر لوگ ہیں
میں ہی کاوشؔ ہوں اک بے ہنر آدمی

@ Firaq Gorakhpuri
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

@
وقت رہتا نہیں کہیں ٹک کر
عادت اس کی بھی آدمی سی ہے

@
اگر شعور نہ ہو تو بہشت ہے دنیا
بڑے عذاب میں گزری ہے آگہی کے ساتھ

@
عمر جو بے خودی میں گزری ہے
بس وہی آگہی میں گزری ہے
آسرا ان کی رہبری ٹھہری
جن کی خود رہزنی میں گزری ہے

@
نہ خوشی دے تو کچھ دلاسہ دے
دوست جیسے ہو مجھ کو بہلا دے

@
ہوا نہ جانے کہاں لے گئی وہ تیر کہ جو
نشانے پر بھی نہ تھا اور کمان میں بھی نہ تھا
جمالؔ پہلی شناسائی کا وہ اک لمحہ
اسے بھی یاد نہ تھا میرے دھیان میں بھی نہ تھا

@ | best
تجھے ہے فکر میری مجھ سے بڑھ کر اے مرے مولا
مجھے درکار ہے جو شے فراہم ہوتی جاتی ہے
اٹھی کیا اک نگاہ لطف پھر اپنی طرف یارو
کہ ہر ٹوٹی ہوئی امید قائم ہوتی جاتی ہے
بڑا گھاٹے کا سودا ہے صداؔ یہ سانس لینا بھی
بڑھے ہے عمر جیوں جیوں زندگی کم ہوتی جاتی ہے

@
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

@
وہ مسرتوں کا ہجوم کیا جو طواف عشق و طرب کرے
وہ خوشی جو اوروں کو دے سکوں مجھے اس خوشی کی تلاش ہے
یہ جو پستیاں ہیں عروج کی یہ تباہیاں جو ہیں ذہن کی
کوئی راہ بر ہے تو آئے پھر انہیں رہبری کی تلاش ہے

@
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

@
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

@
کیا ہو سکے حساب کہ جب آگہی کہے
اب تک تو رائیگانی میں سارا سفر گیا
دست ہنر جھٹکتے ہی ضائع ہنر گیا
چارہ گری نہیں رہی جب چارہ گر گیا
ہستی سے مل گیا مجھے کچھ نیستی کا فہم
صحرا وہاں ملا جہاں دریا اتر گیا

@
اظہرؔ سماعتیں ہیں لطیفوں کی منتظر
محفل میں اپنے شعر کسے اب سنائیں ہم

@
آئی تھی چند گام اسی بے وفا کے ساتھ
پھر عمر بھر کو بھول گئی زندگی ہمیں

@
پھسل رہی ہے جوانی کی ریت مٹھی سے
گزر رہے ہیں مرے دن انہیں گزرنا ہے
مرا مزاج نہیں ہے مگر مجھے فیضانؔ
کسی کے واسطے اک عہد سے مکرنا ہے
میں چپ نہیں ہوں کسی مصلحت کے پیش نظر
میں جانتا ہوں کہاں اختلاف کرنا ہے

@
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

@
مجھ کو اپنا نہ سمجھ پھر بھی کوئی بات تو کر
باعث اجر ہے بیمار سے باتیں کرنا

@
جیسے جیسے آگہی بڑھتی گئی ویسے ظہیرؔ
ذہن و دل اک دوسرے سے منفصل ہوتے گئے

@
پانی پانی کر گئی مجھ کو قلندر کی یہ بات
تو جھکا جب غیر کے آگے نہ من تیرا نہ تن
اپنے من میں ڈوب کر پا جا سراغ زندگی
تو اگر میرا نہیں بنتا نہ بن اپنا تو بن

@ Mohammad Rafi Sauda
سوداؔ جو بے خبر ہے وہی یاں کرے ہے عیش
مشکل بہت ہے ان کو جو رکھتے ہیں آگہی

@
قتل گہہ میں یہ چراغاں ہے مرے دم سے بشیرؔ
مجھ کو دیکھا تو چمکنے لگے خنجر سارے

@
نگہ اگر ہو تو ہر ذرہ میں ہزاروں طور
نگہ اگر نہ ہو بالائے طور کچھ بھی نہیں

@
ترا وصل ہے مجھے بے خودی ترا ہجر ہے مجھے آگہی
ترا وصل مجھ کو فراق ہے ترا ہجر مجھ کو وصال ہے
میں ہوں در پر اس کے پڑا ہوا مجھے اور چاہیئے کیا بھلا
مجھے بے پری کا ہو کیا گلا مری بے پری پر و بال ہے
وہی میں ہوں اور وہی زندگی وہی صبح و شام کی سر خوشی
وہی میرا حسن خیال ہے وہی ان کی شان جمال ہے

@ Fana Nizami Kanpuri | fav
دنیائے تصور ہم آباد نہیں کرتے
یاد آتے ہو تم خود ہی ہم یاد نہیں کرتے
~
duniyā-e-tasavvur ham ābād nahīñ karte
yaad aate ho tum ḳhud hī ham yaad nahīñ karte

@ | fav
حرص دولت کی نہ عز و جاہ کی
بس تمنا ہے دل آگاہ کی

@ | fav
دل پر چوٹ پڑی ہے تب تو آہ لبوں تک آئی ہے
یوں ہی چھن سے بول اٹھنا تو شیشہ کا دستور نہیں

@ Umair Najmi | fav
کتاب عشق میں ہر آہ ایک آیت ہے
پر آنسوؤں کو حروف مقطعات سمجھ

@ Ameer Minai | fav
ضبط دیکھو ادھر نگاہ نہ کی
مر گئے مرتے مرتے آہ نہ کی

@ | fav
دل گئے ایماں گئے عقلیں گئیں جانیں گئیں
تم نے کیا کیا کر دکھایا اک نگاہ ناز سے
آہ کل تک وہ نوازش آج اتنی بے رخی
کچھ تو نسبت چاہئے انجام کو آغاز سے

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

@ | fav
محبت ہے اذیت ہے ہجوم یاس و حسرت ہے
جوانی اور اتنی دکھ بھری کیسی قیامت ہے

@ | fav
اس کے دہان تنگ کی تنگی نہ پوچھئے
اعجاز سمجھے بات جو منہ سے نکل گئی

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

@ | fav
میری قسمت سے قفس کا یا تو در کھلتا نہیں
در جو کھلتا ہے تو بند بال و پر کھلتا نہیں
رفتہ رفتہ ہی نقاب اٹھے گی روئے حسن سے
وہ تو وہ ہے ایک دم کوئی بشر کھلتا نہیں

@ Aziz Qaisi | https://www.rekhta.org/ghazals/aah-e-be-asar-niklii-naala-naa-rasaa-niklaa-aziz-qaisi-ghazals?sort=&lang=ur | fav
کاش وہ مریض غم یہ بھی دیکھتا عالم
چارہ گر یہ کیا گزری درد جب دوا نکلا
اہل خیر ڈوبے تھے نیکیوں کی مستی میں
جو خراب صہبا تھا بس وہ پارسا نکلا
خضر جان کر ہم نے جس سے راہ پوچھی تھی
آ کے بیچ جنگل میں کیا بتائیں کیا نکلا

@ | fav
نامراد دنیا میں رہ کے خوب بھر پائے
چل نکل چلیں اے دل کچھ نہیں یہاں اپنا

@ | fav
بوجھ لمحوں کا ہر اک سر پہ اٹھائے گزرا
کوئی اس شہر میں سستانے کو ٹھہرا ہی نہیں

@ | fav
زباں سے آہ نکلی دل سے نالہ آنکھوں سے آنسو
مگر اک تیری دھن ہے جو نکلتی ہی نہیں سر سے
ارے نادان سچا چاہنے والا نہیں ملتا
وو لیلیٰ تھی کہ جس کو مل گیا مجنوں مقدر سے
خدا کی شان مطلب آشنا ایسے بھی ہوتے ہیں
بتوں نے بن کے بت سجدہ کرایا پہلے بت گر سے
صفیؔ کو مسکرا کر دیکھ لو غصہ سے کیا حاصل
اسے تم زہر کیوں دیتے ہو جو مرتا ہے شکر سے

@ | fav
اپنے انداز سے اندازہ لگایا سب نے
مجھ کو یاروں نے غلط کر لیا تخمینے میں
ایک لمحے کو ہی آ جائے میسر کیفیؔ
وہ نظر جو مجھے دیکھے مرے آئینے میں

@ | fav
مشکل بہت پڑے گی برابر کی چوٹ ہے
آئینہ دیکھئے گا ذرا دیکھ بھال کے

@ | fav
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

@ | fav
خواب کا رشتہ حقیقت سے نہ جوڑا جائے
آئینہ ہے اسے پتھر سے نہ توڑا جائے

@ | fav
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

@ | fav
عشق کرنے میں کیا برائی ہے
ہاں کیا جائے بارہا کیا جائے

@ | fav
ارض و سما کہاں تری وسعت کو پا سکے
میرا ہی دل ہے وہ کہ جہاں تو سما سکے
قاصد نہیں یہ کام ترا اپنی راہ لے
اس کا پیام دل کے سوا کون لا سکے
گو بحث کر کے بات بٹھائی بھی کیا حصول
دل سے اٹھا غلاف اگر تو اٹھا سکے

@ | fav
پھر تمہیں نیند نہیں آنے کی
کہیں سن لی جو کہانی میری

@ Raza Hamdani | fav
اک بار جو ٹوٹے تو کبھی جڑ نہیں سکتا
آئینہ نہیں دل مگر آئینہ نما ہے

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

@ | fav
اب تو لے دے کے وہی شخص بچا ہے مجھ میں
مجھ کو مجھ سے جو جدا کر کے چھپا ہے مجھ میں
آئنہ یہ تو بتاتا ہے میں کیا ہوں لیکن
آئنہ اس پہ ہے خاموش کہ کیا ہے مجھ میں
اب تو بس جان ہی دینے کی ہے باری اے نورؔ
میں کہاں تک کروں ثابت کہ وفا ہے مجھ میں

@ | fav
یہ انکشاف ستاروں سے بھر گیا دامن
کسی نے اتنا کہا جب کہ وہ ہمارا نہیں
جو ریزہ ریزہ نہیں دل اسے نہیں کہتے
کہیں نہ آئینہ اس کو جو پارہ پارہ نہیں

@ | fav
کیا بات ہے کہ بات ہی دل کی ادا نہ ہو
مطلب کا میرے جیسے کوئی قافیہ نہ ہو

@ | fav
زندگی ضبط کی قائل ہے کہ سنتی ہی نہیں
ایسے زخموں کی صدائیں جو دوا چاہتے ہیں
ہم کہ خود‌ سوز ہیں جینے نہیں دیتے خود کو
تو میسر ہے تو کچھ تیرے سوا چاہتے ہیں

@ Arman Ahmad | fav
آپ کو خود کی نظر لگ جائے گی
آئنے سے فاصلہ رکھا کرو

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

@ Shahrukh Abeer | https://www.rekhta.org/ghazals/khud-se-jo-raabta-nahiin-karte-shahrukh-abeer-ghazals?lang=ur | fav
خود سے جو رابطہ نہیں کرتے
زندگی سے وفا نہیں کرتے

@ Jamal Ehsani | https://www.rekhta.org/ghazals/koii-mauzuu-ho-teraa-havaala-achchhaa-lagtaa-hai-jamal-ehsani-ghazals?lang=ur | fav
کوئی موضوع ہو تیرا حوالہ اچھا لگتا ہے
پھر اس کے بعد ہر چپ رہنے والا اچھا لگتا ہے

@ Jaleel Manikpuri | https://www.rekhta.org/ghazals/husn-kii-laaii-huii-ek-bhii-aafat-na-gaii-jaleel-manikpuri-ghazals?lang=ur | fav
حسن دل کش اسے کہتے ہیں کہ ہم ساری عمر
ان کو دیکھا کیے دیدار کی حسرت نہ گئی
میں زمانے میں ہوں آئینۂ تصویر جلیلؔ
کہ تصور سے کبھی یار کی صورت نہ گئی

@ | fav
فن کے کچھ اور بھی ہوتے ہیں تقاضے محسنؔ
ہر سخن گو تو سخن ور نہیں ہونے پاتا

@ Waseem Barelvi | https://www.rekhta.org/ghazals/aiina-shayari/apne-har-har-lafz-kaa-khud-aaina-ho-jaauungaa-waseem-barelvi-ghazals?sort=&lang=ur | fav
اپنے ہر ہر لفظ کا خود آئنہ ہو جاؤں گا
اس کو چھوٹا کہہ کے میں کیسے بڑا ہو جاؤں گا
تم گرانے میں لگے تھے تم نے سوچا ہی نہیں
میں گرا تو مسئلہ بن کر کھڑا ہو جاؤں گا

@ Rahat Indori | https://www.rekhta.org/ghazals/aiina-shayari/roz-taaron-ko-numaaish-men-khalal-padtaa-hai-rahat-indori-ghazals?sort=&lang=ur | fav
روز پتھر کی حمایت میں غزل لکھتے ہیں
روز شیشوں سے کوئی کام نکل پڑتا ہے
اس کی یاد آئی ہے سانسو ذرا آہستہ چلو
دھڑکنوں سے بھی عبادت میں خلل پڑتا ہے

@ Rajendra Kalkal | https://www.rekhta.org/ghazals/aiina-shayari/khvaab-aankhon-ko-hamaarii-jo-dikhaae-aaina-rajendra-kalkal-ghazals?sort=&lang=ur | fav
بانٹنا تو چاہتا ہے دکھ بزرگوں کے مگر
جھریوں کو کس طرح ان کی چھپائے آئنہ

@ Parveen Umm-e-Mushtaq | https://www.rekhta.org/ghazals/aiina-shayari/pahluu-o-pusht-o-siina-o-rukhsaar-aaina-parveen-umm-e-mushtaq-ghazals?sort=&lang=ur | fav
غش کھا کے گر پڑے نہ کہیں رعب حسن سے
اس واسطے ہے پشت بہ دیوار آئنہ
کس میں ہے آب و تاب سوا دیکھ لیجئے
اک بار اس کا چہرہ اور اک بار آئنہ

@ | fav
کن کن کو اپنا دوست سمجھتا رہا ہوں میں
ہنستا ہوں اپنا حلقۂ احباب دیکھ کر
اس کا مقام اور تھا حسامؔ دکھ ہوا
ان عام پتھروں میں وہ نایاب دیکھ کر

@ Sanaullah Zaheer | https://www.rekhta.org/ghazals/aiina-shayari/kuchh-is-liye-bhii-mujhe-aaina-pasand-nahiin-sanaullah-zaheer-ghazals?sort=&lang=ur | fav
تمہارے سامنے سچ بولنے سے رک گئے ہیں
ہمیں بتاؤ تمہیں اور کیا پسند نہیں
یہ اور بات کہ دل میں جگہ نہ دیں گے اسے
مگر وہ شخص ہمیں اب بھی نا پسند نہیں
ظہیرؔ اس کو بچانا ہے ڈوبنے سے مجھے
وہ دوست جس کو مرا تیرنا پسند نہیں

@ | fav
ستمگر بے وفا کوئی تو ہوگا
مرے محبوب سا کوئی تو ہوگا

@ | fav
بھنور میں چھوڑ دیا گرچہ نا خدا نے ظہیرؔ
نہ دیکھ پائے گا لیکن وہ ڈوبنا میرا

@ Naeem Akhtar Khadimi | https://www.rekhta.org/ghazals/aiina-shayari/tuu-kisii-aur-se-na-haaregaa-naeem-akhtar-khadimi-ghazals?sort=&lang=ur | fav
تو کسی اور سے نہ ہارے گا
تجھ کو تیرا غرور مارے گا

@ Wasif Ali Wasif | https://www.rekhta.org/ghazals/aiina-shayari/dil-un-se-jo-maangaa-to-pashemaan-hue-ham-wasif-ali-wasif-ghazals?sort=&lang=ur | fav
پہچان گئے تجھ کو زلیخائے زمانہ
بدنام ہوئے یوسف کنعان ہوئے ہم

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

@ Umair Samar | https://www.rekhta.org/ghazals/aiina-shayari/har-gunah-gaar-paarsaa-hogaa-umair-samar-ghazals?sort=&lang=ur | fav
ہر گنہگار پارسا ہوگا
یہ عدالت کا فیصلہ ہوگا
اس کو غدار مانا جائے گا
جس کے ہاتھوں میں آئنہ ہوگا

@ Sanaullah Zaheer | https://www.rekhta.org/ghazals/aiina-shayari/mujhe-to-tere-alaava-pata-kisii-kaa-nahiin-sanaullah-zaheer-ghazals?sort=&lang=ur | fav
مجھے تو تیرے علاوہ پتہ کسی کا نہیں
تو جانتا ہے میں تیرا ہوں یا کسی کا نہیں
اتار لیتا ہے سب کے نقوش سینے میں
یہ اور بات کہ یہ آئنہ کسی کا نہیں
اگر ملے تھے تو اک دن جدا بھی ہونا تھا
قصور اس میں ترا یا مرا کسی کا نہیں
ظہیرؔ ہم ہی چلاتے تھے روشنی کے تیر
ہمارے بعد تو یہ مشغلہ کسی کا نہیں

@ | fav
ہنر مندی کا دعویٰ مت کرو ساحلؔ کہ دنیا میں
جنہیں کچھ بھی نہیں آتا وہ سب کچھ کر نکلتے ہیں

@ Deepesh Sharma Soubhari | https://www.rekhta.org/ghazals/aiina-shayari/dhuul-aankhon-se-abhii-niklii-nahiin-deepesh-sharma-soubhari-ghazals?sort=&lang=ur | fav
یوں بھی تجھ کو بھولنا دشوار ہے
اور تجھ میں عیب بھی کوئی نہیں
دھوپ اتنی تیز تھی کہنا پڑا
سائے کی مجھ کو ضرورت ہی نہیں

@ Naeem Akhtar Khadimi | https://www.rekhta.org/ghazals/aiina-shayari/kahaa-ye-kis-ne-ki-chehra-nayaa-lagaao-mat-naeem-akhtar-khadimi-ghazals?sort=&lang=ur | fav
کہیں یہ دائرۂ طنز میں نہ آ جائے
ہمارے سامنے اس طرح مسکراؤ مت
عجب نہیں کہ یہ دنیا گلے میں آ جائے
بہت زیادہ گلے سے اسے لگاؤ مت

@ | fav
اک خواب رائیگاں کو سجانے نکل گئے
ہم بھی ہوا پہ نقش بنانے نکل گئے
آنکھوں کے آئنے میں لکھی تھیں اداسیاں
ہم مسکرا کے ان کو چھپانے نکل گئے

@ Naeem Akhtar Khadimi | https://www.rekhta.org/ghazals/aiina-shayari/use-har-rukh-se-todaa-jaa-rahaa-hai-naeem-akhtar-khadimi-ghazals?sort=&lang=ur | fav
جہاں تک مجھ سے مطلب ہے جہاں کو
وہیں تک مجھ کو پوچھا جا رہا ہے
زمانے پر بھروسہ کرنے والو
بھروسے کا زمانہ جا رہا ہے

@ Farhan Khan Farhan | https://www.rekhta.org/ghazals/aiina-shayari/silsila-tuutne-bikharne-kaa-farhan-khan-farhan-ghazals?sort=&lang=ur | fav
آپ کے ساتھ ہی ارادہ ہے
اب تو فرحانؔ جینے مرنے کا

@ Hayat Sheikhpurvi | https://www.rekhta.org/ghazals/aiina-shayari/insaan-ke-saath-jism-kaa-saaya-na-jaaegaa-hayat-sheikhpurvi-ghazals?sort=&lang=ur | fav
جانا ہے جس کو اٹھ کے مرے سامنے سے جائے
نظروں سے اب کسی کو گرایا نہ جائے گا
ہم آئنہ صفات ہیں چلمن صفت نہیں
دل میں جو ہے وہ ہم سے چھپایا نا جائے گا
کوئی خبر تو دے کہ نشانے پہ ہم بھی ہیں
اس کا پھر ایک تیر بھی ضائع نہ جائے گا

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

@ | fav
وہاں حرف و بیاں کے سب حوالے ٹوٹ جاتے ہیں
وہاں خاموش آنکھوں میں عجب اظہار رہتا ہے
وہاں مٹی کی صورت میں کوئی ملتا نہیں ہم کو
وہاں خود آئنہ بن کر ترا کردار رہتا ہے

@ | fav
خود نشانہ چلا ہے تیر کے پاس
یا نشانے کو تیر کھینچتا ہے
دست‌ مفلس تو ناتواں ہے نعیمؔ
مال و زر تو امیر کھینچتا ہے

@ | fav
وہ میری عیادت پر تیار نظر آئے
صد شکر کہ صحت کے آثار نظر آئے
میدان سیاست میں یہ گر ہی تو سب کچھ ہے
انکار کرو ایسے اقرار نظر آئے
اللہ کے اور بندوں کے بیچ میں حائل ہیں
ضامنؔ ہمیں کچھ ایسے دیں دار نظر آئے

@ | fav
بشرؔ یہ عشق تو جیسے کوئی کرامت ہے
مجھے تو دشت بھی دریا دکھائی دیتا ہے

@ Kausar Rizvi | https://www.rekhta.org/ghazals/aiina-shayari/ik-jhalak-kaa-faqat-zuhuur-huaa-kausar-rizvi-ghazals?sort=&lang=ur | fav
بے وفائی نہ کی مگر کوثرؔ
کچھ تو تھا اس لیے وہ دور ہوا

@ | fav
کوئی آئینہ میری ذات کا ہے
کسی کی ذات کا میں آئنہ ہوں
بہت آئے گئے دنیا میں اخترؔ
جو کہتے تھے کہ میں ہی تو خدا ہوں

@ | fav
کم سے کم اب آپ تو میرا ہنر پہچانئے
میں صدف ہی رہ گیا کتنوں کو گوہر کر دیا
جانتے ہیں ہم کہ وہ احسان مانیں گے نہیں
جن کو آتشؔ نے سراپا عشق میں تر کر دیا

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

@ | fav
جو گیا تھا چھوڑ کے بے سبب اسے درد دل کا پتہ نہیں
کہ چراغ یاد کا بام پر جو جلا تھا اب بھی بجھا نہیں

@ | fav
تکمیل فن کے نام پہ مٹتا رہا ہوں میں
نقصان دہ رہا ہے مجھے فائدہ مرا

@ | fav
سرخ رو خود کو کریں ہم آپ کو رسوا کریں
وقت ایسا دن نہ دکھلائے کہ ہم ایسا کریں

@ | fav
فکر کا یہ جانور پالا ہوا ہے شوق سے
کیا بتائیں اب تمہیں پیتا ہے کیا کھاتا ہے کیا

@ Atif Rais Siddiqui | https://www.rekhta.org/ghazals/aiina-shayari/aainon-par-jamii-aziyyat-hai-atif-rais-siddiqui-ghazals?sort=&lang=ur | fav
یاد اک درد مستقل عاطفؔ
یہ کہاں موسمی اذیت ہے

@ | fav
تری طلب کا دل آویز حادثہ ہم نے
بھلا دیا ہے کئی اور حادثوں کی طرح
نہیں کسی سے شکایت کہ بارہا ہم نے
خود اپنے گھر کو جلایا ہے مشعلوں کی طرح
یہی مزاج ہے اپنا کسی کا دل نہ دکھے
جدائیوں کو بھی چاہا ہے قربتوں کی طرح

@ | fav
ہونٹوں پہ ہنسی سینوں میں کہرام بپا ہے
دیوانوں نے جینے کا چلن سیکھ لیا ہے

@ Bekhud Dehlvi | fav
آئنہ دیکھ کر وہ یہ سمجھے
مل گیا حسن بے مثال ہمیں

@ | fav
وہ دوستی تو خیر اب نصیب دشمناں ہوئی
وہ چھوٹی چھوٹی رنجشوں کا لطف بھی چلا گیا
جدائیوں کے زخم درد زندگی نے بھر دیے
تجھے بھی نیند آ گئی مجھے بھی صبر آ گیا
پکارتی ہیں فرصتیں کہاں گئیں وہ صحبتیں
زمیں نگل گئی انہیں کہ آسمان کھا گیا

@ | fav
میں تو منیرؔ آئینے میں خود کو تک کر حیران ہوا
یہ چہرہ کچھ اور طرح تھا پہلے کسی زمانے میں

@ | fav
اپنا خاکہ لگتا ہوں
ایک تماشا لگتا ہوں
آئینوں کو زنگ لگا
اب میں کیسا لگتا ہوں
اب میں کوئی شخص نہیں
اس کا سایا لگتا ہوں
سارے رشتے تشنہ ہیں
کیا میں دریا لگتا ہوں

@ Nawab Saif Ali Sayyaf | https://www.rekhta.org/ghazals/jab-yaad-tumhaarii-aatii-thii-ik-dard-saa-paidaa-hotaa-thaa-nwab-saif-ali-sayyaf-ghazals?sort=&lang=ur | fav
جب یاد تمہاری آتی تھی اک درد سا پیدا ہوتا تھا
کچھ بات نہ ہم سے بنتی تھی کچھ کام نہ اچھا ہوتا تھا
دل جانے والا تھا تو گیا کیوں غم کرتے کیوں پچھتاتے
جب ہاتھ سے اک شے کھو بیٹھے پھر ہاتھ ملے کیا ہوتا تھا
تھی درد کی جب تک دل میں کھٹک ہلتا تھا فلک لرزاں تھی زمیں
ہم آہیں جس دم بھرتے تھے اک محشر برپا ہوتا تھا
جس دن سے تمہیں دیکھا ہم نے آنکھوں میں ہے اب تک وہ نقشہ
جو بیچ میں تم نے ڈالا تھا اس پردے سے کیا ہوتا تھا

@ | fav
تری آشنائی سے ہی حد ہوئی
بہت کی تھیں دنیا میں ہم یاریاں

@ | fav
دیکھیے قابل قبول اپنی نماز ہو نہ ہو
سجدہ تو کر جبین شوق در گہہ ناز ہو نہ ہو
چھیڑئیے ساز زندگی نغمہ نواز ہو نہ ہو
آہ تو کر کے دیکھیے سوز میں ساز ہو نہ ہو

@ | fav
رفتہ رفتہ میری آہوں میں اثر آ ہی گیا
آتے آتے وہ ستم گر راہ پر آ ہی گیا
ہم تو بیٹھے ہی رہے اپنی اسیری کو لئے
بننے والا کام بے وہم و گماں بنتا گیا
خیر وہ دشمن نہ ہوں نفرت تو کرنے ہی لگے
کچھ نہ کچھ دشمن کی صحبت کا اثر آ ہی گیا
یہ تو سچ ہے وصل کا دن میری قسمت میں کہاں
فرض کر لو بھولے دھوکے سے اگر آ ہی گیا

@ | fav
زیر زمیں رہے نہ تہہ آسماں رہے
عالم وہ کوئی اور ہی تھا ہم جہاں رہے
وہ مہربان ہو کے جو پوچھیں بھی حال زار
قابو میں دل رہے نہ کہے میں زباں رہے
تیور دکھائے اس نے کچھ ایسے کہ ہم منیرؔ
منہ میں زبان ہوتے ہوئے بے زباں رہے

@ | fav
معجزے ہوں گے صبر کے بدلے
اے دل بے قرار آہستہ
دن کہیں رات میں نہ ڈھل جائے
اپنی زلفیں سنوار آہستہ

@ | fav
کوئی تو بات مری بھی سن لے
خامشی زور سے چلائی تھی
تو نے کیوں زہر پلایا مجھ کو
کیا مری بات میں سچائی تھی
آئنہ سے میں بھلا کیا کہتا
میری دشمن مری بینائی تھی
تو نہ تھا پر میں اکیلا تو نہ تھا
ساتھ میرے مری تنہائی تھی

@ | fav
سینے کو چاک کر کے جگر سے نکل گئی
ان کی نگاہ ناز چھری تھی کہ چل گئی
وہ صحبتیں وہ عیش وہ دن اب کہاں قمرؔ
ان کی نگاہ پھرتے ہی دنیا بدل گئی

@ | fav
کچھ ایسے مقام محبت بھی آئے
کہ دل رو دیا اور ہم مسکرائے
ان آنکھوں کی مستی کا عالم نہ پوچھو
تصور سے اکثر قدم لڑکھڑائے
بڑی چیز ہے اس کی گم کردہ راہی
جو منزل پہ ہو اور منزل نہ پائے
تری رہ گزر میں مسافر تو کیا ہیں
یہاں زندگی راستہ بھول جائے

@ Firaq Gorakhpuri | fav
بہت پہلے سے ان قدموں کی آہٹ جان لیتے ہیں
تجھے اے زندگی ہم دور سے پہچان لیتے ہیں
جسے صورت بتاتے ہیں پتہ دیتی ہے سیرت کا
عبارت دیکھ کر جس طرح معنی جان لیتے ہیں
تجھے گھاٹا نہ ہونے دیں گے کاروبار الفت میں
ہم اپنے سر ترا اے دوست ہر احسان لیتے ہیں
فراقؔ اکثر بدل کر بھیس ملتا ہے کوئی کافر
کبھی ہم جان لیتے ہیں کبھی پہچان لیتے ہیں

@ | fav
دل ناداں نہ دھڑک اے دل ناداں نہ دھڑک
کوئی خط لے کے پڑوسی کے گھر آیا ہوگا
گل سے لپٹی ہوئی تتلی کو گرا کر دیکھو
آندھیو تم نے درختوں کو گرایا ہوگا
کھیلنے کے لیے بچے نکل آئے ہوں گے
چاند اب اس کی گلی میں اتر آیا ہوگا
کیفؔ پردیس میں مت یاد کرو اپنا مکاں
اب کے بارش نے اسے توڑ گرایا ہوگا

@ | fav
خوشبو جیسے لوگ ملے افسانے میں
ایک پرانا خط کھولا انجانے میں

@ | fav
آہٹ سی کوئی آئے تو لگتا ہے کہ تم ہو
سایہ کوئی لہرائے تو لگتا ہے کہ تم ہو
جب شاخ کوئی ہاتھ لگاتے ہی چمن میں
شرمائے لچک جائے تو لگتا ہے کہ تم ہو

@ | fav
میری آنکھوں میں ترے پیار کا آنسو آئے
کوئی خوشبو میں لگاؤں تری خوشبو آئے
وقت رخصت کہیں تارے کہیں جگنو آئے
ہار پہنانے مجھے پھول سے بازو آئے
اس کی باتیں کہ گل و لالہ پہ شبنم برسے
سب کو اپنانے کا اس شوخ کو جادو آئے
اس نے چھو کر مجھے پتھر سے پھر انسان کیا
مدتوں بعد مری آنکھوں میں آنسو آئے

@ | fav
بیگانہ وار گزری چلی جا رہی ہے زیست
مڑ مڑ کے دوستوں کی طرح دیکھتی بھی ہے

@ | fav
ربط جو تجھ سے بنایا سو بنائے رکھا
تو ہی کیا تیرا تصور بھی بکھرنے نہ دیا
ضبط اتنا کہ چراغوں سے ہوئے محو کلام
یاد اتنی کہ تجھے دل سے اترنے نہ دیا

@ Alina Itrat | fav
کوئی آواز نہ آہٹ نہ کوئی ہلچل ہے
ایسی خاموشی سے گزرے تو گزر جائیں گے

@ | fav
نظر نظر بیقرار سی ہے نفس نفس میں شرار سا ہے
میں جانتا ہوں کہ تم نہ آؤ گے پھر بھی کچھ انتظار سا ہے
کبھی تو آؤ کبھی تو بیٹھو کبھی تو دیکھو کبھی تو پوچھو
تمہاری بستی میں ہم فقیروں کا حال کیوں سوگوار سا ہے

@ | fav
یاد ماضی کی پراسرار حسیں گلیوں میں
میرے ہم راہ ابھی گھوم رہا ہے کوئی

@ | fav
پہلے تو اس کی یاد نے سونے نہیں دیا
پھر اس کی آہٹوں نے کہا جاگتے رہو
سجدوں میں ہے خلوص تو پھر چاندنی کے ساتھ
اترے گا آنگنوں میں خدا جاگتے رہو
تم بھی سنو کہ شہر خموشاں میں رات دن
سناٹے دے رہے ہیں صدا جاگتے رہو

@ | fav
پتھر کے ساتھ باندھ کے دریا میں ڈالیے
ورنہ یہ جسم ڈوب کے اوپر بھی آئے گا

@ | fav
اے مرے وعدہ شکن ایک نہ آنے سے ترے
دل کو بہکانے کئی تلخ توہم آئے

@ | fav
ہونٹوں پہ غیبتوں کی خراشیں لیے ہوئے
یہ کون آئنوں کے قبیلے میں آ گیا
کچھ دیر تک تو اس سے مری گفتگو رہی
پھر یہ ہوا کہ وہ مرے لہجے میں آ گیا

@ | fav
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

@ | fav
آہٹ بھی اگر کی تو تہہ ذات نہیں کی
لفظوں نے کئی دن سے کوئی بات نہیں کی
اظہار نہ آنکھیں نہ تحکم نہ قرینہ
لہجے نے بھی عرصے سے ملاقات نہیں کی
اصرار تھا ماتھے پہ نہ آنکھوں میں نمی تھی
تم نے تو رعایت بھی مرے ساتھ نہیں کی
ترتیب دیا اس کے لیے شور انا کو
ہم نے بھی کئی دن سے بہت رات نہیں کی

@ | fav
خزاں کی زرد ہوائیں تری تلاش میں ہیں
چمن سے روٹھ درختوں کی ٹہنیوں سے نہ روٹھ
عزیز جان کھلی کھڑکیوں کی خوشبو کو
گلی سے ترک مراسم سہی گھروں سے نہ روٹھ

@ | fav
صبح سویرے ننگے پاؤں گھاس پہ چلنا ایسا ہے
جیسے باپ کا پہلا بوسہ قربت جیسے ماؤں کی

@ | fav
ایسا ہوا نہیں ہے پر ایسا نہ ہو کہیں
اس نے مجھے نہ دیکھ کے دیکھا نہ ہو کہیں
یہ کون جھانکتا ہے کواڑوں کی اوٹ سے
بتی بجھا کے دیکھ سویرا نہ ہو کہیں

@ | fav
دل راکھ ہو چکا تو چمک اور بڑھ گئی
یہ تیری یاد تھی کہ عمل کیمیا کا تھا

@ | fav
دن کچھ ایسے گزارتا ہے کوئی
جیسے احساں اتارتا ہے کوئی
پیڑ پر پک گیا ہے پھل شاید
پھر سے پتھر اچھالتا ہے کوئی

@ Mirza Ghalib | fav
غالبؔ برا نہ مان جو واعظ برا کہے
ایسا بھی کوئی ہے کہ سب اچھا کہیں جسے
یا رب ہمیں تو خواب میں بھی مت دکھائیو
یہ محشر خیال کہ دنیا کہیں جسے

@ Khumar Barabankavi | fav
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

@ Firaq Gorakhpuri | fav
شب فراقؔ اٹھے دل میں اور بھی کچھ درد
کہوں یہ کیسے تری یاد رات بھر آئی

@ | fav
مری جگہ کوئی آئینہ رکھ لیا ہوتا
نہ جانے تیرے تماشے میں میرا کام ہے کیا

@ | fav
یاد کے دائرے کیوں پھیلتے جاتے ہیں شکیبؔ
اس نے تالاب میں کنکر ابھی پھینکا ہی نہیں
برق کیوں ان کو جلانے پہ کمر بستہ ہے
میں تو چھاؤں میں کسی پیڑ کی بیٹھا ہی نہیں
کوئی بھولا ہوا چہرہ نظر آئے شاید
آئنہ غور سے تو نے کبھی دیکھا ہی نہیں

@ | fav
آرزوئے زیست بھی یاں آرزوئے دید ہے
تو نہ پیارا ہو تو مجھ کو ہو نہ پیاری زندگی
یاں تو اے نیرنگؔ دونوں کے لیے ساماں نہیں
موت بھی مجھ پر گراں ہے گر ہے بھاری زندگی

@ | fav
چاندنی دیکھ کے یاد آتے ہیں کیا کیا وہ مجھے
چاند جب شب کو قمرؔ جلوہ نما ہوتا ہے
ضبط کرتا ہوں تو گھٹتا ہے قفس میں مرا دم
آہ کرتا ہوں تو صیاد خفا ہوتا ہے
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
