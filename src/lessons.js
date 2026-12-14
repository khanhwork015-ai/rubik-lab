const cross = ['Dấu cộng trắng', 'Giữ tâm trắng ở đáy. Tìm cạnh có màu trắng, đưa nó lên trên rồi xoay U để màu bên trùng tâm. Xoay mặt đó 180° để đưa cạnh xuống đáy.', 'Kéo khối lên để kiểm tra cả bốn cạnh trắng và các tâm bên. Thử giải lại trong 8 bước.', 'F2 U R2', 'Cross']
const pair = ['Ghép cặp F2L', 'Tìm góc trắng và cạnh không có màu vàng cùng thuộc khe trước bên phải. Quan sát hai màu còn lại trên góc để chọn đúng cạnh.', 'Dừng ngay trước R′. Quan sát cặp đã ghép ở tầng trên rồi hạ cả hai vào khe cùng lúc.', "U R U' R'", 'F2L']
const fish = ['Định hướng góc vàng', 'Khi đã có dấu cộng vàng và chỉ một góc vàng ngửa lên, đưa góc ấy về phía trước bên trái. Đối chiếu màu vàng ở các mặt bên với mẫu.', 'Nếu chưa được mặt vàng, nhận diện lại thế mới trước khi lặp. U2 là nửa vòng.', "R U R' U R U2 R'", 'OLL']
const corner = ['Đổi chỗ hai góc', 'Tìm hai ô góc cùng màu trên một mặt bên ở hàng trên. Đặt cặp đó bên trái để đổi hai góc bên phải bằng công thức T.', 'Nếu không có cặp nào, làm một lần để tạo cặp rồi chỉnh hướng. Các cạnh trên có thể đổi chỗ.', "R U R' U' R' F R2 U' R' U' R U R' F'", 'PLL']
const edge = ['Hoán vị cạnh cuối', 'Xoay U để các góc khớp tâm. Giữ hàng đã đúng ở phía sau, so sánh ba cạnh còn lại với mẫu rồi xoay theo thứ tự.', 'Nếu ba cạnh phải đi theo chiều còn lại, thực hiện hai lần. Nếu chưa có hàng đúng, làm một lần rồi tìm lại hàng đúng.', "R U' R U R U R U' R' U' R2", 'PLL']
const yellow = ['Dấu cộng vàng', 'Nhìn từ trên xuống và chỉ xét bốn cạnh. Đặt vạch vàng nằm ngang. Với hình chữ L, đặt hai cạnh vàng ở phía sau và bên trái.', 'Nếu chỉ có chấm giữa, làm một lần rồi nhận diện lại. Lặp cho đến khi bốn cạnh đều ngửa vàng.', "F R U R' U' F'", 'OLL']
export const paths = [
  {name:'Nhập môn', goal:'1–3 phút', text:'Giải từng tầng từ con số 0', lessons:[
    cross,
    ['Góc trắng tầng một','Tìm góc trắng có hai màu bên trùng hai tâm trước và phải. Xoay U đưa góc đến ngay trên khe trước bên phải.','Lặp nhóm bốn bước cho đến khi góc đúng. Nếu góc kẹt dưới, đặt nó bên phải và làm một nhóm để đưa lên.',"R U R' U'"],
    ['Cạnh tầng hai','Chọn cạnh trên không có màu vàng. Chỉnh mặt trước của cạnh khớp tâm. Nếu màu còn lại khớp tâm phải, dùng chuỗi bên dưới.',"Nếu cần chèn trái, dùng U′ L′ U L U F U′ F′. Nếu cạnh sai bị kẹt, chèn một cạnh khác để đẩy nó lên.","U R U' R' U' F' U F"],
    yellow,fish,corner,edge]},
  {name:'Trung cấp',goal:'< 45 giây',text:'Ghép cặp và giải CFOP cơ bản',lessons:[['Lập kế hoạch Cross','Quan sát bốn cạnh trắng trước khi bắt đầu. Xác định cạnh đã khớp tâm và tính đường đi cho các cạnh còn lại.','Thử giải trong 8 bước, giữ trắng dưới đáy và chỉ nhìn khối trước khi bắt đầu.',"L2 U' B2 U2 R2",'Cross'],
    pair,
    ['2-Look OLL · Cạnh',yellow[1],'Nhận diện chấm, chữ L hoặc vạch ngang. Thế mẫu là vạch ngang. Mở bộ 10 thế để luyện thêm.',yellow[3],'OLL'],
    ['2-Look OLL · Góc',fish[1],'Sau khi có dấu cộng vàng, phân biệt 7 thế góc. Mẫu này là Sune. Theo dõi góc trước phải qua từng bước.',fish[3],'OLL'],
    ['2-Look PLL · Góc',corner[1],'Phân biệt đổi góc kề và đổi góc chéo. Giữ nguyên mặt vàng ở trên trong cả hai bước PLL.',corner[3],'PLL'],
    ['2-Look PLL · Cạnh',edge[1],'Một hàng đúng gợi ý Ua hoặc Ub. Nếu cả bốn cạnh sai, so sánh hai cạnh đối diện để phân biệt H và Z.',edge[3],'PLL']]},
  {name:'Nâng cao',goal:'< 15 giây',text:'Tối ưu F2L và học Full CFOP',lessons:[
    ['X-Cross','Lên kế hoạch cho cả dấu cộng và cặp đầu tiên. Trong mẫu, theo dõi cạnh trắng phía trước cùng góc trước phải.','Dừng sau F2 để tìm cặp trước phải. Thử nhắm mắt và thực hiện lại từ đầu.',"F2 U R U' R'",'XCross'],
    ['F2L ở khe sau','Tìm khe sau bên phải bằng cách đối chiếu hai tâm bên. Giữ nguyên hướng cầm để bạn tiếp tục tìm cặp kế tiếp.','Bắt đầu ở tốc độ 0,5×. Nhìn về phía trước trong lúc tay hoàn tất cặp phía sau.',"U' R' U R",'F2L'],
    ['Full OLL','Đếm các ô vàng ngửa lên, sau đó nhìn hai hàng bên để phân biệt các thế có cùng hình trên đỉnh.','Mẫu này có hai cặp góc đối diện. Luyện từng nhóm hình trong thư viện.',"R U R' U R U' R' U R U2 R'",'OLL'],
    ['Full PLL','So màu các góc với cạnh giữa. Khi góc đã đúng và các cạnh đối diện cần đổi theo cặp, đây là thế H.','M xoay lớp giữa theo chiều của L. Dùng ngón áp út đẩy hai lần cho M2.',"M2 U M2 U2 M2 U M2",'PLL']]}
]
export function hasCross(state){
  return [28,30,32,34].every(i=>state[i]==='D') && [16,25,43,52].every(i=>state[i]===state[i-3])
}
export function hasXCross(state){
  return hasCross(state) && [29,26,15,23,12].every(i=>state[i]===state[9*Math.floor(i/9)+4])
}
