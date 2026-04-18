"use client";

export default function Home() {
    const today = new Date().toDateString();

    const hanumanChalisa = `
जय हनुमान ज्ञान गुन सागर। जय कपीस तिहुँ लोक उजागर॥

राम दूत अतुलित बल धामा। अंजनिपुत्र पवन सुत नामा॥

महावीर बिक्रम बजरंगी। कुमति निवार सुमिति के संगी॥

कंचन वरन विराज सुवेसा। कानन कुंडल कुंचित केसा॥४॥


हाथ बज्र औ ध्वजा विराजै। काँधे मूँज जनेऊ साजै॥

शंकर सुवन केसरीनंदन। तेज प्रताप महा जग बंदन॥

विद्यावान गुनी अति चातुर। राम काज करिबे को आतुर॥

प्रभु चरित्र सुनिबे को रसिया। राम लखन सीता मन बसिया॥८॥


सूक्ष्म रूप धरि सियहि दिखावा। बिकट रूप धरि लंक जरावा॥

भीम रूप धरि असुर सँहारे। रामचंन्द्र के काज सँवारे॥

लाय सजीवन लखन जियाये। श्री रघुबीर हरषि उर लाये॥

रघुपति कीन्ही बहुत बड़ाई। तुम मम प्रिय भरत सम भाई॥१२॥


सहस बदन तुम्हरो जस गावैं। अस कहि श्रीपति कंठ लगावैं॥

सनकादिक ब्रह्मादि मुनीसा। नारद सारद सहित अहीसा॥

जम कुबेर दिगपाल जहाँ ते। कबि कोबिद कहि सके कहाँ ते॥

तुम उपकार सुग्रीवहिं कीन्हा। राम मिलाय राज पद दीन्हा॥१६॥


तुम्हरो मंत्र विभीषन माना। लंकेश्वर भये सब जग जाना॥

जुग सहस्त्र जोजन पर भानू। लील्यो ताहि मधुर फल जानू॥

प्रभु मुद्रिका मेलि मुख माहीं। जलधि लाँघि गये अचरज नाहीं॥

दु्र्गम काज जगत के जेते। सुगम अनुग्रह तुम्हरे तेते॥२०॥


राम दुआरे तुम रखवारे। होत न आज्ञा बिनु पैसारे॥

सब सुख लहैं तुम्हारी सरना। तुम रच्छक काहू को डर ना॥

आपन तेज सम्हारो आपै। तीनों लोक हाँक तें काँपै॥

भूत पिसाच निकट नहिं आवै। महावीर जब नाम सुनावैं॥२४॥


नासै रोग हरै सब पीरा। जपत निरंतर हनुमत बीरा॥

संकट तें हनुमान छुड़ावै। मन क्रम वचन ध्यान जो लावै॥

सब पर राम तपस्वीं राजा। तिन के काज सकल तुम साजा॥

और मनोरथ जो कोई लावै। सोइ अमित जीवन फल पावै॥२८॥


चारों जुग परताप तुम्हारा। है परसिद्ध जगत उजियारा॥

साधु संत के तुम रखबारे। असुर निकंदन राम दुलारे॥

अष्ट सिद्धि नौ निधि के दाता। अस बर दीन जानकी माता॥

राम रसायन तुम्हरे पासा। सदा रहो रघुपति के दासा॥३२॥


तुम्हरे भजन राम को पावै। जनम जनम के दुख बिसरावै॥

अंत काल रघुबर पुर जाई। जहाँ जन्म हरि भक्त कहाई॥

और देवता चित्त न धरई। हनुमत सेइ सर्ब सुख करई॥

संकट कटै मिटै सब पीरा। जो सुमिरैं हनुमत बलबीरा॥३६॥


जै जै जै हनुमान गोसाईं। कृपा करहु गुरू देव की नाईं॥

जो सत बार पाठ कर कोई। छूटहि बन्दि महासुख होई॥

जो यह पढै हनुमान चलीसा। होय सिद्धि साखी गौरीसा॥

तुलसीदास सदा हरि चेरा। कीजै नाथ हृदय महँ डेरा॥४०॥

\n
         \n   ॥ दोहा॥

    पवनतनय संकट हरन, मंगल मूरति रुप।
    
    राम लखन सीता सहित, हृदय बसहु सुर भूप॥


`;

    return (
        <main style={container}>
            <div style={card}>

                {/* Header */}
                <h1 style={title}>🙏 Daily Devotion</h1>
                <p style={date}>{today}</p>

                {/* Ritual */}
                <div style={section}>
                    <h2>🪔 Today’s Ritual</h2>
                    <p style={text}>
                        Light a diya, sit calmly, take 3 deep breaths and begin chanting.
                    </p>
                </div>

                {/* Audio */}
                <div style={section}>
                    <h3>🔊 Listen</h3>
                    <iframe
                        width="100%"
                        height="180"
                        src="https://www.youtube.com/embed/AETFvQonfV8"
                        title="Hanuman Chalisa"
                        style={{ borderRadius: 10 }}
                        allowFullScreen
                    />
                </div>

                {/* Lyrics */}
                <div style={section}>
                    <h3>📖 Hanuman Chalisa</h3>
                    <div style={lyricsBox}>
                        {hanumanChalisa.split("\n").map((line, i) => (
                            <p key={i} style={lineStyle}>{line}</p>
                        ))}
                    </div>
                </div>

            </div>
        </main>
    );
}

/* 🎨 Styles */

const container = {
    minHeight: "100vh",
    background: "linear-gradient(to bottom, #fff7ed, #fde68a)",
    display: "flex",
    justifyContent: "center",
    padding: 20,
};

const card = {
    width: "100%",
    maxWidth: 480,
    background: "#fff",
    borderRadius: 16,
    padding: 20,
    boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
};

const title = {
    textAlign: "center" as const,
    fontSize: 26,
    marginBottom: 5,
};

const date = {
    textAlign: "center" as const,
    color: "#666",
    marginBottom: 20,
};

const section = {
    marginBottom: 20,
};

const text = {
    color: "#444",
    lineHeight: 1.6,
};

const lyricsBox = {
    background: "#fff7ed",
    padding: 15,
    borderRadius: 10,
};

const lineStyle = {
    margin: "6px 0",
    lineHeight: 1.8,
    fontSize: 16,
};