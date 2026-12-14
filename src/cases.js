// F2L drills use the front-right slot. Numbers follow our practice order,
// generated from R U* R' and F' U* F insertions, modulo upper-layer turns.
const pairs = [
  "R U R'",
  "F' U' F",
  "R U2 R'",
  "F' U F",
  "F' U F R U R'",
  "F' U2 F R U R'",
  "F' U' F R U R'",
  "F' U2 F R U2 R'",
  "R U2 R' F' U2 F",
  "R U R' F' U' F",
  "R U' R' F' U' F",
  "R U R' U R U R'",
  "F' U F U R U R'",
  "R U2 R' U R U R'",
  "R U' R' U R U R'",
  "F' U' F U R U R'",
  "R U R' F' U F R U R'",
  "F' U F U2 R U R'",
  "R U R' F' U2 F R U R'",
  "R U' R' F' U2 F R U R'",
  "R U2 R' U' R U R'",
  "F' U2 F U' R U R'",
  "R U R' F' U' F R U R'",
  "F' U2 F U2 F' U F",
  "F' U' F U2 F' U F",
  "R U R' U' F' U F",
  "R U' R' U' F' U F",
  "R U R' U' R U2 R'",
  "R U2 R' U' R U2 R'",
  "R U' R' U' R U2 R'",
  "F' U F U F' U' F",
  "R U2 R' U F' U' F",
  "F' U2 F U F' U' F",
  "R U' R' U2 F' U' F",
  "F' U F U' F' U' F",
  "R U R' U F' U F R U R'",
  "F' U F R U' R' U2 R U R'",
  "R U' R' U2 R U R' F' U' F",
  "R U2 R' U R U' R' U R U R'",
  "F' U2 F R U2 R' U F' U F R U R'",
  "R U2 R' F' U2 F U2 F' U F R U R'",
]

const orientations = [
  "R U2 R2 F R F' U2 R' F R F'",
  "F R U R' U' F' f R U R' U' f'",
  "f R U R' U' f' U' F R U R' U' F'",
  "f R U R' U' f' U F R U R' U' F'",
  "r' U2 R U R' U r",
  "r U2 R' U' R U' r'",
  "r U R' U R U2 r'",
  "r' U' R U' R' U2 r",
  "R U R' U' R' F R2 U R' U' F'",
  "R U R' U R' F R F' R U2 R'",
  "r U R' U R' F R F' R U2 r'",
  "M' R' U' R U' R' U2 R U' R r'",
  "F U R U' R2 F' R U R U' R'",
  "R' F R U R' F' R F U' F'",
  "r' U' r R' U' R U r' U r",
  "r U r' R U R' U' r U' r'",
  "R U R' U R' F R F' U2 R' F R F'",
  "r U R' U R U2 r2 U' R U' R' U2 r",
  "r' R U R U R' U' r R2 F R F'",
  "r U R' U' M2 U R U' R' U' M'",
  "R U2 R' U' R U R' U' R U' R'",
  "R U2 R2 U' R2 U' R2 U2 R",
  "R2 D R' U2 R D' R' U2 R'",
  "r U R' U' r' F R F'",
  "F' r U R' U' r' F R",
  "R U2 R' U' R U' R'",
  "R U R' U R U2 R'",
  "r U R' U' r' R U R U' R'",
  "R U R' U' R U' R' F' U' F R U R'",
  "F R' F R2 U' R' U' R U R' F2",
  "R' U' F U R U' R' F' R",
  "L U F' U' L' U L F L'",
  "R U R' U' R' F R F'",
  "R U R2 U' R' F R U R U' F'",
  "R U2 R2 F R F' R U2 R'",
  "L' U' L U' L' U L U L F' L' F",
  "F R' F' R U R U' R'",
  "R U R' U R U' R' U' R' F R F'",
  "L F' L' U' L U F U' L'",
  "R' F R U R' U' F' U R",
  "R U R' U R U2 R' F R U R' U' F'",
  "R' U' R U' R' U2 R F R U R' U' F'",
  "F' U' L' U L F",
  "F U R U' R' F'",
  "F R U R' U' F'",
  "R' U' R' F R F' U R",
  "F' L' U' L U L' U' L U F",
  "F R U R' U' R U R' U' F'",
  "r U' r2 U r2 U r2 U' r",
  "r' U r2 U' r2 U' r2 U r'",
  "f R U R' U' R U R' U' f'",
  "R U R' U R U' B U' B' R'",
  "r' U' R U' R' U R U' R' U2 r",
  "r U R' U R U' R' U R U2 r'",
  "R U2 R2 U' R U' R' U2 F R F'",
  "r U r' U R U' R' U R U' R' r U' r'",
  "R U R' U' M' U R U' r'",
]

const permutations = [
  ['Ua', "R U' R U R U R U' R' U' R2"],
  ['Ub', "R2 U R U R' U' R' U' R' U R'"],
  ['H', "M2 U M2 U2 M2 U M2"],
  ['Z', "M2 U M2 U M' U2 M2 U2 M' U2"],
  ['T', "R U R' U' R' F R2 U' R' U' R U R' F'"],
  ['Y', "F R U' R' U' R U R' F' R U R' U' R' F R F'"],
  ['Aa', "x R' U R' D2 R U' R' D2 R2 x'"],
  ['Ab', "x R2 D2 R U R' D2 R U' R x'"],
  ['E', "x' R U' R' D R U R' D' R U R' D R U' R' D' x"],
  ['Ja', "L' U' L F L' U' L U L F' L2 U L U"],
  ['Jb', "R U R' F' R U R' U' R' F R2 U' R' U'"],
  ['F', "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R"],
  ['Ra', "R U' R' U' R U R D R' U' R D' R' U2 R' U'"],
  ['Rb', "R' U2 R U2 R' F R U R' U' R' F' R2 U'"],
  ['V', "R' U R' U' R D' R' D R' U D' R2 U' R2 D R2"],
  ['Na', "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'"],
  ['Nb', "R' U R U' R' F' U' F R U R' F R' F' R U' R"],
  ['Ga', "R2 U R' U R' U' R U' R2 D U' R' U R D'"],
  ['Gb', "R' U' R U D' R2 U R' U R U' R U' R2 D"],
  ['Gc', "R2 U' R U' R U R' U R2 D' U R U' R' D"],
  ['Gd', "R U R' U' D R2 U' R U' R' U R' U R2 D'"],
]

const shapes = [
  'Dấu chấm', 'Dấu chấm', 'Dấu chấm', 'Dấu chấm', 'Hình vuông', 'Hình vuông',
  'Tia chớp nhỏ', 'Tia chớp nhỏ', 'Con cá', 'Con cá', 'Tia chớp nhỏ', 'Tia chớp nhỏ',
  'Chữ L nhỏ', 'Chữ L nhỏ', 'Chữ L nhỏ', 'Chữ L nhỏ',
  'Dấu chấm', 'Dấu chấm', 'Dấu chấm', 'Dấu chấm',
  'Dấu cộng', 'Dấu cộng', 'Dấu cộng', 'Dấu cộng', 'Dấu cộng', 'Con cá', 'Con cá',
  'Bốn góc vàng', 'Chữ L lớn', 'Chữ L lớn', 'Chữ P', 'Chữ P', 'Chữ T', 'Chữ C',
  'Con cá', 'Chữ W', 'Con cá', 'Chữ W', 'Tia chớp lớn', 'Tia chớp lớn',
  'Chữ L lớn', 'Chữ L lớn', 'Chữ P', 'Chữ P', 'Chữ T', 'Chữ C',
  'Chữ L', 'Chữ L', 'Chữ L', 'Chữ L', 'Đường thẳng', 'Đường thẳng',
  'Chữ L', 'Chữ L', 'Đường thẳng', 'Đường thẳng', 'Bốn góc vàng',
]

const pllTips = [
  'Giữ hàng đã đồng màu ở phía sau. Cạnh trước cần tới bên phải.',
  'Giữ hàng đã đồng màu ở phía sau. Cạnh trước cần tới bên trái.',
  'Đổi hai cặp cạnh đối diện. Tập riêng nhịp M2 bằng hai ngón.',
  'Đổi hai cặp cạnh kề nhau. Cạnh trước và cạnh phải đổi chỗ.',
  'Đổi hai góc bên phải và hai cạnh trái, phải. Nhìn cặp góc cùng màu ở bên trái.',
  'Hai góc chéo nhau đổi chỗ. Tìm hai cạnh cần đổi ở phía sau và bên trái.',
  'Giữ cạnh cố định. Ba góc đổi chỗ, góc trước trái đứng yên.',
  'Đảo chiều vòng ba góc của Aa. Quan sát góc trước trái làm mốc.',
  'Các cạnh đều đúng. Đổi hai cặp góc và nhớ trả lại góc nhìn sau x′.',
  'Giữ hàng đồng màu bên phải. Chú ý nhịp mở đầu bằng tay trái.',
  'Giữ hàng đồng màu bên trái. Tách bốn bước đầu để luyện riêng.',
  'Tìm hàng đồng màu bên trái và hai cạnh đối diện cần đổi.',
  'Tìm hai ô cùng màu phía trước bên trái, rồi theo dõi hai lần xoay đáy.',
  'Nhìn cặp ô cùng màu bên trái. Thực hiện hai lần U2 ở đoạn đầu.',
  'Hai góc chéo và hai cạnh kề đổi chỗ. Theo dõi cạnh phía sau và bên phải.',
  'Góc trước trái đổi với góc sau phải. Nhận diện hai dải màu đối diện.',
  'Góc trước phải đổi với góc sau trái. Giữ nguyên hướng cầm khi xoay F′.',
  'Nhìn cặp góc bên trái. Cạnh trước mang màu tâm phải.',
  'Nhìn cặp góc bên trái. Cạnh phải mang màu tâm trước.',
  'Nhìn cặp góc bên trái. Cạnh phải mang màu tâm trái và cạnh trước mang màu tâm sau.',
  'Nhìn cặp góc bên trái. Cạnh trước mang màu tâm trái.',
]

function entry(group, label, shape, alg, tip, basic) {
  return { id: group.toLowerCase() + '-' + String(label).toLowerCase(),
    name: group + ' ' + label, group, shape, alg, tip, basic }
}

export const cases = [
  ...pairs.map((alg, i) => {
    const n = i + 1
    const cornerIn = [5, 8, 9, 11, 16, 27, 37, 38, 39, 40, 41].includes(n)
    const edgeIn = [6, 13, 14, 26, 30, 36, 37, 38, 39, 40, 41].includes(n)
    const [shape, tip] = cornerIn && edgeIn
      ? ['Cả hai trong khe', 'Đưa cặp sai lên trên. So lại hướng ô trắng trước khi ghép và chèn lại.']
      : cornerIn ? ['Góc trong khe', 'Tìm cạnh có màu của hai tâm trước và phải ở tầng trên. Theo dõi góc trắng khi mở khe.']
      : edgeIn ? ['Cạnh trong khe', 'Quan sát hướng cạnh giữa hai tâm trước và phải khi đưa nó lên ghép với góc trắng.']
      : ['Cả hai ở trên', 'Tìm góc trắng và cạnh có hai màu trùng với tâm trước và tâm phải. Quan sát lúc hai viên đi cùng nhau.']
    return entry('F2L', n, shape, alg, tip, n <= 4)
  }),
  ...orientations.map((alg, i) => {
    const n = i + 1
    const tip = n === 2 ? 'Khi cả bốn cạnh chưa ngửa vàng, làm sáu bước đầu rồi chuyển sang xoay hai lớp trước với f.'
      : n === 45 ? 'Đặt hai cạnh vàng thành hàng ngang qua tâm. Giữ nguyên hướng khi mở mặt trước.'
      : n === 44 ? 'Đặt hai cạnh vàng ở phía sau và bên trái tâm. Xoay F trước khi dùng ngón trỏ đẩy U.'
      : n >= 21 && n <= 27 ? 'Dấu cộng đã có sẵn. So hướng các ô vàng ở bốn góc với mẫu trước khi xoay.'
      : 'Đối chiếu các ô vàng trên đỉnh và hàng trên cùng của bốn mặt bên. Xoay U cho đúng hướng mẫu.'
    return entry('OLL', n, shapes[i], alg, tip, [2, 44, 45].includes(n) || (n >= 21 && n <= 27))
  }),
  ...permutations.map(([label, alg], i) => {
    const shape = i < 4 ? 'Đổi cạnh' : ['Aa', 'Ab', 'E'].includes(label) ? 'Đổi góc'
      : ['Y', 'Na', 'Nb', 'V'].includes(label) ? 'Góc chéo' : 'Góc kề'
    return entry('PLL', label, shape, alg, pllTips[i], i < 6)
  }),
]
