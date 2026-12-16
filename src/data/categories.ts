/* ------------------------------------------------------------------ */
/*  Product categories — Jonathan's final list (23 Nov 2026).           */
/*  Single source of truth for the nav, mega menu, homepage list,       */
/*  /solutions index and each /solutions/:slug page.                    */
/*                                                                      */
/*  Copy is Jonathan's, verbatim from his MarkUp review (13 Dec 2026).  */
/*  Don't edit the wording here without checking with him. Images are   */
/*  the ones he attached in MarkUp, in public/images/solutions/<slug>/. */
/* ------------------------------------------------------------------ */

export type CategoryImage = {
  src: string
  alt: string
  /**
   * Focal point: the CSS object-position used wherever this image is cropped
   * (hero, gallery and solution cards). Defaults to the centre, '50% 50%'.
   * Raise the second value to show more of the bottom, lower it for the top.
   */
  position: string
}

export type Category = {
  slug: string
  title: string
  /** Hero standfirst — also the card description on the homepage and in "More solutions". */
  summary: string
  hero: CategoryImage
  heading: string
  paragraphs: string[]
  features: { title: string; body: string }[]
  /** Large left image first, then the right-hand column (top, bottom). */
  gallery: CategoryImage[]
}

const img = (slug: string, name: string, alt: string, position = '50% 50%'): CategoryImage => ({
  src: `/images/solutions/${slug}/${slug}-${name}.webp`,
  alt,
  position,
})

export const CATEGORIES: Category[] = [
  {
    slug: 'environmental-graphics',
    title: 'Environmental Graphics',
    summary:
      'Bespoke graphics that bring the identity, culture and personality of your organisation into the workplace.',
    hero: img(
      'environmental-graphics',
      'hero',
      'Large black and white illustrated wall mural and oversized numerals in a gallery space, seen from a mezzanine',
    ),
    heading: 'Give your brand a physical presence',
    paragraphs: [
      'A brand is more than a logo on a wall. It has a voice, a personality and a story to tell. We translate these into graphics that work with the architecture, from subtle details to immersive feature walls.',
      'We look beyond the obvious surfaces, exploring how graphics can connect spaces, reveal local stories and create moments of discovery throughout the workplace.',
    ],
    features: [
      {
        title: 'Brand in three dimensions',
        body: 'Translate your visual identity into a language that belongs in the built environment.',
      },
      {
        title: 'Beyond the wall',
        body: 'Use doors, glazing and circulation spaces as opportunities for expression.',
      },
      {
        title: 'Made for your space',
        body: 'Bespoke design, production and installation, shaped around the brief and the building',
      },
    ],
    // Jonathan supplied two gallery images for this page (no bottom-right image).
    gallery: [
      img(
        'environmental-graphics',
        'gallery-large',
        'Feature wall of nine colourful printed graphic panels beside timber lockers in an office',
      ),
      img(
        'environmental-graphics',
        'gallery-top-right',
        'Bold red concentric line graphics applied to glass partitions in a lounge area',
      ),
    ],
  },
  {
    slug: 'signage',
    title: 'Signage',
    summary:
      'Distinctive signage and intuitive wayfinding that help people recognise, navigate and experience your workplace.',
    hero: img(
      'signage',
      'hero',
      'Brushed metal logo sign with green halo lighting mounted on a walnut slatted wall',
      '50% 30%',
    ),
    heading: 'Make your presence known.',
    paragraphs: [
      'Signage is both a practical necessity and an expression of identity. From reception logos and illuminated signs to meeting room identification and directional systems, we create signage that feels at home in its surroundings.',
      'We balance clarity, scale, materials and placement so that people can find their way naturally, without introducing unnecessary visual noise.',
    ],
    features: [
      {
        title: 'Identity and impact',
        body: 'Make the right first impression with signage that reflects your brand.',
      },
      {
        title: 'Intuitive navigation',
        body: 'Help people understand where they are and where they need to go.',
      },
      {
        title: 'Detail matters',
        body: 'Select materials, finishes and fixing methods to suit the architecture and application.',
      },
    ],
    gallery: [
      img(
        'signage',
        'gallery-large',
        'Illuminated logo sign on a reception wall above a pink sofa and green armchairs',
      ),
      img(
        'signage',
        'gallery-top-right',
        'Wayfinding sign wrapped around a column, pointing to the stairs beside an escalator',
      ),
      img(
        'signage',
        'gallery-bottom-right',
        'Hand holding a white three-dimensional sign letter in an open-plan office',
      ),
    ],
  },
  {
    slug: 'glazing-films',
    title: 'Glazing Films',
    summary:
      'Decorative and privacy films that transform glass into a useful, expressive part of the workplace',
    hero: img(
      'glazing-films',
      'hero',
      'Glass-walled meeting room with a graduated dot privacy film and the word Meeting in script lettering',
    ),
    heading: 'Make more of your glass.',
    paragraphs: [
      'Glazing can define a space without closing it off. Films offer opportunities to introduce privacy, pattern, colour and brand identity while retaining the visual connection between adjoining areas',
      'From understated frosted manifestations to bespoke printed designs and decorative finishes, we select treatments that respond to the function of each space and the character of the interior',
    ],
    features: [
      {
        title: 'Privacy with purpose',
        body: 'Balance discretion and openness in meeting rooms and shared spaces.',
      },
      {
        title: 'A canvas for identity',
        body: 'Use glazed partitions for graphics and visual cues, including manifestation where required.',
      },
      {
        title: 'Integrated detailing',
        body: 'Coordinate film design and placement with the glazing system and wider interior',
      },
    ],
    gallery: [
      img(
        'glazing-films',
        'gallery-large',
        'Boardroom with a band of dark textured film across its glass partitions',
      ),
      img(
        'glazing-films',
        'gallery-top-right',
        'Film being applied to a glass panel by hand with a spray bottle',
      ),
      img(
        'glazing-films',
        'gallery-bottom-right',
        'Frosted glass film with a branch pattern, a chair visible behind the glass',
        '50% 70%',
      ),
    ],
  },
  {
    slug: 'natural-cork',
    title: 'Natural Cork',
    summary: 'Natural cork surfaces that bring warmth and tactile depth to workplace interiors.',
    hero: img(
      'natural-cork',
      'hero',
      'Dark cork wall panel with a flowing wave pattern in an office breakout area with planting and a high table',
    ),
    heading: 'Nature, with depth and texture.',
    paragraphs: [
      'Cork brings a tactile quality to interiors that conventional flat finishes rarely achieve. Its natural variation, warm tones and sculptural forms make it particularly effective as a feature surface.',
      'We treat cork as a design material in its own right. Subtle textures or sculptural compositions can complement the surrounding architecture in very different ways.',
    ],
    features: [
      {
        title: 'Natural character',
        body: 'Celebrate the variation and tactile appeal of cork',
      },
      {
        title: 'Sculptural possibilities',
        body: 'Create rhythm and shadow through dimensional surfaces',
      },
      {
        title: 'Material harmony',
        body: 'Pair cork with timber, glass, metal and other interior finishes.',
      },
    ],
    gallery: [
      img(
        'natural-cork',
        'gallery-large',
        'Sculpted cork feature wall with a rippled pattern above green banquette seating in a restaurant',
        '50% 40%',
      ),
      img(
        'natural-cork',
        'gallery-top-right',
        'Close-up of a textured cork wall, warmly lit above upholstered seating',
      ),
      img(
        'natural-cork',
        'gallery-bottom-right',
        'Entrance corridor lined with sculpted cork walls either side of security turnstiles',
      ),
    ],
  },
  {
    slug: 'natural-moss',
    title: 'Natural Moss',
    summary:
      'Preserved moss installations that bring natural colour and soft texture into the workplace',
    hero: img(
      'natural-moss',
      'hero',
      'Long framed panel of bright green preserved moss on a blue meeting room wall',
    ),
    heading: 'Bring the outdoors in',
    paragraphs: [
      'Preserved moss offers a distinctive way to introduce natural greenery into interior spaces. Its soft textures and rich variation create a visual contrast to the harder materials commonly found in contemporary offices.',
      'We design moss installations to suit the scale and palette of the interior, whether a small framed piece or an expansive feature wall.',
    ],
    features: [
      {
        title: 'Natural texture',
        body: 'Soften the visual effect of harder architectural materials.',
      },
      {
        title: 'No routine watering',
        body: 'Preserved moss does not require the watering associated with living plants.',
      },
      {
        title: 'Bespoke compositions',
        body: 'Create feature walls, framed installations and integrated branded elements.',
      },
    ],
    gallery: [
      img(
        'natural-moss',
        'gallery-large',
        'Preserved moss and bark feature wall above banquette seating in a dining room',
      ),
      img(
        'natural-moss',
        'gallery-top-right',
        'Dark green moss wall with white lettering and a frame, behind a grey sofa',
      ),
      img(
        'natural-moss',
        'gallery-bottom-right',
        'Framed moss panel in flowing bands of light and dark green in an office corridor',
      ),
    ],
  },
  {
    slug: 'textured-design-panels',
    title: 'Textured Design Panels',
    summary:
      'Dimensional wall panels that give architectural interiors depth through pattern and relief.',
    hero: img(
      'textured-design-panels',
      'hero',
      'Oval textured wall panels in copper and plum tones set into a wall, with planting below',
    ),
    heading: 'Give flat surfaces a new dimension',
    paragraphs: [
      'Texture changes how we experience a wall. Relief, pattern and the movement of light across a surface can turn an otherwise ordinary elevation into a defining architectural feature',
      'We develop panel compositions around the scale of the space, using subtle relief or more dramatic forms to suit the design intent.',
    ],
    features: [
      {
        title: 'Depth and shadow',
        body: 'Use relief and lighting to create surfaces that change with perspective',
      },
      {
        title: 'Pattern and rhythm',
        body: 'Build visual interest through repeated forms or varied compositions.',
      },
      {
        title: 'Architectural integration',
        body: 'Coordinate panel layout, edges and transitions with the surrounding finishes',
      },
    ],
    gallery: [
      img(
        'textured-design-panels',
        'gallery-large',
        'Close-up of relief wall panels with an organic web pattern meeting at a corner',
      ),
      img(
        'textured-design-panels',
        'gallery-top-right',
        'Reception desk clad in a textured metallic panel, with gold discs on the wall behind',
        '50% 65%',
      ),
      img(
        'textured-design-panels',
        'gallery-bottom-right',
        'Backlit round textured panels on a metallic-effect wall above green planting',
      ),
    ],
  },
  {
    slug: 'architectural-greenery',
    title: 'Architectural Greenery',
    summary:
      'Replica planting and green wall systems designed to bring the look of nature into workplace architecture',
    hero: img(
      'architectural-greenery',
      'hero',
      'Dense replica green wall in the foreground of a dining space with pink chairs and botanical artwork',
    ),
    heading: 'Make greenery part of the architecture.',
    paragraphs: [
      'Greenery can soften the geometry of a workplace, define a destination or enliven a transitional space. We approach it as an architectural element rather than an afterthought.',
      'We use replica planting systems to design for vertical surfaces and integrated features where the appearance of greenery supports the wider interior scheme.',
    ],
    features: [
      {
        title: 'A connection to nature',
        body: 'Bring natural forms and visual variety into the built environment',
      },
      {
        title: 'Flexible applications',
        body: 'Use replica greenery on feature walls, partitions and integrated architectural elements',
      },
      {
        title: 'Designed into the space',
        body: 'Select the greenery system to suit the location, appearance and upkeep requirements',
      },
    ],
    gallery: [
      img(
        'architectural-greenery',
        'gallery-large',
        'Green wall with an integrated sign behind a timber-fronted reception desk',
      ),
      img(
        'architectural-greenery',
        'gallery-top-right',
        'Office lounge with replica greenery across the wall and ceiling above blue sofas',
      ),
      img(
        'architectural-greenery',
        'gallery-bottom-right',
        'Three panels of replica planting on a timber-lined stairwell wall, seen from above',
      ),
    ],
  },
  {
    slug: 'industrial-finishes',
    title: 'Industrial Finishes',
    summary:
      'Decorative architectural surface finishes, including films with concrete and metallic effects',
    hero: img(
      'industrial-finishes',
      'hero',
      'Angular feature wall in a rust-toned metallic finish in a lounge with dark sofas and pendant lights',
      '50% 31%',
    ),
    heading: 'Raw character. Refined application',
    paragraphs: [
      'Industrial materials bring a distinctive visual language to contemporary interiors. Concrete effects, metallic tones and weathered textures can create contrast, emphasise architectural features or establish a more understated backdrop.',
      'We select decorative surface solutions, including architectural films, to achieve the desired material effect. The choice depends on the existing substrate and the practical requirements of the project.',
    ],
    features: [
      {
        title: 'Material expression',
        body: 'Select from concrete effects, metallic tones and other industrial-inspired finishes',
      },
      {
        title: 'Transform existing surfaces',
        body: 'Assess suitable finishes for walls, joinery and other interior elements.',
      },
      {
        title: 'Balance and contrast',
        body: 'Pair industrial textures with softer materials and warmer finishes.',
      },
    ],
    gallery: [
      img(
        'industrial-finishes',
        'gallery-large',
        'Concrete-effect wall panels beside a staircase with a steel handrail',
      ),
      img(
        'industrial-finishes',
        'gallery-top-right',
        'Roll of architectural film in a rust-toned metallic finish',
      ),
      img(
        'industrial-finishes',
        'gallery-bottom-right',
        'Fan of surface finish samples in concrete, grey and rust effects',
      ),
    ],
  },
  {
    slug: 'wooden-wall-panels',
    title: 'Wooden Wall Panels',
    summary:
      'Wooden wall panels that bring the warmth of grain and the depth of dimensional surfaces to workplace interiors.',
    hero: img(
      'wooden-wall-panels',
      'hero',
      'Bar fronted with carved chevron-pattern timber panels, with black stools and pendant lights',
      '50% 15%',
    ),
    heading: 'The enduring appeal of wood',
    paragraphs: [
      'Wood can transform the atmosphere of an interior through its warmth and grain. Panel arrangements add structure and rhythm to a wall.',
      'From sculptural timber features to quieter, linear compositions, we select wall finishes that complement the architecture and establish the right visual balance for the space.',
    ],
    features: [
      {
        title: 'Natural warmth',
        body: 'Bring the visual warmth and variation of wood into the interior.',
      },
      {
        title: 'Pattern and depth',
        body: 'Use linear, geometric or three-dimensional panel arrangements.',
      },
      {
        title: 'Material continuity',
        body: 'Coordinate timber tones and details with joinery and surrounding finishes.',
      },
    ],
    gallery: [
      img(
        'wooden-wall-panels',
        'gallery-large',
        'Café counter clad in vertical timber strips, with menu screens above',
      ),
      img(
        'wooden-wall-panels',
        'gallery-top-right',
        'Three-dimensional geometric timber panels on a column in a dimly lit lounge',
      ),
      img(
        'wooden-wall-panels',
        'gallery-bottom-right',
        'Wall of small faceted timber tiles around built-in shelving in a sitting area',
      ),
    ],
  },
]

/** Smaller copy of the hero image for cards (960px wide). */
export const cardImg = (c: Category) => c.hero.src.replace(/\.webp$/, '-960.webp')

export const categoryHref = (slug: string) => `/solutions/${slug}`

export const findCategory = (slug: string | undefined) =>
  CATEGORIES.find((c) => c.slug === slug)
