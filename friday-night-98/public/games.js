// The games on the basement TV, in the order you scroll them.
// Retire one: change its "retired: false" to "retired: true".
// Add one: copy a line, give it a new id and put its picture at assets/c-<id>.webp (366 x 456).
// signIn: true means its page asks for a ChatGPT or Claude sign-in.
window.hubList = [
  { id: 'wedding', name: "Wedding Quest", url: 'https://wedding-quest-nine.vercel.app', signIn: false, retired: false, color: 0xffce3f },
  { id: 'sil', name: "According to Sil", url: 'https://wedding-quest-sil.vercel.app', signIn: false, retired: false, color: 0xffba51 },
  { id: 'after', name: "After Wedding Quest", url: 'https://after-wedding-quest.vercel.app', signIn: false, retired: false, color: 0x6ea0ff },
  { id: 'town', name: "Little Town", url: 'https://little-town-arianna.vercel.app', signIn: false, retired: false, color: 0xff8432 },
  { id: 'bones', name: "Dungeons of Bones 3D", url: 'https://dungeons-of-bones-3d-marcsarno.vercel.app', signIn: false, retired: false, color: 0xffb04b },
  { id: 'survivors', name: "Bones Survivors", url: 'https://claude.ai/artifact/AnNxggtQ8t2FsAHznH9mz9', signIn: true, retired: false, color: 0xffaf5c },
  { id: 'creek', name: "Grand Theft Coconut Creek", url: 'https://grand-theft-coconut-creek.vercel.app', signIn: false, retired: false, color: 0xffcd26 },
  { id: 'golf', name: "Midnight Golf", url: 'https://midnight-golf-wheat.vercel.app', signIn: false, retired: false, color: 0xff7927 },
  { id: 'cube', name: "Ugly Christmas Cube Attack", url: 'https://ugly-christmas-cube-attack.vercel.app', signIn: false, retired: false, color: 0xdbff26 },
  { id: 'legends', name: "Sarno Legends", url: 'https://sarno-legends.vercel.app', signIn: false, retired: false, color: 0xff5a45 },
  { id: 'yola', name: "Yola Zombie", url: 'https://yola-zombie.vercel.app', signIn: false, retired: false, color: 0x26ffef },
  { id: 'medical', name: "Yolanda's Medical Center", url: 'https://yolanda-specialty-medical-center.vercel.app', signIn: false, retired: false, color: 0xffa737 },
  { id: 'survival', name: "Sarno Survive", url: 'https://survive-clubhouse.vercel.app', signIn: false, retired: false, color: 0xff9a5b },
  { id: 'crab', name: "Crab Catcher", url: 'https://crab-catcher.vercel.app', signIn: false, retired: false, color: 0xff7c36 },
  { id: 'tennis', name: "Arianna's Tennis", url: 'https://kids-tennis.vercel.app', signIn: false, retired: false, color: 0xff8626 },
  { id: 'kitchen', name: "Arianna's Kitchen", url: 'https://ariannas-kitchen.vercel.app', signIn: false, retired: false, color: 0xffa026 },
  { id: 'cupcakes', name: "Arianna's Cupcakes", url: 'https://babysitter-two.vercel.app/cupcake', signIn: false, retired: false, color: 0x399aff },
  { id: 'squish', name: "Arianna's Squish Hunt", url: 'https://ariannas-squish-hunt.vercel.app', signIn: false, retired: false, color: 0x3baaff },
  { id: 'dumpling', name: "Dumpling House", url: 'https://dumpling-house-eta.vercel.app', signIn: false, retired: false, color: 0xffbc8c },
  { id: 'mahjong', name: "Babcia's Mahjong", url: 'https://babysitter-two.vercel.app/mahjong', signIn: false, retired: false, color: 0xff993c },
  { id: 'perihelion', name: "Perihelion", url: 'https://claude.ai/artifact/3QrRa5Se5NeLWzBu8jBZE7', signIn: true, retired: false, color: 0xff7528 },
  { id: 'spooky', name: "Spooky Hop", url: 'https://claude.ai/artifact/7w2smpi3WUFD48Uq6yA6Pt', signIn: true, retired: false, color: 0xffd426 },
  { id: 'booklet', name: "Sarno Game Studio", url: 'https://claude.ai/artifact/EBnyVEVGU6J6FJmY419Ndh', signIn: true, retired: false, color: 0xff7639 },
  { id: 'rally', name: 'Rune Rally', retired: false, color: 0xff3b85, builtIn: { kind: 'Playtest', art: 'game', crop: [502, 238, 184, 258], subtitle: 'Dodge cones \u2022 Collect stars' } },
]
window.hubGames = window.hubList
  .filter((g) => !g.retired || g.id === 'rally')
  .map((g) => ({
    id: g.id,
    name: g.name,
    kind: g.signIn ? 'Preview' : 'Play',
    art: 'c-' + g.id,
    crop: [0, 0, 366, 456],
    color: g.color,
    ...(g.url ? { url: g.url } : {}),
    ...g.builtIn,
  }))
window.hubCovers = window.hubGames.filter((g) => g.art.startsWith('c-')).map((g) => g.art)
