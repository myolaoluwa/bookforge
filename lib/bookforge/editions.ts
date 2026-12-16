export type Edition = {
  id: string
  title: string
  width: number
  height: number
  credit: string
  detail: string
  alt: string
  contents?: string
  excerpt?: {heading: string; start: number | null}
  wrap?: boolean
  picturePages?: {label:string; suffix:string; alt:string; width?:number; height?:number}[]
}

export const covers: Edition[] = [
  {
    id: 'christmas-list', width: 1800, height: 1163, wrap: true,
    title: 'The Killer Is on the Christmas List', credit: 'Martin B. Scott',
    alt: 'A full Christmas mystery cover with a handwritten list, red pen and evergreen border on the back.',
    detail: 'A single name crossed out in red gives the reader a clue to the puzzle inside. Turn to the back and the same holly and gold lettering frame the rules of the game.'
  },
  {
    id: 'weaver', width: 739, height: 1142, title: 'The Weaver of Dreams', credit: 'Arthur Vance',
    alt: 'A crowned figure holds luminous threads beneath tall gold lettering.',
    detail: 'The title fills the upper half of the cover. Fine threads lead the eye back to the figure at the centre, even in a small bookstore preview.'
  },
  {
    id: 'blueprint', width: 728, height: 1024, title: 'The Blueprint Philosophy', credit: 'Stephanie Ross-Copes',
    alt: 'A portrait beside a Camden street at sunset, with a rolled blueprint below.',
    detail: 'A portrait and a childhood street share the cover. The deep blue of the architectural drawing leaves room for the subtitle and author credit.'
  },
  {
    id: 'exodus', width: 850, height: 1283, title: 'Exodus Movement for Africa', credit: 'Helen Brook Solomon',
    alt: 'A glowing map of Africa surrounded by travellers, ships and city skylines.',
    detail: 'The gold arc around the title continues into the outline of Africa. The subtitle sits on a quieter band of sky above the landscape.'
  },
  {
    id: 'obsidian', width: 709, height: 1114, title: 'The Obsidian Tides', credit: 'Finn Oliver · Cover concept 5',
    alt: 'A jewelled border frames a storm-lit tower and two figures on opposite shores.',
    detail: 'An arch of branches and stone frames the title. The turquoise light on the sword repeats in the water at the foot of the cover.'
  }
]

export const interiors: Edition[] = [
  {
    id: 'blueprint-hardcover', excerpt: {heading: 'Chapter 1 · In All Thy Getting, Get Understanding', start: 1}, width: 700, height: 1050,
    title: 'The Blueprint Philosophy', credit: 'Stephanie Ross Copes · Hardcover',
    alt: 'Hardcover title page with the subtitle and author’s name in italics.',
    contents: 'Contents page listing introductory material, chapters, sections and closing reflections.',
    detail: 'The hardcover moves from an illustrated jacket to a spare title page. Roman numerals mark the opening pages, then the numbering starts again with the first chapter.'
  },
  {
    id: 'when-god-says-no', excerpt: {heading: 'Chapter 1 · The Johnsons', start: 2}, width: 680, height: 1050,
    title: 'When God Says, “No”', credit: 'Jami Jones Ervin',
    alt: 'A centred novel title and author credit above a wide expanse of white space.',
    contents: 'First contents page with twenty-three numbered chapter entries.',
    detail: 'The novel opens with three short lines of type. In the longer contents list, dotted guides lead from each chapter number to its opening page.'
  },
  {
    id: 'meat-matters', excerpt: {heading: 'Chapter 1 · Carnivore Foundations', start: 1}, width: 700, height: 1050,
    title: 'Meat Matters', credit: 'Monika Marrow',
    alt: 'A compact title and multiline italic subtitle with the author’s name below.',
    contents: 'A single contents page with eleven chapters, extras and references.',
    detail: 'The subtitle takes three lines, with a change to italic type separating it from the main title. The contents bring eleven chapters, extras and references onto one page.'
  },
  {
    id: 'through-you', excerpt: {heading: 'Chapter 1 · Question Everything', start: 14}, width: 690, height: 1050, title: 'Through You to You', credit: 'Myeisha Thompson',
    alt: 'Two-tone title page with a short subtitle and centred author credit.',
    contents: 'Botanical ornament above the contents, with three stages and five chapters.',
    detail: 'The two lines of the title use different weights and colours. In the contents, the three stages sit alongside the chapters so readers can find their place in the programme.'
  },
  {
    id: 'tricks', excerpt: {heading: 'Chapter 2 · The Miracle Question exercise', start: 15}, width: 700, height: 1050, title: 'Dr. T’s Cheap Therapist Tricks', credit: 'Dr. Tina Thomas',
    alt: 'Title page with the subtitle Shortcuts to an Extraordinary Life.',
    contents: 'Contents with Roman numerals for the opening pages and italic chapter descriptions.',
    detail: 'Chapter names and page numbers share one line. A second line in italics explains each topic without interrupting the column of page numbers.'
  },
  {
    id: 'doubt', excerpt: {heading: 'Chapter 2 · Windell’s Neighborhood', start: 16}, width: 700, height: 1050, title: 'Persuasive Doubt', credit: 'The Perfect Man · Manuscript draft',
    alt: 'Part One divider for The Perfect Man, set with generous white space.',
    contents: 'The first twenty numbered chapters, with dotted guides to the page numbers.',
    detail: 'An understated part divider gives the thriller a pause before the opening chapter. The contents keep twenty chapter entries aligned on a single page.'
  },
  {
    id: 'healthy', excerpt: {heading: 'Chapter 1 · Why Diets Fail', start: 1}, width: 700, height: 1050, title: 'Healthy Looks Good on You', credit: 'Kathie Ellsworth',
    alt: 'Title page of A Short Guide to Lasting Weight Loss with a low author credit.',
    contents: 'A compact contents page listing the introduction and thirteen chapters.',
    detail: 'The title and italic subtitle sit together at the top of the page. The author credit sits near the foot, leaving a wide space between the two.'
  }
]

export const childrensBooks: Edition[] = [
  {
    id: 'raccoon', title: 'A Raccoon’s Christmas', credit: 'Dawn Gregory',
    width: 854, height: 1280,
    alt: 'A young raccoon with a lantern outside a snow-covered cottage.',
    detail: 'A lantern lights the title page and reappears beside the chapter list. The separate wrap carries the title A Raccoon Christmas.',
    picturePages: [
      {label:'Contents',suffix:'-contents',alt:'Holly, a raccoon and a glowing lantern frame the chapter list.'},
      {label:'Page 10',suffix:'-owl',alt:'Arthur meets Oliver Owl in the snow below a short passage of text.'},
      {label:'Full wrap',suffix:'-wrap',alt:'A Raccoon Christmas by Dawn Gregory, with a family around a Christmas tree on the front and two friends embracing on the back.',width:1800,height:1349}
    ]
  },
  {
    id: 'scrambled', title: 'Scrambled or Sunnyside Up?', credit: 'Sonya Cargill & Bryson Cargill · Illustrated by Cameron Leonst',
    width: 1262,height:1280,
    alt:'Bryson and a yellow school bus on the cover of Scrambled or Sunnyside Up? First Day of School.',
    detail:'Bryson wants to stay in bed on the first day of school. His words fill one square page, and the next gives the whole space to his sleepy expression.',
    picturePages: [
      {label:'Story',suffix:'-story',alt:'Rise and Shine, a short passage about waking up on the first day of school.'},
      {label:'Art',suffix:'-morning',alt:'Bryson rubs his eyes beneath a patchwork quilt as morning light comes through the window.'},
      {label:'Sunshine',suffix:'-sun',alt:'Sunnyside Up? in orange lettering above a yellow sun.'}
    ]
  }
]
