import type { CharacterProfile } from '../types';

export const STORY_IMAGES = {
  tell: '/src/assets/images/story_courage_tell_1797775993881.jpg',
  eden: '/src/assets/images/story_forbidden_fruit_1797775993589.jpg',
  newton: '/src/assets/images/story_discovery_newton_1797775993253.jpg',
  paris: '/src/assets/images/story_discord_paris_1797775995403.jpg',
} as const;

export const USER_IMAGES = {
  williamTellOpera: '/assets/aistudio/Danise_in__William_Tell__LCCN2014715543_e255b5aa.jpg',
  walterPortrait: '/assets/portraits/walter_portrait.jpg',
  serpentIlluminated:
    '/assets/aistudio/DksDQ79ZDajLPhgEVFeJccp8xq392a8tGqr0qToN7KsfVx3MMQiCD6BOXR87fBy3rLJ-sQHb5wT1iyuRv-GQ0CS1Jnwtiv__5hx1PxkURMK8ZntMoe-NcVZGcWwejp2Fsy2KoLznQUx9nrR0YthYhcQ2jd6Xz7av8_1dbe77c4.jpg',
  adamEden: '/assets/portraits/adam_eden.jpg',
  eveCard:
    '/assets/aistudio/YbAU7J-BgJcZwJLtbX9WTcXTnOCzq5BoFZXMV_FfOsXj1bng38xXRyevi8FMgnNibvcWg-XFqvGyaFNVogqk4ueLP7qVKS6wYUwSF8dIsGwTBko9fKzPTymq-KfxeoogxSttor3yTykyiwE3O-1w3N2HM3M0ZXwvMSrig_3c85d6b8.jpg',
  isaacNewtonKneller:
    '/assets/aistudio/rLYtl_XCyw9YScVcsE7ICFMe3D23d-ICgVgauAC1DDaMBYzfG43IfDalMWT-2VtK1rufMtuNJf4UcL8Nd2lFAjf5VQdm-7NEzfzzJQMZ0MIbsd_c3uJZbOtFNFLNNgV_bVU_-YEIVILXUG99Q0zfdNNqjq2o9znrp_Dzp_94835672.jpg',
  billGatesPhoto:
    '/assets/aistudio/R2N1uqJrXI_6IWMUXjKRu60fo8RQ8El8fRPO7n4Bl3bhqAbTCX7fchLN8-MFizOAAYfRdi3K8sKQo4rxS0oBFFW5a9zKyh1c6oMOQw6tt5Smq7bHQVPJX76V3M1pzgYdN31aiB2tPsqGPkxnBP7n-uXxUA2OInRdnH1S0_505c4050.jpg',
  aphroditeCloud:
    '/assets/aistudio/8UVjMNBvozorPDxl0u6R4R7DzzKF0o-_Lzle9ffNWAanAkVMfNna4eHKGOymIuT4oZxacvQcJTvsL3OBOK4w9M0k8vPb7FV-GqZMWdF_wnG0Ce4isNoYIglhfQ-rzlrzyeXmQ-4PjSYBUf01ZtEzsN8Fc8nM_UT58aJ0r_ada84a2b.jpg',
  parisTroy: '/assets/portraits/paris_troy.jpg',
  snowWhiteFull:
    '/assets/aistudio/Q0KNHtoGQw069G78ZhaZ6sGHbF0CNEEyl3TAl0M08zwbCv8uVHiOsboI36wc_nnCCj1-mXC-Uqpx3ICnpNjZUfARyAVgH3gHRvpDdQNvZ5QA3Y-RLUxz6BWWKc2Fzi_qZpqczZzLvpptpzoVXLyzp2M_cQf7VglyJd1v5XRL3Q5jZPn6_e14bcda5.jpg',
  snowWhiteCrop: '/assets/portraits/snow_white_crop.jpg',
  evilQueenCrop: '/assets/portraits/evil_queen_crop.jpg',
} as const;

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'william-tell',
    seatOrder: 1,
    name: 'William Tell',
    shortTitle: 'Legendary Swiss crossbowman',
    intro:
      'A brave mountain archer from Switzerland who stood up to an unfair ruler and became a symbol of freedom.',
    category: 'legendary',
    period: 'Traditionally set in 1307 (first written down around 1470)',
    origin: 'Canton of Uri, Switzerland (Central Europe)',
    accentColor: 'forest',
    whoAmI:
      'I am William Tell, a skilled farmer and crossbowman from the village of Bürglen in the Swiss Alps. I love my family, my homeland, and the freedom of the mountains. In European legend, people remember me as a calm father who refused to bow to an unfair leader.',
    whenAndWhere:
      'My story is traditionally placed on 18 November 1307, in the market square of Altdorf, a small town in central Switzerland near Lake Lucerne. At that time, local people felt angry under the control of foreign Habsburg rulers.',
    storyOverview:
      'A cruel ruler named Gessler placed his hat on a pole and ordered everyone to bow to it. When I walked past without bowing, he arrested me and gave me a terrible punishment: shoot an apple off my young son Walter’s head. My first arrow split the apple safely in two.',
    storyDetailed: [
      'According to Swiss legend, the governor Hermann Gessler wanted to test the obedience of the townspeople. He put his hat on a high wooden pole in Altdorf square and said that every person who walked by must bow low before it.',
      'I walked through the square holding my son Walter’s hand. I refused to bow to an empty hat. Guards quickly surrounded us and brought me in front of Gessler.',
      'Gessler had heard that I was the best crossbowman in the Alps. He ordered Walter to stand against a linden tree with a red apple balanced on his head. If I refused to shoot, both of us would die. I hid a second arrow inside my coat before aiming.',
      'The square fell silent. I took a deep breath, raised my crossbow, and fired. The arrow flew straight and split the apple cleanly without hurting Walter.',
      'When Gessler saw the second arrow and asked why I carried it, I told him the truth: if my first shot had hurt my son, the second arrow was for him. Furious, Gessler put me in chains on a boat, but during a sudden mountain storm I jumped free to safety. Later, I stopped Gessler, and the legend says this sparked the struggle for Swiss freedom.',
    ],
    appleConnection:
      'The red apple sits on my son Walter’s head as a dangerous test ordered by an unjust ruler. It turned an ordinary fruit into a sign of love, skill, trust, and resistance.',
    appleSymbolism:
      'In my story, the apple represents courage under pressure, a father’s responsibility, and the fight for personal freedom against unfair power.',
    accuracyNote:
      'William Tell is a legendary folk hero, not a confirmed historical person. There are no records from 1307 proving he lived. The oldest written version appears in the White Book of Sarnen around 1470, and the date 1307 became popular through later writers such as Aegidius Tschudi and Friedrich Schiller’s 1804 play.',
    didYouKnow: [
      'Do not confuse William Tell with Robin Hood! Robin Hood is an English outlaw legend who used a longbow; William Tell is a Swiss legend who used a crossbow.',
      'A tall bronze statue of William Tell and Walter stands today in the town square of Altdorf, Switzerland.',
      'The famous composer Gioachino Rossini wrote a lively opera called William Tell in 1829.',
    ],
    vocabulary: [
      {
        term: 'legend',
        definition: 'An old traditional story about heroes or events that may not be proven historical fact.',
        simpleExample: 'The story of William Tell is a famous Swiss legend.',
      },
      {
        term: 'crossbow',
        definition: 'A wooden weapon with a short bow fixed across it that shoots bolts or arrows.',
        simpleExample: 'He carefully aimed his crossbow across the square.',
      },
      {
        term: 'tyrant',
        definition: 'A cruel ruler who uses power unfairly and ignores people’s rights.',
        simpleExample: 'The townspeople feared the tyrant who ruled Altdorf.',
      },
      {
        term: 'freedom',
        definition: 'The right to live, think, and act without unfair control.',
        simpleExample: 'Many Swiss songs celebrate courage and freedom.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'The Shot in Altdorf Square',
        caption: 'William Tell aims across the Alpine square toward the apple balanced on Walter’s head.',
        sourceStoryId: 'apple-of-courage',
        focalPosition: '28% 45%',
        alt: 'Illustrated scene of William Tell aiming a wooden crossbow across a medieval Swiss village square.',
      },
    ],
    relatedStoryIds: ['apple-of-courage'],
    narrationText:
      'William Tell is a legendary Swiss crossbowman from the village of Bürglen. His story is traditionally set in the year 1307 in Altdorf, Switzerland. When an unfair ruler named Gessler ordered him to bow to a hat on a pole, Tell refused. As punishment, he had to shoot an apple off his young son Walter’s head. Tell split the apple safely, showing courage, skill, and a love for freedom.',
    sources: [
      {
        title: 'William Tell — Swiss Hero & Legend',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/topic/William-Tell',
        description: 'Clear encyclopedia entry explaining the legend, its medieval origins, and Friedrich Schiller’s play.',
        language: 'English',
        verified: true,
      },
      {
        title: 'William Tell — Historical Background',
        publisher: 'Swiss Federal Administration',
        url: 'https://www.admin.ch/',
        description: 'Official information portal of Switzerland, home to the historical archives of the Swiss Confederation.',
        language: 'English / German / French / Italian',
        verified: true,
      },
    ],
    hotspot: { xPercent: 8.5, yPercent: 54, labelAlign: 'left' },
    portraitImage: USER_IMAGES.williamTellOpera,
    portraitFocus: '50% 14%',
    portraitAlt: 'Historic black-and-white photograph of baritone Giuseppe Danise in costume as William Tell (Library of Congress).',
  },
  {
    id: 'walter',
    seatOrder: 2,
    name: 'Walter Tell',
    shortTitle: 'William Tell’s brave young son',
    intro:
      'The calm young boy who stood beneath the linden tree and trusted his father to shoot the apple safely.',
    category: 'legendary',
    period: 'Traditionally set in 1307 (named in Schiller’s 1804 play)',
    origin: 'Canton of Uri, Switzerland (Central Europe)',
    accentColor: 'forest',
    whoAmI:
      'I am Walter, the young son of William Tell. While my father is remembered for his aim, people also remember me because I refused to run away or panic during the most frightening moment of the legend.',
    whenAndWhere:
      'My story takes place beside a tall linden tree in the main square of Altdorf, Switzerland, in the early 14th century according to Swiss folk tradition.',
    storyOverview:
      'When Governor Gessler punished my father by ordering him to shoot an apple off my head, I stood completely still. I did not ask to be tied to the tree. I believed in my father’s steady hands and calm heart.',
    storyDetailed: [
      'In the early Swiss chronicles, Tell’s son does not have a personal name—he is simply called Tell’s child. Later, in 1804, the German writer Friedrich Schiller gave him the name Walter in his famous drama Wilhelm Tell.',
      'In the play, the cruel governor orders guards to tie me to the tree so I cannot move. I look at my father and say clearly that I am not afraid, and I refuse to be tied up.',
      'With a bright red apple resting on my head, I listen to the quiet crowd around the cobblestone square. I keep my eyes steady and wait without moving a single muscle.',
      'A moment later I hear the sharp sound of the crossbow string and feel the air move above my hair. The apple falls in two clean halves onto the ground. I run straight to my father’s arms.',
    ],
    appleConnection:
      'The apple rests directly on my head. For everyone watching, it shows how fragile life can be when adults make cruel choices—and how strong trust between a child and a parent can be.',
    appleSymbolism:
      'In my story, the apple represents trust, calm bravery, and the protection of innocent young people.',
    accuracyNote:
      'Like his father William Tell, Walter belongs to Swiss legend and later literature rather than verified history. The name “Walter” became famous through Friedrich Schiller’s 1804 play.',
    didYouKnow: [
      'In Schiller’s play, Walter is curious about the world and asks his father lots of questions about the mountains and freedom.',
      'Some paintings show Walter holding a small wooden bow or standing proudly with his head held high.',
      'On the Altdorf monument, Walter walks closely beside his father as a reminder that the story is about family as well as courage.',
    ],
    vocabulary: [
      {
        term: 'trust',
        definition: 'A strong feeling that someone will keep you safe and tell the truth.',
        simpleExample: 'Walter felt complete trust in his father.',
      },
      {
        term: 'chronicle',
        definition: 'A written record that lists stories or historical events in order of time.',
        simpleExample: 'An old Swiss chronicle tells the tale of the apple shot.',
      },
      {
        term: 'steady',
        definition: 'Calm, firm, and not shaking.',
        simpleExample: 'Walter kept his head very steady under the apple.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'Standing Beneath the Linden Tree',
        caption: 'Young Walter waits calmly while a red apple balances on his head.',
        sourceStoryId: 'apple-of-courage',
        focalPosition: '82% 48%',
        alt: 'Illustrated scene showing young Walter standing calmly beneath a linden tree with an apple on his head.',
      },
    ],
    relatedStoryIds: ['apple-of-courage'],
    narrationText:
      'Walter is the young son of William Tell in the famous Swiss legend. When Governor Gessler ordered Tell to shoot an apple off Walter’s head, the boy refused to be tied to the tree. He stood completely still and trusted his father’s steady aim. The name Walter became well known from Friedrich Schiller’s play in 1804.',
    sources: [
      {
        title: 'William Tell — Legend and Literary History',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/topic/William-Tell',
        description: 'Overview of the Tell legend, including the son’s role and Schiller’s adaptation.',
        language: 'English',
        verified: true,
      },
    ],
    hotspot: { xPercent: 16.5, yPercent: 60, labelAlign: 'left' },
    portraitImage: USER_IMAGES.walterPortrait,
    portraitFocus: '50% 18%',
    portraitAlt: 'Illustration of young Walter Tell standing calmly in a light tunic with his arms crossed.',
  },
  {
    id: 'the-serpent',
    seatOrder: 3,
    name: 'The Serpent',
    shortTitle: 'The clever creature in the Garden of Eden',
    intro:
      'A talking creature in the Book of Genesis who asked Eve a question about the forbidden tree.',
    category: 'biblical',
    period: 'Ancient religious narrative (Book of Genesis)',
    origin: 'Ancient Near East (Hebrew Bible / Old Testament tradition)',
    accentColor: 'forest',
    whoAmI:
      'I am the serpent described in Chapter 3 of the Book of Genesis. The ancient text calls me clever—more clever than any other wild animal in the garden. I appear near the tree at the center of Eden and start a conversation with Eve.',
    whenAndWhere:
      'My scene takes place in the peaceful Garden of Eden, beside the Tree of the Knowledge of Good and Evil, in the opening book of the Hebrew Bible and Christian Old Testament.',
    storyOverview:
      'I asked Eve if it was really true that God told her not to eat from any tree in the garden. When she answered that they could not touch the middle tree or they would die, I told her she would surely not die and that her eyes would be opened to know good and evil.',
    storyDetailed: [
      'In Genesis 3, the serpent speaks calmly and asks a question that makes Eve stop and think: “Did God really say you must not eat from any tree in the garden?”',
      'Eve corrects me and explains the rule about the tree in the middle of the garden. Then I reply that eating the fruit will make them wiser, like God, knowing both good and evil.',
      'I do not force Eve or Adam to pick the fruit. My role in the narrative is to question the rule, create doubt, and introduce temptation.',
      'After Adam and Eve eat the fruit and take responsibility poorly—blaming each other and blaming me—the story says the serpent is punished to crawl on the ground forever.',
    ],
    appleConnection:
      'In later European art, painters almost always drew me coiled around an apple tree offering a red apple. However, the original text of Genesis does not name the fruit as an apple—it simply calls it “fruit”.',
    appleSymbolism:
      'In this narrative, the fruit linked to the serpent represents temptation, doubt, curiosity, and the danger of clever half-truths.',
    accuracyNote:
      'Two important historical notes: First, Genesis does NOT call the forbidden fruit an apple. Second, Genesis simply describes a clever serpent; identifying the serpent with Satan developed later in religious interpretation and literature.',
    didYouKnow: [
      'Artists in Europe painted an apple partly because the Latin word “malum” can mean both “apple” and “evil”.',
      'In Islamic tradition, a similar Garden story is told in the Quran, where Iblis tempts Adam and Hawwa, again without naming an apple.',
      'Different cultures around the world tell stories about wise, tricky, or mysterious serpents.',
    ],
    vocabulary: [
      {
        term: 'temptation',
        definition: 'A strong wish to do something even when you know it might be forbidden or unwise.',
        simpleExample: 'The serpent created temptation by questioning the rule.',
      },
      {
        term: 'interpretation',
        definition: 'The way people explain or understand the meaning of a text or artwork.',
        simpleExample: 'Calling the serpent Satan came from later religious interpretation.',
      },
      {
        term: 'deception',
        definition: 'Making someone believe something that is not completely true.',
        simpleExample: 'A half-truth can be a form of deception.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'The Serpent in the Upper Bough',
        caption: 'An emerald serpent rests on the branches of the fruit tree in a traditional botanical painting of Eden.',
        sourceStoryId: 'forbidden-fruit',
        focalPosition: '58% 36%',
        alt: 'Botanical watercolor illustration showing a green serpent coiled in a flowering fruit tree.',
      },
    ],
    relatedStoryIds: ['forbidden-fruit'],
    narrationText:
      'In the Book of Genesis, the serpent is described as a clever creature in the Garden of Eden. It asks Eve questions about the forbidden tree and tells her that eating the fruit will open her eyes to knowledge. Notice two important facts: Genesis does not say the fruit was an apple, and identifying the serpent with Satan belongs to later religious interpretation.',
    sources: [
      {
        title: 'Adam and Eve — Biblical Narrative',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Adam-and-Eve-biblical-literary-figures',
        description: 'Neutral scholarly overview of Genesis chapters 2–3, the serpent, and later traditions.',
        language: 'English',
        verified: true,
      },
    ],
    hotspot: { xPercent: 25.5, yPercent: 27, labelAlign: 'center' },
    portraitImage: USER_IMAGES.serpentIlluminated,
    portraitFocus: '50% 35%',
    portraitAlt: 'Illuminated medieval manuscript illustration of a green and gold serpent among green leaves.',
  },
  {
    id: 'adam',
    seatOrder: 4,
    name: 'Adam',
    shortTitle: 'First man in the Garden of Eden',
    intro:
      'In Jewish, Christian, and Islamic traditions, the first human who faced a famous choice in the Garden of Eden.',
    category: 'biblical',
    period: 'Ancient religious narrative (Book of Genesis)',
    origin: 'Ancient Near East (Hebrew Bible / Abrahamic traditions)',
    accentColor: 'forest',
    whoAmI:
      'I am Adam, remembered in the Hebrew Bible, Christian Old Testament, and Islamic tradition as the first man. In the Book of Genesis, I live in a rich garden full of fruit trees, rivers, and animals, and I am asked to care for it.',
    whenAndWhere:
      'My story takes place in the ancient Garden of Eden—a literary and religious setting described at the beginning of Genesis.',
    storyOverview:
      'God told me that I could eat freely from every tree in the garden except the Tree of the Knowledge of Good and Evil. Later, Eve shared fruit from that tree with me. I chose to eat it too, and our peaceful life in the garden changed forever.',
    storyDetailed: [
      'According to Genesis 2, Adam was formed from the dust of the earth and placed in the Garden of Eden to take care of it. In Hebrew, the name “Adam” is closely related to the word “adamah”, meaning ground or earth.',
      'There was one clear rule in the garden: do not eat from the Tree of the Knowledge of Good and Evil. Every other tree was allowed.',
      'In Genesis 3, Eve spoke with the serpent, picked some of the forbidden fruit, ate it, and gave some to me. I was with her and I also ate it. Immediately, we felt ashamed of our choice and wove fig leaves together to cover ourselves.',
      'When God asked what had happened, I hesitated to take full blame and pointed to Eve. As a result, we had to leave the Garden of Eden and begin working hard in the wider world.',
    ],
    appleConnection:
      'For centuries, artists painted me holding or biting an apple. In reality, the Book of Genesis only writes “fruit” and never says what kind of tree it grew on.',
    appleSymbolism:
      'In this story, the fruit represents choice, responsibility, human curiosity, and the consequences that follow our decisions.',
    accuracyNote:
      'Adam appears in sacred religious texts, not in archaeology or scientific history. Respectful scholars distinguish between religious belief and historical records. Also, Genesis never identifies the forbidden fruit as an apple.',
    didYouKnow: [
      'Some ancient scholars suggested the forbidden fruit might have been a fig, a pomegranate, a grape, or wheat instead of an apple.',
      'In Genesis 3, Adam and Eve actually used fig leaves—not apple leaves—to make simple clothing.',
      'Because of this tradition, the bump in the front of the throat is called an “Adam’s apple” in English.',
    ],
    vocabulary: [
      {
        term: 'forbidden',
        definition: 'Not allowed by a rule or law.',
        simpleExample: 'The fruit of one tree was forbidden in the garden.',
      },
      {
        term: 'consequence',
        definition: 'The result that happens because of a choice or action.',
        simpleExample: 'Leaving the garden was a consequence of breaking the rule.',
      },
      {
        term: 'responsibility',
        definition: 'Accepting that your actions and choices belong to you.',
        simpleExample: 'Taking responsibility means saying honestly what you did.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'Adam and Eve in the Garden',
        caption: 'School-appropriate illustration showing Adam and Eve in modest woven fig-leaf garments looking up at the tree.',
        sourceStoryId: 'forbidden-fruit',
        focalPosition: '66% 62%',
        alt: 'Adam wearing a modest full-coverage green fig-leaf tunic standing beside Eve under a fruit tree.',
      },
    ],
    relatedStoryIds: ['forbidden-fruit'],
    narrationText:
      'In the Book of Genesis, Adam is the first man, placed in the Garden of Eden to care for it. One tree was forbidden: the Tree of the Knowledge of Good and Evil. When Eve offered him its fruit, Adam made the choice to eat it too. Although paintings often show an apple, Genesis does not actually name the fruit.',
    sources: [
      {
        title: 'Adam — Religious Figure & Tradition',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Adam-biblical-figure',
        description: 'Accessible overview of Adam in Jewish, Christian, and Islamic traditions.',
        language: 'English',
        verified: true,
      },
    ],
    hotspot: { xPercent: 25, yPercent: 52, labelAlign: 'center' },
    portraitImage: USER_IMAGES.adamEden,
    portraitFocus: '50% 16%',
    portraitAlt: 'Illustrated portrait of Adam dressed modestly in green leaves in the Garden of Eden.',
  },
  {
    id: 'eve',
    seatOrder: 5,
    name: 'Eve',
    shortTitle: 'First woman in the Garden of Eden',
    intro:
      'A curious and thoughtful figure in the Book of Genesis whose decision changed the story of humanity in religious tradition.',
    category: 'biblical',
    period: 'Ancient religious narrative (Book of Genesis)',
    origin: 'Ancient Near East (Hebrew Bible / Abrahamic traditions)',
    accentColor: 'apple',
    whoAmI:
      'I am Eve, known in the Hebrew Bible, Christian Old Testament, and Islamic tradition as the first woman. My Hebrew name, “Havah”, means “living” or “giver of life”.',
    whenAndWhere:
      'I appear in the ancient Garden of Eden at the beginning of the Book of Genesis, surrounded by rivers, blossoms, and trees.',
    storyOverview:
      'When the serpent questioned the rule about the middle tree, I looked closely at the fruit. It looked good to eat, beautiful to see, and able to give wisdom. I chose to take a bite and shared it with Adam.',
    storyDetailed: [
      'In Genesis 2, Eve is created as an equal partner and companion for Adam in the Garden of Eden.',
      'In Genesis 3, when the serpent asks about the forbidden tree, I am the one who speaks and remembers the rule accurately. I explain that we may eat from every other tree, just not the tree in the center.',
      'The serpent promises that eating the fruit will bring knowledge of good and evil. I notice three things about the fruit: it is pleasing to look at, good for food, and desirable for gaining wisdom.',
      'Out of curiosity and hope for understanding, I pick the fruit, eat it, and share it with Adam. Afterwards, both of us sew fig leaves together for clothes. In the story, leaving Eden marks the beginning of human life outside paradise, with both hardship and hope.',
    ],
    appleConnection:
      'In thousands of paintings around Europe, I am shown reaching for a bright red apple. Still, the original biblical text never says the fruit was an apple.',
    appleSymbolism:
      'In this story, the fruit represents curiosity, desire for wisdom, temptation, and free choice.',
    accuracyNote:
      'Eve is a religious and literary figure found in sacred texts. In some old stories, people unfairly blamed only Eve, but modern readers often notice that both Adam and Eve made choices and shared responsibility.',
    didYouKnow: [
      'In Genesis, Eve is described as wanting “wisdom”—not simply breaking a rule for no reason.',
      'Different faiths tell Eve’s story with slightly different details; in the Quran, both Adam and Eve (Hawwa) share the mistake and ask for forgiveness together.',
      'The word “apple” was used in old English for almost any kind of tree fruit, which helped keep the apple image alive.',
    ],
    vocabulary: [
      {
        term: 'curiosity',
        definition: 'A strong wish to learn, see, or understand something new.',
        simpleExample: 'Eve’s curiosity about wisdom led her to look closely at the tree.',
      },
      {
        term: 'wisdom',
        definition: 'Deep understanding and the ability to make good judgments.',
        simpleExample: 'The fruit looked desirable for gaining wisdom.',
      },
      {
        term: 'sacred',
        definition: 'Connected to religion and treated with deep respect.',
        simpleExample: 'Genesis is a sacred text in Judaism and Christianity.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'Eve Beneath the Fruit Tree',
        caption: 'Eve looks thoughtfully upward at the branches of the tree in Eden.',
        sourceStoryId: 'forbidden-fruit',
        focalPosition: '76% 62%',
        alt: 'Eve wearing a modest full-coverage green fig-leaf dress looking up at the tree of knowledge.',
      },
    ],
    relatedStoryIds: ['forbidden-fruit'],
    narrationText:
      'Eve is remembered in religious tradition as the first woman in the Garden of Eden. Her name comes from a Hebrew word meaning living. When the serpent spoke about the forbidden tree, Eve saw that its fruit was good for food and desirable for wisdom. She chose to taste it and shared it with Adam. Remember: Genesis never names the fruit as an apple.',
    sources: [
      {
        title: 'Adam and Eve — Biblical Narrative',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Adam-and-Eve-biblical-literary-figures',
        description: 'Scholarly introduction to Eve and Adam across religious traditions and art history.',
        language: 'English',
        verified: true,
      },
    ],
    hotspot: { xPercent: 31.5, yPercent: 52, labelAlign: 'center' },
    portraitImage: USER_IMAGES.eveCard,
    portraitFocus: '50% 24%',
    portraitAlt: 'Illustrated portrait of Eve wearing a flower crown and fig-leaf garment holding a bitten red apple in Eden.',
  },
  {
    id: 'isaac-newton',
    seatOrder: 6,
    name: 'Isaac Newton',
    shortTitle: 'English physicist and mathematician',
    intro:
      'A brilliant historical scientist who watched an apple fall in 1666 and wondered whether the same invisible force pulls the Moon.',
    category: 'historical',
    period: '1643–1727 (apple story around 1665–1666)',
    origin: 'Woolsthorpe-by-Colsterworth, Lincolnshire, England',
    accentColor: 'gold',
    whoAmI:
      'I am Sir Isaac Newton, an English scientist, mathematician, and astronomer. I spent my life asking careful questions about motion, light, gravity, and the rules that guide the universe.',
    whenAndWhere:
      'Between 1665 and 1666, I left Cambridge University because of the Great Plague and returned to my family’s quiet farmhouse, Woolsthorpe Manor, in Lincolnshire, England.',
    storyOverview:
      'While sitting thoughtfully in the orchard at Woolsthorpe Manor, I watched an apple fall straight down from a tree to the ground. I asked myself why it fell straight downward instead of sideways or upward—and whether that same pulling force reached all the way to the Moon.',
    storyDetailed: [
      'When I was a young student in 1665, a terrible illness called the Great Plague closed Cambridge University. I went home to Woolsthorpe Manor for nearly two years.',
      'Those quiet months became my “Year of Wonders”. In my upstairs room I studied white sunlight with glass prisms, and in my notebooks I developed new mathematics.',
      'One afternoon in the garden, I saw a ripe apple drop straight down from a Flower of Kent apple tree. I did not just accept that things fall—I wondered why.',
      'Could an invisible pulling force—gravity—draw the apple toward the center of the Earth? And if it reached the top of a tall tree, could it reach the Moon and keep planets moving around the Sun?',
      'It took me about twenty years of hard work, calculations, and careful checks before I published my great book, Principia Mathematica, in 1687.',
    ],
    appleConnection:
      'The falling apple did not give me all the answers in one second—it sparked a brilliant scientific question that helped explain how objects move on Earth and in space.',
    appleSymbolism:
      'In my story, the apple represents curiosity, careful observation, scientific discovery, and asking “why?” about everyday things.',
    accuracyNote:
      'Historical fact: Newton really did tell friends—including William Stukeley in 1726—that watching a falling apple inspired his thinking about gravity. However, there is NO reliable evidence that the apple hit him on the head! That detail was added by later storytellers.',
    didYouKnow: [
      'The original Flower of Kent apple tree blew down in a storm in the 1800s, but it grew back from its living roots and still stands at Woolsthorpe Manor today.',
      'William Stukeley’s 1752 handwritten memory of Newton’s apple story is preserved at the Royal Society in London.',
      'Small branches (grafts) from Newton’s apple tree have been planted at universities and science museums around the world.',
    ],
    vocabulary: [
      {
        term: 'gravity',
        definition: 'The invisible force that pulls objects toward one another, such as pulling apples to the Earth.',
        simpleExample: 'Gravity keeps our feet on the ground and the Moon in orbit.',
      },
      {
        term: 'observation',
        definition: 'Watching something closely and carefully in order to learn about it.',
        simpleExample: 'Newton’s observation of a falling apple led to a big question.',
      },
      {
        term: 'discovery',
        definition: 'Finding out or learning something new for the first time.',
        simpleExample: 'Good questions can lead to an important scientific discovery.',
      },
      {
        term: 'orbit',
        definition: 'The curved path of a planet or moon around a larger object in space.',
        simpleExample: 'Gravity helps keep the Moon in orbit around the Earth.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'The Orchard at Woolsthorpe Manor',
        caption: 'Young Isaac Newton sits with his notebook as a ripe apple falls straight down beside the tree trunk.',
        sourceStoryId: 'apple-of-discovery',
        focalPosition: '68% 58%',
        alt: 'Young Isaac Newton sitting under an apple tree writing in a notebook while a red apple falls to the grass beside him.',
      },
    ],
    relatedStoryIds: ['apple-of-discovery'],
    narrationText:
      'Isaac Newton was a famous English scientist born in 1643. In 1666, while resting in the orchard at Woolsthorpe Manor, he watched an apple fall straight down to the ground. That simple moment inspired him to ask about gravity and whether the same force holds the Moon in orbit. There is no reliable evidence that the apple actually hit his head.',
    sources: [
      {
        title: 'Isaac Newton — The Apple Manuscript',
        publisher: 'The Royal Society',
        url: 'https://royalsociety.org/',
        description: 'Official archive of Britain’s national science academy, preserving William Stukeley’s 1752 account.',
        language: 'English',
        verified: true,
      },
      {
        title: 'Woolsthorpe Manor — Newton’s Apple Tree',
        publisher: 'National Trust',
        url: 'https://www.nationaltrust.org.uk/visit/nottinghamshire-lincolnshire/woolsthorpe-manor',
        description: 'Visitor and educational guide to Isaac Newton’s birthplace and the historic orchard.',
        language: 'English',
        verified: true,
      },
      {
        title: 'Isaac Newton Papers',
        publisher: 'Cambridge Digital Library',
        url: 'https://cudl.lib.cam.ac.uk/',
        description: 'Digital museum archive holding Newton’s original scientific notebooks and drafts.',
        language: 'English',
        verified: true,
      },
    ],
    hotspot: { xPercent: 40.5, yPercent: 52, labelAlign: 'center' },
    portraitImage: USER_IMAGES.isaacNewtonKneller,
    portraitFocus: '50% 22%',
    portraitAlt: 'Historic 1702 oil portrait of Sir Isaac Newton painted by Sir Godfrey Kneller.',
  },
  {
    id: 'snow-white',
    seatOrder: 7,
    name: 'Snow White',
    shortTitle: 'Fairytale princess of the Brothers Grimm',
    intro:
      'A kind young princess in a classic German fairy tale who was tricked by a beautiful, half-red poisoned apple.',
    category: 'fictional',
    period: 'First published in 1812 (Brothers Grimm)',
    origin: 'Germany (Central European folk tale tradition)',
    accentColor: 'apple',
    whoAmI:
      'I am Snow White (Sneewittchen in the original German collection). I am a kind-hearted princess with dark hair and pale skin who finds safety in a tiny forest cottage belonging to seven hardworking dwarfs.',
    whenAndWhere:
      'My story comes from a snowy forest kingdom in German folklore. Jacob and Wilhelm Grimm first published it in 1812 in Children’s and Household Tales.',
    storyOverview:
      'After escaping from the jealous queen, I lived happily in the cottage of the seven dwarfs. They warned me not to let strangers inside. Three times, the disguised queen tricked me—first with tight laces, next with a poisoned comb, and finally with a shiny half-red, half-white apple.',
    storyDetailed: [
      'In the Brothers Grimm fairy tale, the queen asks her magic mirror who is the fairest in the land. When the mirror names me, the queen grows dangerously jealous and sends me away into the deep forest.',
      'Tired and scared, I discover a neat little cottage with seven small plates and seven small beds. The dwarfs welcome me kindly and ask only that I stay careful while they work in the mountains.',
      'When the mirror tells the queen I am still alive, she disguises herself and visits the cottage three times. Each time she uses something pretty to hide real danger.',
      'On her third visit, she offers a clever apple that is red on one side and white on the other. Only the red half is poisoned! She bites the safe white half to prove it is harmless, so I trust her and take a bite of the red half. I fall into a deep, death-like sleep.',
      'In the 1812 Brothers Grimm text, I wake up NOT from a kiss, but when a servant carrying my glass coffin stumbles over a tree root—the sudden bump shakes the piece of poisoned apple out of my throat!',
    ],
    appleConnection:
      'The half-red, half-white apple looks delicious on the outside but hides poison inside. It becomes the final test of trusting strangers by appearances alone.',
    appleSymbolism:
      'In my story, the apple represents deception, danger hidden behind beauty, trust, and jealousy’s harmful effects.',
    accuracyNote:
      'Snow White is a fictional fairy tale. The Brothers Grimm published it in 1812 as “Sneewittchen”. Important difference from later movies: in the 1812 edition, the villain was Snow White’s biological mother (changed to a stepmother in 1819), and Snow White woke up when the apple piece fell out of her throat—not from a prince’s kiss.',
    didYouKnow: [
      'In the original 1812 Grimm story, the dwarfs are not given individual names like “Sleepy” or “Grumpy”.',
      'People in the 19th century told many versions of Snow White across Europe, including Italy, France, and Germany.',
      'The red-and-white apple shows a common fairy-tale warning: appearances can trick us.',
    ],
    vocabulary: [
      {
        term: 'disguise',
        definition: 'Clothes or changes that hide who someone really is.',
        simpleExample: 'The queen wore a clever disguise so Snow White would not know her.',
      },
      {
        term: 'poison',
        definition: 'A dangerous substance that can make someone very sick or cause death.',
        simpleExample: 'Only the red half of the apple contained poison.',
      },
      {
        term: 'adaptation',
        definition: 'A new version of a story made into a film, play, or later book.',
        simpleExample: 'Later film adaptations changed the ending of the 1812 fairy tale.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'The Cottage in the Pine Forest',
        caption: 'Snow White looks from the window of the woodland cottage toward the disguised queen holding a half-red apple.',
        sourceStoryId: 'poisoned-apple',
        alt: 'Illustrated fairytale scene of Snow White at a cottage window receiving a half-red, half-cream apple.',
      },
    ],
    relatedStoryIds: ['poisoned-apple'],
    narrationText:
      'Snow White is a fictional character from a fairy tale published by the Brothers Grimm in 1812. In the forest cottage of seven dwarfs, she was warned not to trust strangers. The jealous queen visited in disguise and offered a shiny apple that was half red and half white. In the original Grimm story, Snow White woke up when a bump shook the apple piece loose—not from a kiss.',
    sources: [
      {
        title: 'Snow-White (1812 & Later Editions Archive)',
        publisher: 'University of Pittsburgh — Folklore Archive',
        url: 'https://sites.pitt.edu/~dash/grimm053.html',
        description: 'Academic English translation and notes comparing the Brothers Grimm editions of Snow White.',
        language: 'English',
        verified: true,
      },
    ],
    hotspot: { xPercent: 59, yPercent: 53, labelAlign: 'center' },
    portraitImage: USER_IMAGES.snowWhiteCrop,
    portraitFocus: '50% 28%',
    portraitAlt: 'Classic storybook ink-and-watercolor illustration of Snow White looking closely at the red apple.',
  },
  {
    id: 'the-evil-queen',
    seatOrder: 8,
    name: 'The Evil Queen',
    shortTitle: 'Jealous monarch of the Grimm fairy tale',
    intro:
      'A proud and jealous queen whose obsession with being “the fairest” led her to craft the famous poisoned apple.',
    category: 'fictional',
    period: 'First published in 1812 (Brothers Grimm)',
    origin: 'Germany (Central European folk tale tradition)',
    accentColor: 'apple',
    whoAmI:
      'I am the Queen from the Brothers Grimm fairy tale Snow White. I rule a grand castle and own a magic mirror that always tells the truth. My deepest weakness is jealousy: I cannot stand the idea that someone else is praised more than I am.',
    whenAndWhere:
      'I live in a royal stone castle overlooking a dark forest in the classic German fairy tale recorded by Jacob and Wilhelm Grimm in 1812.',
    storyOverview:
      'Every morning I asked my magic mirror who was the fairest in the land. When it answered “Snow White”, anger filled my heart. I disguised myself and made a clever half-red, half-cream apple filled with poison to remove my rival forever.',
    storyDetailed: [
      'In the very first 1812 edition of the Grimm tales, the jealous queen is actually Snow White’s biological mother. In later editions from 1819 onward, the brothers changed her to a stepmother.',
      'My magic mirror never lies. For years it told me I was the most beautiful person in the kingdom. That answer fed my pride.',
      'When Snow White grew older and the mirror named her instead, jealousy blinded me. Instead of being glad for the young girl, I saw her as an enemy.',
      'After two failed tricks at the dwarfs’ cottage, I secretly made a poison apple. Its white side was safe to eat, and its bright red side held poison. By biting the safe half myself, I tricked Snow White into trusting me.',
    ],
    appleConnection:
      'I created the poisoned apple on purpose as a trap. Because it looked sweet, glossy, and delicious, Snow White could not tell that danger was hiding inside.',
    appleSymbolism:
      'In my story, the apple represents jealousy, deception, pride, and the harm caused when someone cares only about winning.',
    accuracyNote:
      'The Evil Queen is a fictional character from German folklore. Notice how the Brothers Grimm softened the character between 1812 (biological mother) and 1819 (stepmother). Later films gave her a different appearance and ending.',
    didYouKnow: [
      'In older versions of fairy tales, magic mirrors often stood for vanity—looking at yourself too much instead of caring for others.',
      'Red apples were painted on the outside of poison apples in art because red instantly catches the human eye.',
      'Unlike the queen in some films, the Grimm queen uses three different tricks before leaving the cottage.',
    ],
    vocabulary: [
      {
        term: 'jealousy',
        definition: 'An unhappy, angry feeling because someone else has something you want.',
        simpleExample: 'The queen’s jealousy grew stronger every time the mirror spoke.',
      },
      {
        term: 'vanity',
        definition: 'Caring too much about your own beauty or how others admire you.',
        simpleExample: 'Her vanity made her ask the mirror the same question every day.',
      },
      {
        term: 'rival',
        definition: 'A person competing against you for the same prize or position.',
        simpleExample: 'The queen unfairly treated Snow White as a rival.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'The Disguised Peddler Woman',
        caption: 'Cloaked in plum velvet, the queen offers a shiny two-tone apple at the cottage window.',
        sourceStoryId: 'poisoned-apple',
        alt: 'Fairytale illustration showing a cloaked queen holding out a glossy half-red, half-cream apple.',
      },
    ],
    relatedStoryIds: ['poisoned-apple'],
    narrationText:
      'The Evil Queen is a fictional character from the Brothers Grimm fairy tale Snow White, published in 1812. Driven by jealousy when her magic mirror praised Snow White, she disguised herself and created a two-tone apple with poison only in the red half. In the very first 1812 edition, she was Snow White’s mother; later editions changed her to a stepmother.',
    sources: [
      {
        title: 'Snow-White — Textual Notes on the 1812 Edition',
        publisher: 'University of Pittsburgh — Folklore Archive',
        url: 'https://sites.pitt.edu/~dash/grimm053.html',
        description: 'Documents how the Brothers Grimm revised the queen from mother to stepmother.',
        language: 'English',
        verified: true,
      },
    ],
    hotspot: { xPercent: 66.5, yPercent: 48, labelAlign: 'center' },
    portraitImage: USER_IMAGES.evilQueenCrop,
    portraitFocus: '50% 28%',
    portraitAlt: 'Classic storybook illustration of the disguised Evil Queen offering the poisoned red apple.',
  },
  {
    id: 'bill-gates',
    seatOrder: 9,
    name: 'Bill Gates',
    shortTitle: 'Co-founder of Microsoft & philanthropist',
    intro:
      'An American computer pioneer whose indirect connection to the apple comes from Microsoft’s famous rivalry with Apple.',
    category: 'historical',
    period: 'Born 1955 (Microsoft founded 1975)',
    origin: 'Seattle, Washington, United States',
    accentColor: 'ink',
    whoAmI:
      'I am Bill Gates, an American software programmer, author, and philanthropist. In 1975, together with my friend Paul Allen, I co-founded Microsoft—a company built to put helpful software on personal computers.',
    whenAndWhere:
      'Our story began in the United States during the 1970s and 1980s, as computers shrank from giant room-sized machines down to friendly boxes sitting on family and school desks.',
    storyOverview:
      'I never bit a magic apple or watched one fall from a tree! My seat at this table comes from a clever modern joke: for decades, my company Microsoft competed closely—and sometimes worked together—with a famous rival technology company named Apple.',
    storyDetailed: [
      'In the early 1970s, personal computers were tiny kits for hobbyists. Paul Allen and I started Microsoft in 1975 to write software languages so more people could use those new machines.',
      'In the 1980s, Microsoft built operating systems like MS-DOS and later Windows, which let people click buttons and pictures on screen instead of typing hard commands.',
      'At the same time, Apple (co-founded by Steve Jobs and Steve Wozniak) built the Macintosh computer with its famous graphical interface. Our two companies became fierce rivals, pushing each other to make computers easier, faster, and smarter.',
      'Still, Microsoft and Apple were not only enemies! Microsoft wrote important apps for early Mac computers, and in 1997 Microsoft even invested money to help Apple survive a difficult time. Later in life, I stepped back from daily company leadership to focus on global health and education charity work.',
    ],
    appleConnection:
      'My connection to the apple is indirect! I do not represent a literal fruit. I am connected to the Apple computer company—one of the most famous symbols of modern innovation and competition.',
    appleSymbolism:
      'In this modern story, the apple represents innovation, technology, creative competition, and changing how people work and learn.',
    accuracyNote:
      'Bill Gates is a real historical and living person. Important fact: Bill Gates co-founded Microsoft, NOT Apple. (Apple was co-founded by Steve Jobs, Steve Wozniak, and Ronald Wayne.) His link to the apple theme comes strictly from Microsoft’s rivalry and partnership with Apple.',
    didYouKnow: [
      'Marco De Angelis’s original cartoon humorously includes Bill Gates around the apple table—a playful modern twist next to legends and myths!',
      'Microsoft wrote early software programs like Excel and Word for Apple’s Macintosh computer.',
      'In 1997, Microsoft invested $150 million in Apple during a major turning point for personal computing.',
    ],
    vocabulary: [
      {
        term: 'innovation',
        definition: 'Creating a new idea, tool, or method that solves a problem in a better way.',
        simpleExample: 'Easy-to-use home computers were a huge innovation.',
      },
      {
        term: 'competition',
        definition: 'Trying to do better than another person or company aiming for the same goal.',
        simpleExample: 'Competition between companies often encourages faster progress.',
      },
      {
        term: 'software',
        definition: 'The programs and instructions that tell a computer what to do.',
        simpleExample: 'Microsoft focused mainly on writing useful computer software.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'The Personal Computing Desk',
        caption: 'Illustration of a 1980s computing desk highlighting the friendly rivalry of early graphical interfaces.',
        sourceStoryId: 'apple-of-innovation',
        alt: 'Illustration of an early 1980s personal computer workstation with a red apple resting beside notebooks.',
      },
    ],
    relatedStoryIds: ['apple-of-innovation'],
    narrationText:
      'Bill Gates is a real American programmer and philanthropist who co-founded Microsoft with Paul Allen in 1975. Unlike the other guests at this table, his connection to the apple is indirect: it comes from the famous competition—and occasional teamwork—between Microsoft and Apple during the personal computer revolution.',
    sources: [
      {
        title: 'Bill Gates — American Entrepreneur & Technologist',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/money/Bill-Gates',
        description: 'Accurate biography covering Microsoft, MS-DOS, Windows, and philanthropy.',
        language: 'English',
        verified: true,
      },
      {
        title: 'Personal Computing Archives',
        publisher: 'Computer History Museum',
        url: 'https://computerhistory.org/',
        description: 'Museum collections covering early Microsoft software and Apple Macintosh history.',
        language: 'English',
        verified: true,
      },
    ],
    hotspot: { xPercent: 75, yPercent: 52, labelAlign: 'right' },
    portraitImage: USER_IMAGES.billGatesPhoto,
    portraitFocus: '50% 20%',
    portraitAlt: 'Archival photograph of a young Bill Gates smiling beside a classic desktop computer in his office.',
  },
  {
    id: 'aphrodite',
    seatOrder: 10,
    name: 'Aphrodite',
    shortTitle: 'Greek goddess of love and beauty',
    intro:
      'The ancient Greek goddess who received the golden Apple of Discord from Paris on Mount Ida.',
    category: 'mythological',
    period: 'Ancient Greek mythology (c. 8th–7th century BCE)',
    origin: 'Ancient Greece (Eastern Mediterranean)',
    accentColor: 'gold',
    whoAmI:
      'I am Aphrodite, one of the twelve Olympian deities in ancient Greek mythology. People told stories about me as the goddess of love, beauty, and desire. The ancient Romans later called me Venus.',
    whenAndWhere:
      'My famous apple story takes place on Mount Ida, a sunny mountain near the ancient city of Troy (in modern-day northwestern Turkey), after a grand wedding on the Greek peninsula.',
    storyOverview:
      'When Eris, goddess of discord, tossed a golden apple inscribed “For the fairest” into a wedding feast, Hera, Athena, and I all claimed it. Zeus asked the young Trojan shepherd Paris to choose. I promised him the love of the most beautiful mortal woman—and he gave the golden apple to me.',
    storyDetailed: [
      'The trouble began at the wedding of Peleus and Thetis. Eris, the goddess of argument and discord, was not invited. Feeling insulted, she threw a shining golden apple onto the banquet table with the words “To the fairest”.',
      'Three powerful goddesses reached for the prize: Hera (queen of the gods), Athena (goddess of wisdom), and me, Aphrodite (goddess of love and beauty).',
      'Zeus did not want to anger any of us, so he sent Hermes to bring us to Paris, a prince living quietly as a shepherd on Mount Ida.',
      'Each goddess offered Paris a grand promise: Hera offered political power, Athena offered wisdom and military victory, and I offered the love of Helen of Sparta—already married to King Menelaus.',
      'Paris handed the golden apple to me. That decision delighted me, angered Hera and Athena, and set in motion the long, tragic events of the legendary Trojan War.',
    ],
    appleConnection:
      'The golden apple inscribed “To the fairest” was a prize that sparked argument, pride, and rivalry instead of peace.',
    appleSymbolism:
      'In my myth, the golden apple represents beauty, competition, desire, conflict, and how one choice can bring unexpected consequences.',
    accuracyNote:
      'Aphrodite is a mythological goddess from ancient Greece—not a historical person. Please do not confuse Aphrodite with Helen of Troy: Aphrodite is the goddess who won the golden apple; Helen is the mortal woman Aphrodite promised to Paris.',
    didYouKnow: [
      'In ancient Greek, the words on the apple were “Kalliste” (“For the most beautiful”).',
      'The story of the Judgment of Paris appeared in ancient Greek vase paintings over 2,500 years ago.',
      'Today in English, the phrase “apple of discord” means something that starts a big argument.',
    ],
    vocabulary: [
      {
        term: 'discord',
        definition: 'Disagreement, tension, or fighting between people.',
        simpleExample: 'The golden apple became famous as the Apple of Discord.',
      },
      {
        term: 'mythology',
        definition: 'A collection of traditional stories about gods, heroes, and how the world began.',
        simpleExample: 'Aphrodite appears throughout ancient Greek mythology.',
      },
      {
        term: 'conflict',
        definition: 'A serious argument or fight between two sides.',
        simpleExample: 'A small contest over one apple grew into a major conflict.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'The Judgment on Mount Ida',
        caption: 'Hera, Athena, and Aphrodite stand before Paris on the sunlit hills above the Aegean Sea.',
        sourceStoryId: 'apple-of-discord',
        focalPosition: '82% 45%',
        alt: 'Aphrodite standing in flowing ivory and gold robes on Mount Ida facing Paris.',
      },
    ],
    relatedStoryIds: ['apple-of-discord'],
    narrationText:
      'Aphrodite is the ancient Greek goddess of love and beauty. When Eris threw a golden apple marked for the fairest, Hera, Athena, and Aphrodite all claimed it. On Mount Ida, the shepherd Paris awarded the golden apple to Aphrodite. Do not confuse her with Helen of Troy: Aphrodite is the goddess, and Helen was the mortal woman promised to Paris.',
    sources: [
      {
        title: 'Judgment of Paris & Aphrodite',
        publisher: 'Theoi Greek Mythology Project',
        url: 'https://www.theoi.com/',
        description: 'Reference library collecting ancient Greek literary texts about Aphrodite and Mount Ida.',
        language: 'English',
        verified: true,
      },
      {
        title: 'The Judgment of Paris in Ancient Art',
        publisher: 'The Metropolitan Museum of Art',
        url: 'https://www.metmuseum.org/',
        description: 'Museum collections featuring ancient Greek vases and classical artworks of the myth.',
        language: 'English',
        verified: true,
      },
      {
        title: 'Troy: Myth and Reality',
        publisher: 'The British Museum',
        url: 'https://www.britishmuseum.org/',
        description: 'Curated exhibition resources exploring the stories and archaeology of ancient Troy.',
        language: 'English',
        verified: true,
      },
    ],
    hotspot: { xPercent: 84, yPercent: 52, labelAlign: 'right' },
    portraitImage: USER_IMAGES.aphroditeCloud,
    portraitFocus: '50% 18%',
    portraitAlt: 'Illustrated portrait of the Greek goddess Aphrodite holding up a glowing golden apple against the sky.',
  },
  {
    id: 'paris',
    seatOrder: 11,
    name: 'Paris',
    shortTitle: 'Trojan prince and reluctant judge',
    intro:
      'The young shepherd prince of Troy who had to decide which goddess should receive the golden Apple of Discord.',
    category: 'mythological',
    period: 'Ancient Greek mythology (Trojan War cycle)',
    origin: 'Troy / Mount Ida (Northwestern Anatolia, ancient Greek myth)',
    accentColor: 'gold',
    whoAmI:
      'I am Paris (also called Alexander in some ancient poems), a prince of the city of Troy. Because of a troubling prophecy when I was a baby, I grew up far from the palace, tending flocks of sheep on quiet Mount Ida.',
    whenAndWhere:
      'My famous decision happens on the grassy slopes of Mount Ida, overlooking the blue Aegean Sea, in the heroic age of ancient Greek mythology.',
    storyOverview:
      'One day Hermes arrived with three Olympian goddesses and a golden apple. I had to judge who was the fairest. Each goddess offered me a powerful gift. I picked Aphrodite’s gift—love—over power and wisdom, and handed her the golden apple.',
    storyDetailed: [
      'Living peacefully as a shepherd, I never expected three great goddesses—Hera, Athena, and Aphrodite—to walk across my hillside.',
      'Zeus had chosen me to judge the contest because people said I was honest and fair. I held the shining golden apple in my palm and tried to think carefully.',
      'Then the goddesses began offering bribes! Hera promised to make me king of Europe and Asia. Athena promised unmatched wisdom and victory in every battle. Aphrodite promised me the love of the most beautiful mortal woman in the world, Helen.',
      'I did not stop to think about whether Helen was already married, or how angry the other goddesses and Greek kings would become. Choosing with my heart rather than thinking about consequences, I gave the golden apple to Aphrodite.',
      'In myth, that single moment on a quiet mountain eventually brought warships across the sea and led to the ten-year Trojan War.',
    ],
    appleConnection:
      'The golden apple was placed in my hands to judge. Passing it to one goddess pleased her but turned two mighty goddesses—and many kingdoms—against Troy.',
    appleSymbolism:
      'In my story, the golden apple represents difficult choice, temptation, responsibility, and far-reaching consequences.',
    accuracyNote:
      'Paris is a mythological character from the ancient Greek Trojan War cycle (such as the lost epic poem Cypria and Homer’s Iliad). The Judgment of Paris is a myth, not a documented historical event.',
    didYouKnow: [
      'In the story, Paris was famous for judging fairly between two bulls—which is why Zeus picked him to judge the contest.',
      'Mount Ida really exists today in Turkey, though the story of the goddesses is ancient mythology.',
      'Ancient Greek vases often painted Paris wearing a shepherd’s tunic and carrying a curved wooden staff called a crook.',
    ],
    vocabulary: [
      {
        term: 'judgment',
        definition: 'Making a careful decision or choice after thinking about options.',
        simpleExample: 'The Judgment of Paris is one of the best-known Greek myths.',
      },
      {
        term: 'bribe',
        definition: 'A gift or promise offered unfairly to influence someone’s choice.',
        simpleExample: 'Each goddess offered Paris a powerful bribe to win the apple.',
      },
      {
        term: 'consequences',
        definition: 'The results—good or bad—that follow a decision.',
        simpleExample: 'Paris did not foresee the serious consequences of his choice.',
      },
    ],
    relatedIllustrations: [
      {
        title: 'Paris Holds the Golden Apple',
        caption: 'Seated with his shepherd crook and sheep, Paris gazes at the glowing golden apple.',
        sourceStoryId: 'apple-of-discord',
        focalPosition: '24% 48%',
        alt: 'Young Trojan shepherd Paris sitting on a stone on Mount Ida holding a glowing golden apple.',
      },
    ],
    relatedStoryIds: ['apple-of-discord'],
    narrationText:
      'Paris was a prince of Troy raised as a shepherd on Mount Ida in ancient Greek mythology. Zeus chose him to judge which goddess should receive the golden apple marked for the fairest. Hera offered power, Athena offered wisdom, and Aphrodite offered love. Paris chose Aphrodite—a decision that brought conflict and the legendary Trojan War.',
    sources: [
      {
        title: 'Paris & the Judgment on Mount Ida',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/topic/Paris-Greek-mythology',
        description: 'Clear encyclopedia entry summarizing Paris’s myth and role in the Trojan War cycle.',
        language: 'English',
        verified: true,
      },
      {
        title: 'Troy: Myth and Reality',
        publisher: 'The British Museum',
        url: 'https://www.britishmuseum.org/',
        description: 'Explore ancient art and stories connected to Paris, Troy, and the Aegean world.',
        language: 'English',
        verified: true,
      },
    ],
    hotspot: { xPercent: 91.5, yPercent: 54, labelAlign: 'right' },
    portraitImage: USER_IMAGES.parisTroy,
    portraitFocus: '50% 18%',
    portraitAlt: 'Classical painting of Prince Paris holding the golden apple and a bow with the walls of Troy behind him.',
  },
];

export const CHARACTER_MAP = Object.fromEntries(
  CHARACTERS.map((c) => [c.id, c])
) as Record<string, CharacterProfile>;
