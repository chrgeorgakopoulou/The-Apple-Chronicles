import type { Storybook } from '../types';
import { STORY_IMAGES } from './characters';

const STORY_ARTWORK = {
  // Story 1: William Tell & Walter (100% consistent ink-and-watercolor)
  tellHatPole: '/src/assets/images/story1_hat_pole_1797784686726.jpg',
  tellRefuse: '/src/assets/images/s1_p2_refuse_1797789292816.jpg',
  tellWalter: '/src/assets/images/s1_p3_walter_1797789293980.jpg',
  tellLakeStorm: '/src/assets/images/story1_lake_storm_1797784685160.jpg',
  // Story 2: Adam, Eve & the Serpent (100% consistent modest woven-leaf watercolor & identical Eden landscape)
  edenWalledGarden: '/src/assets/images/s2_p1_walled_garden_1797790442405.jpg',
  edenOneRuleTree: '/src/assets/images/s2_p2_one_rule_tree_1797790441195.jpg',
  edenSerpentEve: '/src/assets/images/s2_p3_serpent_eve_1797789294913.jpg',
  edenLeavingGate: '/src/assets/images/story2_leaving_eden_1797784686537.jpg',
  // Story 3: Isaac Newton (100% consistent young Newton watercolor)
  newtonLeavingCambridge: '/src/assets/images/s3_p1_leaving_cambridge_1797790703918.jpg',
  newtonNotebook: '/src/assets/images/s3_p2_notebook_1797789295889.jpg',
  newtonGravityMoon: '/src/assets/images/story3_gravity_moon_1797784686808.jpg',
  // Story 4: Snow White & Evil Queen (100% consistent ink-and-watercolor)
  snowWhiteMirror: '/src/assets/images/story4_magic_mirror_1797784687804.jpg',
  snowWhiteCottage: '/src/assets/images/s4_p2_cottage_woods_1797790971789.jpg',
  snowWhiteApplePrep: '/src/assets/images/s4_p3_half_red_apple_1797790949872.jpg',
  snowWhiteWindow: '/src/assets/images/s4_p4_apple_window_1797790999763.jpg',
  snowWhiteChest: '/src/assets/images/s4_p5_forest_chest_1797790998435.jpg',
  // Story 5: Bill Gates & Microsoft vs. Apple (authentic archival photography)
  techRivalry:
    '/assets/aistudio/9Mx5pB6r1pSRXbaHOxcAl4G35auHrpzW3gBt651YZY-lk5Kr-RrvJxkpVTJTfv1CulvybCgaWKtU6n1kFD5ZTgrlw0Uko4g-3CZVy-SptWNkieqtI5M4pcisWeLYDaUoNOfoL8RWKbOUVOo5-9bW64aZ-Q2PQqMcDLjk_3600c2d4.jpg',
  // Story 6: Paris & Aphrodite (100% consistent ink-and-watercolor)
  erisWedding: '/src/assets/images/story6_eris_wedding_1797784688078.jpg',
  parisGoddessesClaim: '/src/assets/images/s6_p2_three_goddesses_1797791404971.jpg',
  parisThreeOffers: '/src/assets/images/s6_p4_paris_offers_1797791406338.jpg',
  parisTroyHorizon: '/src/assets/images/s6_p5_paris_troy_1797791406775.jpg',
} as const;

export const STORYBOOKS: Storybook[] = [
  {
    id: 'apple-of-courage',
    number: '01',
    title: 'The Apple of Courage',
    subtitle: 'William Tell & Walter',
    summary:
      'The story of the apple as a test of courage and freedom—when a Swiss father refuses to bow to an unfair rule and aims at an apple on his son’s head.',
    category: 'legendary',
    setting: 'Altdorf, Switzerland · c. 1307 (Legend)',
    characterIds: ['william-tell', 'walter'],
    coverImage: STORY_IMAGES.tell,
    coverFocus: '50% 35%',
    coverAlt: 'William Tell aiming his crossbow toward the bright red apple balanced on young Walter’s head in Altdorf square.',
    accuracyReminder:
      'William Tell and Walter belong to a Swiss legend traditionally set around 1307 (oldest known written version c. 1470). Note: Some modern illustrations draw a longbow, but traditional Swiss legends describe Tell using a crossbow.',
    scenes: [
      {
        id: 'tell-1',
        sceneNumber: 1,
        heading: 'The Hat on the Pole',
        caption:
          'High in the Swiss mountains, the unfair ruler Hermann Gessler placed his hat on a wooden pole in Altdorf square. He ordered every villager to bow low as they walked past.',
        narration:
          'Scene one: The Hat on the Pole. High in the Swiss mountains, the unfair ruler Hermann Gessler placed his hat on a wooden pole in Altdorf square. He ordered every villager to bow low as they walked past.',
        imageUrl: STORY_ARTWORK.tellHatPole,
        focalPosition: '50% 42%',
        alt: 'Medieval Altdorf market square with a feathered hat mounted atop a wooden pole while villagers bow past two guards.',
        figureLabel: 'Plate 1.1 · Altdorf Market Square',
        highlightNote: 'Notice the Swiss mountain landscape.',
      },
      {
        id: 'tell-2',
        sceneNumber: 2,
        heading: 'Refusing to Bow',
        caption:
          'William Tell walked through the square holding his young son Walter’s hand. He believed people should respect fair laws, not empty symbols of fear—so he walked straight past without bowing.',
        narration:
          'Scene two: Refusing to Bow. William Tell walked through the square holding his young son Walter’s hand. He believed people should respect fair laws, not empty symbols of fear, so he walked straight past without bowing.',
        imageUrl: STORY_ARTWORK.tellRefuse,
        focalPosition: '50% 42%',
        alt: 'Bearded William Tell in his green cloak and feathered hat holding young Walter’s hand as they walk past the feathered hat pole without bowing.',
        figureLabel: 'Plate 1.2 · Refusing to Bow',
        highlightNote: 'Traditional legends describe Tell with a crossbow—not Robin Hood.',
      },
      {
        id: 'tell-3',
        sceneNumber: 3,
        heading: 'A Brave Young Son',
        caption:
          'Gessler ordered a cruel punishment: shoot a red apple off Walter’s head! Guards tried to tie the boy to a linden tree, yet Walter stood calmly and refused to move.',
        narration:
          'Scene three: A Brave Young Son. Gessler ordered a cruel punishment: shoot a red apple off Walter’s head. Guards tried to tie the boy to a linden tree, yet Walter stood calmly and refused to move.',
        imageUrl: STORY_ARTWORK.tellWalter,
        focalPosition: '50% 38%',
        alt: 'Brave young Walter Tell standing calmly against the linden tree with a shiny red apple balanced on his head while townspeople watch.',
        figureLabel: 'Plate 1.3 · Walter’s Trust',
        highlightNote: 'In Schiller’s 1804 play, the boy is named Walter.',
      },
      {
        id: 'tell-4',
        sceneNumber: 4,
        heading: 'The Steady Shot',
        caption:
          'Tell quietly tucked a second arrow inside his coat. The whole square fell silent. Taking one deep breath, Tell aimed carefully and split the apple cleanly in half without hurting Walter.',
        narration:
          'Scene four: The Steady Shot. Tell quietly tucked a second arrow inside his coat. The whole square fell silent. Taking one deep breath, Tell aimed carefully and split the apple cleanly in half without hurting Walter.',
        imageUrl: STORY_IMAGES.tell,
        focalPosition: '50% 42%',
        alt: 'William Tell aiming his wooden crossbow across Altdorf square toward the red apple on Walter’s head.',
        figureLabel: 'Plate 1.4 · The Impossible Test',
        highlightNote: 'The second arrow showed Tell’s anger at unfair rule.',
      },
      {
        id: 'tell-5',
        sceneNumber: 5,
        heading: 'A Story of Freedom',
        caption:
          'Arrested for admitting why he carried the second arrow, Tell escaped during a storm on Lake Lucerne. Over centuries, his story became a proud symbol of Swiss independence and courage.',
        narration:
          'Scene five: A Story of Freedom. Arrested for admitting why he carried the second arrow, Tell escaped during a storm on Lake Lucerne. Over centuries, his story became a proud symbol of Swiss independence and courage.',
        imageUrl: STORY_ARTWORK.tellLakeStorm,
        focalPosition: '50% 48%',
        alt: 'Cloaked William Tell leaping from a wooden boat onto a rocky shore during a dramatic storm on Lake Lucerne.',
        figureLabel: 'Plate 1.5 · Legacy in the Alps',
        highlightNote: 'Today, a bronze statue celebrates the legend in Altdorf.',
      },
    ],
  },
  {
    id: 'forbidden-fruit',
    number: '02',
    title: 'The Forbidden Fruit',
    subtitle: 'Adam, Eve & the Serpent',
    summary:
      'The story of knowledge, temptation, and choice—beside a tree in the Garden of Eden, a question from a clever serpent changes everything.',
    category: 'biblical',
    setting: 'Garden of Eden · Ancient Religious Narrative',
    characterIds: ['adam', 'eve', 'the-serpent'],
    coverImage: STORY_IMAGES.eden,
    coverFocus: '50% 42%',
    coverAlt: 'Adam and Eve wearing modest woven green leaf garments looking up at the green serpent in the Garden of Eden.',
    accuracyReminder:
      'The Book of Genesis does NOT identify the forbidden fruit as an apple—it simply says “fruit”. Also, identifying the serpent with Satan belongs to later religious interpretation.',
    scenes: [
      {
        id: 'eden-1',
        sceneNumber: 1,
        heading: 'The Walled Garden',
        caption:
          'At the beginning of the Book of Genesis, Adam and Eve live peacefully in the Garden of Eden. Rivers, blossoms, and hundreds of fruit trees surround them in warm morning light.',
        narration:
          'Scene one: The Walled Garden. At the beginning of the Book of Genesis, Adam and Eve live peacefully in the Garden of Eden. Rivers, blossoms, and hundreds of fruit trees surround them in warm morning light.',
        imageUrl: STORY_ARTWORK.edenWalledGarden,
        focalPosition: '50% 48%',
        alt: 'The peaceful walled Garden of Eden in warm morning light, with the stone wall, arched gate, wildflowers, cypress trees, and central fruit tree—without Adam, Eve, or the serpent.',
        figureLabel: 'Plate 2.1 · Peace in Eden',
        highlightNote: 'One tree stood at the center: the Tree of Knowledge.',
      },
      {
        id: 'eden-2',
        sceneNumber: 2,
        heading: 'One Simple Rule',
        caption:
          'They may eat freely from every tree in the garden—except one. The Tree of the Knowledge of Good and Evil is forbidden. Still, nobody ever named its fruit an apple in Genesis.',
        narration:
          'Scene two: One Simple Rule. They may eat freely from every tree in the garden except one. The Tree of the Knowledge of Good and Evil is forbidden. Still, nobody ever named its fruit an apple in Genesis.',
        imageUrl: STORY_ARTWORK.edenOneRuleTree,
        focalPosition: '50% 46%',
        alt: 'The exact same central fruit tree in the walled Garden of Eden bathed in soft morning sunbeams, before the serpent arrives—with no people and no serpent.',
        figureLabel: 'Plate 2.2 · The Middle Tree',
        highlightNote: 'The Hebrew text says only “peri”, meaning fruit.',
      },
      {
        id: 'eden-3',
        sceneNumber: 3,
        heading: 'A Clever Question',
        caption:
          'From a high branch, the clever serpent speaks quietly to Eve. It questions the rule and tells her that eating the fruit will open her eyes and bring wisdom.',
        narration:
          'Scene three: A Clever Question. From a high branch, the clever serpent speaks quietly to Eve. It questions the rule and tells her that eating the fruit will open her eyes and bring wisdom.',
        imageUrl: STORY_ARTWORK.edenSerpentEve,
        focalPosition: '50% 44%',
        alt: 'Adam and Eve wearing modest woven green leaf garments listening thoughtfully as the green serpent speaks from a branch in the apple tree.',
        figureLabel: 'Plate 2.3 · The Serpent’s Question',
        highlightNote: 'Calling the serpent Satan came from later interpretation.',
      },
      {
        id: 'eden-4',
        sceneNumber: 4,
        heading: 'The Choice',
        caption:
          'Eve looks closely at the fruit: it appears pleasing, good to eat, and able to bring understanding. She picks one, tastes it, and shares it with Adam. He chooses to eat it too.',
        narration:
          'Scene four: The Choice. Eve looks closely at the fruit: it appears pleasing, good to eat, and able to bring understanding. She picks one, tastes it, and shares it with Adam. He chooses to eat it too.',
        imageUrl: STORY_IMAGES.eden,
        focalPosition: '50% 48%',
        alt: 'Adam and Eve wearing modest woven green leaf garments looking thoughtfully up at the serpent holding out the red fruit.',
        figureLabel: 'Plate 2.4 · A Shared Decision',
        highlightNote: 'Notice how both wore fig leaves after their choice.',
      },
      {
        id: 'eden-5',
        sceneNumber: 5,
        heading: 'Leaving the Garden',
        caption:
          'Ashamed of their broken rule, they hide among the trees and blame each other. Soon they step through the stone gate into the wider world—learning about work, responsibility, and consequences.',
        narration:
          'Scene five: Leaving the Garden. Ashamed of their broken rule, they hide among the trees and blame each other. Soon they step through the stone gate into the wider world, learning about work, responsibility, and consequences.',
        imageUrl: STORY_ARTWORK.edenLeavingGate,
        focalPosition: '50% 45%',
        alt: 'Adam and Eve modestly dressed in green leaf tunics walking through an arched stone gate out of Eden toward sunlit distant hills.',
        figureLabel: 'Plate 2.5 · Through the Gate',
        highlightNote: 'Artists later chose apples partly from Latin “malum” (apple/evil).',
      },
    ],
  },
  {
    id: 'apple-of-discovery',
    number: '03',
    title: 'The Apple of Discovery',
    subtitle: 'Isaac Newton',
    summary:
      'The story of observation, curiosity, and science—how a falling apple inspired young Isaac Newton to ask why things fall straight down.',
    category: 'historical',
    setting: 'Woolsthorpe Manor, England · c. 1666 (History)',
    characterIds: ['isaac-newton'],
    coverImage: STORY_IMAGES.newton,
    coverFocus: '50% 40%',
    coverAlt: 'Young Isaac Newton writing beneath an apple tree at Woolsthorpe Manor while a red apple falls straight downward.',
    accuracyReminder:
      'Newton really told friends about watching a falling apple, as recorded by William Stukeley in 1752. However, there is NO reliable evidence that the apple hit his head.',
    scenes: [
      {
        id: 'newton-1',
        sceneNumber: 1,
        heading: 'Leaving Cambridge',
        caption:
          'In 1665, a serious illness called the Great Plague closed Cambridge University. Young Isaac Newton traveled home to his family’s quiet stone farmhouse at Woolsthorpe Manor.',
        narration:
          'Scene one: Leaving Cambridge. In 1665, a serious illness called the Great Plague closed Cambridge University. Young Isaac Newton traveled home to his family’s quiet stone farmhouse at Woolsthorpe Manor.',
        imageUrl: STORY_ARTWORK.newtonLeavingCambridge,
        focalPosition: '50% 42%',
        alt: 'Young Isaac Newton carrying a leather satchel and notebook along a quiet English country lane from the distant university spires of Cambridge toward Woolsthorpe Manor farmhouse.',
        figureLabel: 'Plate 3.1 · Leaving Cambridge',
        highlightNote: 'Today Woolsthorpe Manor is cared for by the National Trust.',
      },
      {
        id: 'newton-2',
        sceneNumber: 2,
        heading: 'A Curious Mind',
        caption:
          'With no crowded classrooms, Newton filled thick leather notebooks with ideas about mathematics, sunlight, and motion. He loved noticing small patterns in everyday nature.',
        narration:
          'Scene two: A Curious Mind. With no crowded classrooms, Newton filled thick leather notebooks with ideas about mathematics, sunlight, and motion. He loved noticing small patterns in everyday nature.',
        imageUrl: STORY_ARTWORK.newtonNotebook,
        focalPosition: '50% 35%',
        alt: 'Young Isaac Newton writing with a quill pen in a leather notebook beside a sunlit stone window overlooking the Woolsthorpe apple orchard.',
        figureLabel: 'Plate 3.2 · The Quiet Notebook',
        highlightNote: 'Cambridge Digital Library preserves Newton’s real notebooks.',
      },
      {
        id: 'newton-3',
        sceneNumber: 3,
        heading: 'Straight Down to Earth',
        caption:
          'One afternoon under a Flower of Kent apple tree, Newton watched a ripe apple fall. It dropped straight down toward the ground—not sideways or up! And no, it did not hit his head.',
        narration:
          'Scene three: Straight Down to Earth. One afternoon under a Flower of Kent apple tree, Newton watched a ripe apple fall. It dropped straight down toward the ground, not sideways or up. And no, it did not hit his head.',
        imageUrl: STORY_IMAGES.newton,
        focalPosition: '50% 45%',
        alt: 'Young Isaac Newton writing under a tree while a ripe red apple falls straight downward with Woolsthorpe Manor behind him.',
        figureLabel: 'Plate 3.3 · Observing the Fall',
        highlightNote: 'Stukeley wrote in 1752 that Newton watched it fall.',
      },
      {
        id: 'newton-4',
        sceneNumber: 4,
        heading: 'Reaching Toward the Moon',
        caption:
          'Newton asked a bold question: if an invisible force pulls an apple from a high branch, could that exact same force—gravity—reach all the way into space and pull the Moon?',
        narration:
          'Scene four: Reaching Toward the Moon. Newton asked a bold question: if an invisible force pulls an apple from a high branch, could that exact same force, gravity, reach all the way into space and pull the Moon?',
        imageUrl: STORY_ARTWORK.newtonGravityMoon,
        focalPosition: '50% 48%',
        alt: 'Twilight English apple orchard with a falling red apple and subtle golden orbital arcs reaching toward the full Moon.',
        figureLabel: 'Plate 3.4 · One Universal Force',
        highlightNote: 'Curiosity connected an orchard apple to the night sky.',
      },
      {
        id: 'newton-5',
        sceneNumber: 5,
        heading: 'Years of Hard Work',
        caption:
          'Discovery takes patience. Newton spent about twenty years checking his math before publishing his famous book Principia Mathematica in 1687—changing science forever.',
        narration:
          'Scene five: Years of Hard Work. Discovery takes patience. Newton spent about twenty years checking his math before publishing his famous book Principia Mathematica in 1687, changing science forever.',
        customVisual: 'newton-principia-1687',
        alt: 'Illustrated open leather-bound copy of Newton’s Principia Mathematica (1687) showing orbital diagrams, quill, and wax seal.',
        figureLabel: 'Plate 3.5 · From Question to Law',
        highlightNote: 'True science relies on testing ideas over many years.',
      },
    ],
  },
  {
    id: 'poisoned-apple',
    number: '04',
    title: 'The Poisoned Apple',
    subtitle: 'Snow White & the Evil Queen',
    summary:
      'The story of jealousy, deception, and trust—how the Evil Queen disguises a bright half-red apple to trick kind Snow White.',
    category: 'fictional',
    setting: 'Woodland Cottage · Brothers Grimm, 1812 (Fiction)',
    characterIds: ['snow-white', 'the-evil-queen'],
    coverImage: STORY_ARTWORK.snowWhiteMirror,
    coverFocus: '50% 35%',
    coverAlt: 'Crowned Evil Queen in a plum gown gazing into the golden magic mirror inside her candlelit stone castle.',
    accuracyReminder:
      'Snow White was published by the Brothers Grimm in 1812. In the first edition, the queen was her biological mother (later changed to stepmother in 1819), and Snow White woke up when a bump shook the apple loose—not from a kiss.',
    scenes: [
      {
        id: 'snow-1',
        sceneNumber: 1,
        heading: 'The Magic Mirror',
        caption:
          'Far away inside a stone castle, the Queen asked her magic mirror each day who was the fairest in the land. When it answered “Snow White”, dark jealousy filled her mind.',
        narration:
          'Scene one: The Magic Mirror. Far away inside a stone castle, the Queen asked her magic mirror each day who was the fairest in the land. When it answered Snow White, dark jealousy filled her mind.',
        imageUrl: STORY_ARTWORK.snowWhiteMirror,
        focalPosition: '50% 35%',
        alt: 'Crowned Evil Queen in a candlelit stone castle chamber gazing intently into an ornate golden magic mirror.',
        figureLabel: 'Plate 4.1 · Pride and Jealousy',
        highlightNote: 'In 1812, the Brothers Grimm called her Snow White’s mother.',
      },
      {
        id: 'snow-2',
        sceneNumber: 2,
        heading: 'The Cottage in the Forest',
        caption:
          'Kind young Snow White found shelter in a tidy cottage belonging to seven hardworking dwarfs. Before leaving for the hills each morning, they warned her: never let strangers inside.',
        narration:
          'Scene two: The Cottage in the Forest. Kind young Snow White found shelter in a tidy cottage belonging to seven hardworking dwarfs. Before leaving for the hills each morning, they warned her: never let strangers inside.',
        imageUrl: STORY_ARTWORK.snowWhiteCottage,
        focalPosition: '50% 45%',
        alt: 'Half-timbered woodland cottage with warm glowing windows and chimney smoke nestled among tall pine trees at twilight.',
        figureLabel: 'Plate 4.2 · Shelter Among the Pines',
        highlightNote: 'The dwarfs had no individual names in the 1812 book.',
      },
      {
        id: 'snow-3',
        sceneNumber: 3,
        heading: 'Two Colors, One Trap',
        caption:
          'After two failed disguises, the Queen crafted an extraordinary apple. The white half was completely harmless—but the glossy crimson red half carried sleeping poison.',
        narration:
          'Scene three: Two Colors, One Trap. After two failed disguises, the Queen crafted an extraordinary apple. The white half was completely harmless, but the glossy crimson red half carried sleeping poison.',
        imageUrl: STORY_ARTWORK.snowWhiteApplePrep,
        focalPosition: '50% 38%',
        alt: 'The Queen in her plum-and-gold gown seated inside her candlelit stone castle chamber inspecting the half-crimson, half-cream apple on a brass plate beside small glass bottles.',
        figureLabel: 'Plate 4.3 · The Half-Red Apple',
        highlightNote: 'Fairy tales often warn that pretty surfaces can hide danger.',
      },
      {
        id: 'snow-4',
        sceneNumber: 4,
        heading: 'A Clever Trick',
        caption:
          'At the open window, the disguised Queen bit the safe white half first so Snow White would trust her. Seeing no harm, Snow White took a bite of the red half and fell into a deep sleep.',
        narration:
          'Scene four: A Clever Trick. At the open window, the disguised Queen bit the safe white half first so Snow White would trust her. Seeing no harm, Snow White took a bite of the red half and fell into a deep sleep.',
        imageUrl: STORY_ARTWORK.snowWhiteWindow,
        focalPosition: '50% 40%',
        alt: 'At the open candlelit cottage window, the disguised Queen in a plum hooded cloak offers the half-crimson, half-cream apple to young Snow White inside.',
        figureLabel: 'Plate 4.4 · Broken Trust',
        highlightNote: 'In later movie adaptations, the apple is entirely red.',
      },
      {
        id: 'snow-5',
        sceneNumber: 5,
        heading: 'The Original Ending',
        caption:
          'The grieving dwarfs laid Snow White in a glass chest. In the 1812 Grimm story, she awoke when a servant stumbled—shaking the apple piece safely out of her throat!',
        narration:
          'Scene five: The Original Ending. The grieving dwarfs laid Snow White in a glass chest. In the 1812 Grimm story, she awoke when a servant stumbled, shaking the apple piece safely out of her throat.',
        imageUrl: STORY_ARTWORK.snowWhiteChest,
        focalPosition: '50% 48%',
        alt: 'Ornate gold-trimmed glass chest resting peacefully open on a mossy stone plinth among pine trees, dawn mist, forest birds, and wildflowers.',
        figureLabel: 'Plate 4.5 · Waking in the Grimm Tale',
        highlightNote: 'Compare the 1812 text with modern film versions!',
      },
    ],
  },
  {
    id: 'apple-of-innovation',
    number: '05',
    title: 'The Apple of Innovation',
    subtitle: 'Bill Gates',
    summary:
      'The story of technological progress and the rivalry between Microsoft and Apple—reshaping how millions of people use computers.',
    category: 'historical',
    setting: 'United States · 1975–1997 (Modern History)',
    characterIds: ['bill-gates'],
    coverImage: STORY_ARTWORK.techRivalry,
    coverFocus: '50% 8%',
    coverAlt: 'Archival split photograph of Steve Jobs leaning on a Macintosh computer and Bill Gates leaning on a Microsoft computer.',
    accuracyReminder:
      'Bill Gates co-founded Microsoft with Paul Allen in 1975—NOT Apple. His connection to the apple theme is indirect, through Microsoft’s competition and cooperation with Apple.',
    scenes: [
      {
        id: 'tech-1',
        sceneNumber: 1,
        heading: 'Computers Come Home',
        caption:
          'In the 1970s, computers began shrinking from huge room-sized machines down to small kits for desks. Young programmers Bill Gates and Paul Allen founded Microsoft in 1975 to write software for them.',
        narration:
          'Scene one: Computers Come Home. In the 1970s, computers began shrinking from huge room-sized machines down to small kits for desks. Young programmers Bill Gates and Paul Allen founded Microsoft in 1975 to write software for them.',
        customVisual: 'innovation-desk',
        alt: 'Warm editorial illustration of a 1970s and 1980s desk with notebooks, keyboard, and a desktop computer.',
        figureLabel: 'Plate 5.1 · The Software Spark (1975)',
        highlightNote: 'Bill Gates focused on software that ran on many computers.',
      },
      {
        id: 'tech-2',
        sceneNumber: 2,
        heading: 'A Rival Named Apple',
        caption:
          'Just a year later in 1976, Steve Jobs, Steve Wozniak, and Ronald Wayne founded Apple. They chose an apple as their company name—and designed sleek computers with friendly icons and mice.',
        narration:
          'Scene two: A Rival Named Apple. Just a year later in 1976, Steve Jobs, Steve Wozniak, and Ronald Wayne founded Apple. They chose an apple as their company name and designed sleek computers with friendly icons and mice.',
        customVisual: 'innovation-gui',
        alt: 'Illustration of an early graphical user interface with clean windows, icons, and a mouse pointer.',
        figureLabel: 'Plate 5.2 · Icons & Windows',
        highlightNote: 'Microsoft and Apple both drew inspiration from earlier lab research.',
      },
      {
        id: 'tech-3',
        sceneNumber: 3,
        heading: 'Rivalry Pushes Progress',
        caption:
          'Through the 1980s and 1990s, Apple’s Macintosh and Microsoft’s Windows competed closely. Every new screen, font, and tool pushed both companies to think smarter and faster.',
        narration:
          'Scene three: Rivalry Pushes Progress. Through the 1980s and 1990s, Apple’s Macintosh and Microsoft’s Windows competed closely. Every new screen, font, and tool pushed both companies to think smarter and faster.',
        imageUrl: STORY_ARTWORK.techRivalry,
        focalPosition: '50% 8%',
        alt: 'Split photograph comparing Steve Jobs with Apple’s Macintosh and Bill Gates with Microsoft software.',
        figureLabel: 'Plate 5.3 · Creative Competition',
        highlightNote: 'Competition often gives users better, faster choices.',
      },
      {
        id: 'tech-4',
        sceneNumber: 4,
        heading: 'Surprising Teamwork',
        caption:
          'Even strong rivals sometimes work together. Microsoft built popular apps like Word and Excel for Mac computers—and in 1997 invested money to help Apple recover from a tough period.',
        narration:
          'Scene four: Surprising Teamwork. Even strong rivals sometimes work together. Microsoft built popular apps like Word and Excel for Mac computers, and in 1997 invested money to help Apple recover from a tough period.',
        customVisual: 'innovation-rivalry',
        alt: 'Editorial diagram illustrating the 1997 partnership between Microsoft (Word and Excel for Mac) and Apple.',
        figureLabel: 'Plate 5.4 · Partners in 1997',
        highlightNote: 'Gates’s seat at the banquet table is a playful modern joke.',
      },
      {
        id: 'tech-5',
        sceneNumber: 5,
        heading: 'A New Meaning for the Apple',
        caption:
          'Today, millions of students around the world carry ideas from both companies in classrooms and pockets—turning an ancient fruit’s name into an everyday sign of innovation.',
        narration:
          'Scene five: A New Meaning for the Apple. Today, millions of students around the world carry ideas from both companies in classrooms and pockets, turning an ancient fruit’s name into an everyday sign of innovation.',
        customVisual: 'innovation-future',
        alt: 'Warm editorial illustration connecting notebooks, personal computers, and global classrooms.',
        figureLabel: 'Plate 5.5 · Innovation Today',
        highlightNote: 'Remember: Gates represents Microsoft, linked indirectly to Apple.',
      },
    ],
  },
  {
    id: 'apple-of-discord',
    number: '06',
    title: 'The Apple of Discord',
    subtitle: 'Paris & Aphrodite',
    summary:
      'The story of beauty, competition, and discord—a golden apple marked “For the fairest” sparks a divine contest and the Trojan War.',
    category: 'mythological',
    setting: 'Mount Ida, near Troy · Ancient Greek Mythology',
    characterIds: ['paris', 'aphrodite'],
    coverImage: STORY_IMAGES.paris,
    coverAlt: 'Trojan shepherd Paris holding a glowing golden apple before Hera, Athena, and Aphrodite.',
    accuracyReminder:
      'Aphrodite and Paris are mythological characters from ancient Greek storytelling. Do not confuse Aphrodite (the goddess) with Helen of Troy (the mortal woman promised to Paris).',
    scenes: [
      {
        id: 'paris-1',
        sceneNumber: 1,
        heading: 'An Uninvited Guest',
        caption:
          'At a royal wedding feast, Eris—the goddess of discord—was left off the guest list. Angry, she tossed a shining golden apple onto the table marked with two words: “For the fairest.”',
        narration:
          'Scene one: An Uninvited Guest. At a royal wedding feast, Eris, the goddess of discord, was left off the guest list. Angry, she tossed a shining golden apple onto the table marked with two words: For the fairest.',
        imageUrl: STORY_ARTWORK.erisWedding,
        focalPosition: '50% 48%',
        alt: 'Ancient Greek wedding banquet where guests stare in surprise at a glowing golden apple as hooded Eris leaves through an archway.',
        figureLabel: 'Plate 6.1 · The Golden Prize',
        highlightNote: 'In Greek, the word is “Kalliste”—for the most beautiful.',
      },
      {
        id: 'paris-2',
        sceneNumber: 2,
        heading: 'Three Goddesses Claim It',
        caption:
          'Three powerful Olympian goddesses immediately stepped forward: Hera, queen of the gods; Athena, goddess of wisdom; and Aphrodite, goddess of love and beauty.',
        narration:
          'Scene two: Three Goddesses Claim It. Three powerful Olympian goddesses immediately stepped forward: Hera, queen of the gods; Athena, goddess of wisdom; and Aphrodite, goddess of love and beauty.',
        imageUrl: STORY_ARTWORK.parisGoddessesClaim,
        focalPosition: '50% 42%',
        alt: 'On the marble banquet terrace overlooking the Aegean Sea, Hera, Athena (with owl and bronze helmet), and Aphrodite all step forward reaching for the glowing golden apple.',
        figureLabel: 'Plate 6.2 · Hera, Athena & Aphrodite',
        highlightNote: 'Spot the peacock (Hera), owl (Athena), and warm light (Aphrodite).',
      },
      {
        id: 'paris-3',
        sceneNumber: 3,
        heading: 'The Shepherd Judge',
        caption:
          'Not wishing to anger any goddess, Zeus sent them to Mount Ida above the Aegean Sea. There, young Trojan prince Paris lived peacefully tending sheep—and suddenly held the impossible choice.',
        narration:
          'Scene three: The Shepherd Judge. Not wishing to anger any goddess, Zeus sent them to Mount Ida above the Aegean Sea. There, young Trojan prince Paris lived peacefully tending sheep and suddenly held the impossible choice.',
        imageUrl: STORY_IMAGES.paris,
        focalPosition: '50% 42%',
        alt: 'Shepherd Paris seated beside white sheep on Mount Ida holding the glowing golden apple before Hera, Athena, and Aphrodite.',
        figureLabel: 'Plate 6.3 · Mount Ida',
        highlightNote: 'Zeus chose Paris because he was known to judge fairly.',
      },
      {
        id: 'paris-4',
        sceneNumber: 4,
        heading: 'Promises and Bribes',
        caption:
          'Hera offered power over vast kingdoms. Athena promised wisdom and victory in battle. Aphrodite offered the love of Helen—the most beautiful mortal woman in Greece.',
        narration:
          'Scene four: Promises and Bribes. Hera offered power over vast kingdoms. Athena promised wisdom and victory in battle. Aphrodite offered the love of Helen, the most beautiful mortal woman in Greece.',
        imageUrl: STORY_ARTWORK.parisThreeOffers,
        focalPosition: '50% 38%',
        alt: 'Close view on Mount Ida as young shepherd Paris listens attentively holding the golden apple while Aphrodite extends her hand, Athena holds a parchment scroll and helmet with owl, and Hera holds her golden scepter.',
        figureLabel: 'Plate 6.4 · Three Offers',
        highlightNote: 'Notice that Helen was a mortal woman—not a goddess.',
      },
      {
        id: 'paris-5',
        sceneNumber: 5,
        heading: 'One Choice, Many Consequences',
        caption:
          'Paris handed the golden apple to Aphrodite. Joy turned quickly to rivalry: the offended goddesses never forgot, and myth says that single apple sparked the long Trojan War.',
        narration:
          'Scene five: One Choice, Many Consequences. Paris handed the golden apple to Aphrodite. Joy turned quickly to rivalry: the offended goddesses never forgot, and myth says that single apple sparked the long Trojan War.',
        imageUrl: STORY_ARTWORK.parisTroyHorizon,
        focalPosition: '50% 48%',
        alt: 'A golden apple and olive branch rest on a weathered marble balustrade overlooking the Aegean Sea as ancient Greek ships sail toward the distant walled citadel of Troy.',
        figureLabel: 'Plate 6.5 · Toward Troy',
        highlightNote: 'Today “apple of discord” means the cause of an argument.',
      },
    ],
  },
];
