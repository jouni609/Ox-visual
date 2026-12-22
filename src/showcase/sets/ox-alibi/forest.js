import { smooth, mirror } from './smooth.js'

const half = [
  [432, 222], [386, 250], [360, 308], [356, 378], [374, 446], [398, 512], [404, 566], [380, 612], [366, 660], [386, 708], [436, 738],
]

export const HEAD = smooth([[500, 212], ...half, [500, 748], ...mirror(half, 500).reverse()])

const horn = [
  [420, 240], [356, 236], [274, 222], [188, 190], [134, 134], [116, 56, 1], [170, 122], [232, 160], [318, 176], [396, 188], [452, 224],
]

export const HORNS = [smooth(horn), smooth(mirror(horn, 500))]

const ear = [[376, 290], [320, 286], [256, 298], [200, 342, 1], [252, 376], [320, 374], [374, 346]]
const inner = [[352, 310], [308, 308], [262, 318], [230, 340, 1], [268, 356], [318, 354], [354, 336]]

export const EARS = [smooth(ear), smooth(mirror(ear, 500))]
export const EAR_INNERS = [smooth(inner), smooth(mirror(inner, 500))]

const patch = [
  [462, 226], [392, 252], [362, 310], [358, 380], [378, 440], [404, 468], [436, 452], [466, 404], [470, 344], [478, 290],
]

export const PATCHES = [smooth(patch), smooth(mirror(patch, 500))]

export const MUZZLE = smooth([
  [500, 586], [558, 590], [608, 610], [634, 660], [614, 710], [564, 738], [500, 748], [436, 738], [386, 710], [366, 660], [392, 610], [442, 590],
])

const nostril = [[428, 640], [456, 636], [466, 662], [454, 690], [430, 692], [418, 668], [438, 668], [444, 656]]
export const NOSTRILS = [smooth(nostril), smooth(mirror(nostril, 500))]

export const FORELOCK = smooth([
  [418, 226], [446, 204], [458, 180, 1], [478, 206], [500, 168, 1], [520, 206], [546, 182, 1], [556, 210], [586, 228], [552, 236], [540, 272, 1], [520, 242], [504, 284, 1], [486, 244], [462, 270, 1], [450, 236],
])

export const EYES = [[414, 388], [586, 388]]

export const NECK = smooth([[372, 420], [300, 520], [262, 660], [258, 800, 1], [742, 800, 1], [738, 660], [700, 520], [628, 420]])

export const PARTS = [NECK, ...EARS, HEAD, ...HORNS, FORELOCK]
