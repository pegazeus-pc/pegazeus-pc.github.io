const TRI_KEYS = ['111','100','010','001','000','011','101','110'];
const TRI_NAMES = ['Heaven','Thunder','Water','Mountain','Earth','Wind','Fire','Lake'];
const KW = [
[1,34,5,26,11,9,14,43],
[25,51,3,27,24,42,21,17],
[6,40,29,4,7,59,64,47],
[33,62,39,52,15,53,56,31],
[12,16,8,23,2,20,35,45],
[44,32,48,18,46,57,50,28],
[13,55,63,22,36,37,30,49],
[10,54,60,41,19,61,38,58]
];
const HEX = {
1:["The Creative","乾","Qián","Pure drive and initiative. Begin boldly, but steer the force toward something worth doing. Strength without direction wears itself out."],
2:["The Receptive","坤","Kūn","Yielding, supportive, devoted. Success comes from following and nurturing, not from leading. Let others go first and be generous with space."],
3:["Difficult Beginnings","屯","Zhūn","Things start in confusion, like a seed pushing through soil. Do not force a result. Find allies, set up some structure and keep going."],
4:["Youthful Folly","蒙","Méng","Inexperience, or a mind not yet clear. Look for a teacher and ask sincerely, once. Repeated asking in bad faith gets no answer."],
5:["Waiting","需","Xū","Patience with confidence. The moment is not ripe, so eat, rest and stay steady. Danger ahead is crossed by not rushing it."],
6:["Conflict","訟","Sòng","A dispute with no easy winner. Stay honest, avoid pushing it to the bitter end and bring in a fair third party. Do not cross big water now."],
7:["The Army","師","Shī","Many people moving as one need discipline and a leader they trust. Be organised, be just and keep the purpose clear."],
8:["Holding Together","比","Bǐ","Bonding and alliance. Join with people who share your direction, and do it sincerely and early. Check your own steadiness first."],
9:["Small Taming","小畜","Xiǎo Chù","Gentle restraint. Clouds gather but rain has not fallen. Progress comes through small accumulations and patience, not a big push."],
10:["Treading","履","Lǚ","Walking behind something dangerous. With courtesy and awareness you can step on the tiger's tail and come to no harm. Mind your manners and your footing."],
11:["Peace","泰","Tài","Heaven and earth meeting: harmony and flow. Enjoy it and share it, and use the calm to prepare, because cycles turn."],
12:["Standstill","否","Pǐ","Things are blocked and communication has failed. Do not force your way. Withdraw into your values, save your strength and wait for it to pass."],
13:["Fellowship","同人","Tóng Rén","People united by a common cause in the open. Look past small circles. Real fellowship is wide and honest."],
14:["Great Possession","大有","Dà Yǒu","Abundance and strong position. Hold it with modesty and use it well, and it grows. Pride is the only real danger."],
15:["Modesty","謙","Qiān","A high mountain hidden within the earth. Humility evens things out and brings a good ending. Take less than your share and speak less than you know."],
16:["Enthusiasm","豫","Yù","Joy, music and momentum that move people together. Prepare well and act while the mood carries. Keep a clear head under the excitement."],
17:["Following","隨","Suí","Adapt and go with what is worth following. Choose carefully whom or what you follow, and be someone worth following in turn."],
18:["Repairing","蠱","Gǔ","Something has decayed from neglect. Clean it up at the root. Think carefully before you start and stay attentive after you finish."],
19:["Approach","臨","Lín","Something good is drawing near and gaining strength. Act while the tide is rising. It will not last forever, so use it well."],
20:["Contemplation","觀","Guān","A view from a tower. Observe carefully and let yourself be observed as an example. Look at the whole picture before acting."],
21:["Biting Through","噬嗑","Shì Kè","An obstruction like something stuck between the teeth. Remove it firmly and fairly. Clear action and clear consequences settle it."],
22:["Grace","賁","Bì","Beauty and polish. Presentation matters here, but it adorns substance and cannot replace it. Small refinements work better than big ones."],
23:["Splitting Apart","剝","Bō","Things are eroding from below. This is not a time to start anything. Stay still, protect what you can and let the collapse run its course."],
24:["Return","復","Fù","The turning point. After decline the light comes back, gently. Do not hurry. Let the new start grow, and welcome it quietly."],
25:["Innocence","無妄","Wú Wàng","Act naturally and without scheming. Straight intention works. Calculating for a result is what spoils it."],
26:["Great Taming","大畜","Dà Chù","Strong power held in reserve. Store up knowledge and strength and do not spend it yet. Good things come from persevering and from nourishing yourself."],
27:["Nourishment","頤","Yí","The jaws. Mind what you take in, whether food, ideas or company, and what you put out in words. Care for yourself and for those you feed."],
28:["Great Excess","大過","Dà Guò","The ridgepole is bending under too much weight. The situation is extraordinary and calls for extraordinary measures. Have somewhere to go and act with resolve."],
29:["The Abyss","坎","Kǎn","Danger on danger, like a deep ravine. Stay sincere and keep moving like water, which fills every hollow and flows on. Do not let fear harden you."],
30:["Clinging Fire","離","Lí","Brightness that needs fuel and something to hold to. Cultivate clarity and a gentle, receptive nature. Be careful whom you attach to."],
31:["Influence","咸","Xián","Mutual attraction and response. Stay open and receptive, and let feeling lead. Courtship, friendship and persuasion all work through sincere response."],
32:["Duration","恆","Héng","Lasting commitment. Hold to your course while still moving with change. Endurance comes from steady direction, not from standing still."],
33:["Retreat","遯","Dùn","A strategic withdrawal. Step back in good order before things close in. It is not defeat but a way to keep your strength."],
34:["Great Power","大壯","Dà Zhuàng","Strength is on your side. The test is not to use it just because you can. Power is best shown when it is held to what is right."],
35:["Progress","晉","Jìn","The sun rising over the earth. Advancement, recognition and clear visibility. Let others see your good work and accept the support offered."],
36:["Darkening of the Light","明夷","Míng Yí","The light is hidden under hostile conditions. Keep your inner brightness and do not show it to those who would snuff it out. Endure and adapt."],
37:["Family","家人","Jiā Rén","The household. Clear roles, warmth and consistency at home are the root of order everywhere. Start close to home."],
38:["Opposition","睽","Kuí","Things pull apart and viewpoints differ. Do not force agreement. Small things can still be done together, and difference can be productive."],
39:["Obstruction","蹇","Jiǎn","The path is blocked ahead and you are crippled for the moment. Stop, reflect and look inward. Seek help from a wise person and do not go on blindly."],
40:["Deliverance","解","Xiè","Release from tension, like a thunderstorm breaking. Settle things quickly, forgive and move on. Do not linger once it is done."],
41:["Decrease","損","Sǔn","Reducing and giving up. Sincerity matters more than quantity, and a small offering is enough. Simplify and trim what is excess."],
42:["Increase","益","Yì","Benefit flows to you and through you. A good time to begin something and to cross difficult ground. Share the gain."],
43:["Breakthrough","夬","Guài","Time to make a resolute declaration. Be decisive and open without resorting to force. Do not let the remaining difficulty back in."],
44:["Coming to Meet","姤","Gòu","An unexpected encounter, often one that looks attractive. It can overtake you if you let it. Be wary of what intrudes and keep your boundaries."],
45:["Gathering","萃","Cuì","People coming together around a centre. Gather with sincerity, make an offering, and prepare for the unexpected. Strong leadership holds the group."],
46:["Pushing Upward","升","Shēng","Steady growth like a tree rising. Move up gently and gradually, meeting a helpful person. Effort now pays off without strain."],
47:["Exhaustion","困","Kùn","Worn down, with resources gone. Words will not help, so keep your inner steadiness and your composure. This pressure tests character."],
48:["The Well","井","Jǐng","A shared source that never runs dry. Tend what everyone depends on and keep the bucket and rope in order. Do not stop just before the water."],
49:["Revolution","革","Gé","Like a skin being shed. Change works when the time is ripe and trust has been earned. Explain it, then do it thoroughly."],
50:["The Cauldron","鼎","Dǐng","A vessel that transforms raw material into nourishment. Refine your work and honour what is worthy. Good fortune comes through cultivating real value."],
51:["Thunder","震","Zhèn","A shock that startles. Stay composed and keep going, because the fear passes. Use it to look at yourself."],
52:["Keeping Still","艮","Gèn","The mountain. Stop, rest the body and quiet the mind. Act only when you are clear and let the rest wait."],
53:["Gradual Progress","漸","Jiàn","Slow, orderly growth like a tree on a mountain. Do not skip steps. Lasting results, including in relationships, take their natural time."],
54:["The Marrying Maiden","歸妹","Guī Mèi","An uncertain position where you are not in charge. Be careful about commitments made without a firm footing. Hold back and watch where this leads."],
55:["Abundance","豐","Fēng","Fullness at midday. Enjoy it and use it, while knowing the sun moves on. Do not grieve over what will pass. Act while there is light."],
56:["The Wanderer","旅","Lǚ","A traveller far from home and without standing. Stay modest, careful and courteous. Do not linger in disputes. Take what is offered quietly."],
57:["Gentle Wind","巽","Xùn","Wind penetrates everywhere by persistence, not force. Work in small, steady and repeated ways, and defer to clear leadership."],
58:["Joy","兌","Duì","Two lakes feeding each other: shared delight. Real joy comes from honest conversation and mutual learning, not from flattery."],
59:["Dispersal","渙","Huàn","Rigid blocks dissolve, like ice melting in spring. Break through the barriers of ego and separation and gather again around a shared purpose."],
60:["Limitation","節","Jié","Boundaries that give shape. Sensible limits help, but harsh ones become bitter. Set a measure you can actually keep."],
61:["Inner Truth","中孚","Zhōng Fú","Sincerity that reaches even the hardest to reach. Real trust and an open heart carry further than any argument. Be inwardly true."],
62:["Small Excess","小過","Xiǎo Guò","Attend to the small and the humble. Do not reach too high. A bird that flies low is safer. Be careful in conduct and modest in ambition."],
63:["After Completion","既濟","Jì Jì","Everything is in its place and order has been reached. Stay alert. This is the moment when disorder begins to creep back in."],
64:["Before Completion","未濟","Wèi Jì","Almost across, but not quite. Be careful at the very end, like a fox with its tail in the water. Stay steady and you can still complete it."]
};
const LINE_MEANING = [
"Line 1, the beginning: the situation is still hidden or early. Do not over-commit yet.",
"Line 2, the inner position: you are rooted and responsive here. Steady, receptive action works.",
"Line 3, the threshold: tension between inner and outer. Overreaching is the risk.",
"Line 4, entering the outer world: near authority and in transition. Move with caution.",
"Line 5, the place of influence: the heart of the matter. Your role here carries the most weight.",
"Line 6, the extreme: the cycle is at its end. Do not overextend. Let go or withdraw gracefully."
];
const COIN_VALUE = { H: 3, T: 2 };
function lineFromCoins(c) { return c[0] + c[1] + c[2]; } // 6,7,8,9
function tossCoin(rng) { return (rng || Math.random)() < 0.5 ? 3 : 2; }
function tossLine(rng) { const c = [tossCoin(rng), tossCoin(rng), tossCoin(rng)]; return { coins: c, value: lineFromCoins(c) }; }
function triIndex(bits) { return TRI_KEYS.indexOf(bits.join('')); }
function hexOf(values) {
const bits = values.map(v => v % 2); // 7 and 9 are yang
return KW[triIndex(bits.slice(0, 3))][triIndex(bits.slice(3, 6))];
}
function relating(values) { return values.map(v => v === 6 ? 7 : v === 9 ? 8 : v); }
function trigramsOf(values) {
const bits = values.map(v => v % 2);
return [TRI_NAMES[triIndex(bits.slice(0, 3))], TRI_NAMES[triIndex(bits.slice(3, 6))]];
}
