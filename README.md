# Autumn English · Phiên bản 3

Ứng dụng luyện thi B1 bằng HTML, CSS và JavaScript thuần. Không cần biên dịch hay khóa API. Mã nguồn chính là các tệp chạy trên trình duyệt. Thư mục TADR trong gói này có thể dùng độc lập. Gói này bao gồm bản nén của toàn bộ thư mục data. Không phải tải thêm thư viện giao diện, phông chữ hoặc dữ liệu đề.

## Quyền truy cập ở phiên bản 3

- **Khách** vào Trang chủ → Xem đề gốc hoặc Tài liệu để mở và tải riêng 10 PDF, gồm cả ba phần nghe KET. Nút Tải file ZIP tải trọn bộ tài liệu. Khách có thể đổi giao diện. Trang không hiển thị, ghi hoặc đặt lại tiến độ khi chưa đăng nhập.
- **Học viên** đăng nhập hoặc đăng ký bằng họ tên và lớp để làm bài, nghe, chấm điểm, xem giải thích, ôn thẻ nhớ, mở bảng đáp án, luyện nói, viết và lưu tiến độ. Nếu mở thẳng một bài, hãy đăng nhập qua hộp thoại hiện ra để vào đúng bài đó.
- **Đăng xuất** bằng cách nhấn tên học viên ở đầu trang rồi chọn Đăng xuất. Các tab cùng địa chỉ sẽ tải lại khi đổi hồ sơ. Nút Quay lại cũng kiểm tra phiên hiện tại.
- **Thanh đầu trang** luôn hiện khi cuộn. Chọn logo Autumn English để về trang chủ, kể cả khi màn hình nhỏ. Chiều cao thanh được đo lại khi đổi kích thước để không che câu hỏi.

Đăng nhập bằng tên và lớp được kiểm tra trong trình duyệt. Người biết tên và lớp có thể dùng hồ sơ đó trên cùng trình duyệt. Trang web tĩnh phù hợp với tự học. Nếu cần bảo mật nội dung đề hoặc tổ chức thi có giám sát, cần kiểm tra quyền trên máy chủ và lưu đáp án ở đó.

## Chạy trên máy cá nhân

1. Giải nén toàn bộ gói. Đừng mở trực tiếp tệp HTML bên trong cửa sổ ZIP.
2. Giữ nguyên toàn bộ thư mục TADR. Chạy qua HTTP để đăng nhập một lần và dùng chung hồ sơ trên cả trang chính lẫn phần nghe.
3. Để xem nhanh tài liệu, có thể mở `index.html` trực tiếp. Nếu mở từng tệp HTML và bị yêu cầu đăng nhập lại khi vào Nghe, hãy dùng cách dưới đây. Một số trình duyệt tách bộ nhớ của từng tệp cục bộ.
4. Nếu dùng Windows và đã có Node.js 18 trở lên, nhấp đúp `Mo-Autumn-English.cmd`. Trình duyệt sẽ mở trang học tại http://127.0.0.1:8080. Giữ cửa sổ lệnh trong khi học. Dừng bằng Ctrl+C.
5. Trên macOS hoặc Linux, vào thư mục TADR, chạy `node start.mjs` rồi truy cập địa chỉ trên. Nếu cổng bận, dùng `node start.mjs 8090` và mở http://127.0.0.1:8090.

Trình phục vụ đi kèm chỉ lắng nghe trên máy cá nhân. Nếu máy không có Node.js, bạn vẫn có thể dùng bản HTML trực tiếp hoặc đưa lên máy chủ tĩnh. Mở cùng một địa chỉ, cổng và trình duyệt để tiếp tục bài đã lưu.

## Đưa lên mạng cho nhiều người

Tải lên `index.html`, toàn bộ tệp `.css` và `.js` ngay cạnh index.html cùng năm thư mục `assets/`, `content/`, `listen/`, `originals/` và `downloads/`. Tải cả cấu trúc này vào cùng một thư mục phục vụ web rồi mở đường dẫn tới thư mục đó. Có thể dùng thư mục con của tên miền. Không cần cấu hình chuyển hướng vì trang dùng liên kết bắt đầu bằng dấu #. Giữ phân biệt chữ hoa và chữ thường.

**Cách dùng Docker** — Từ thư mục chứa Dockerfile, chạy hai lệnh sau trên máy có Docker.

```sh
docker build -t autumn-english .
docker run --rm -p 127.0.0.1:8080:80 autumn-english
```

Máy chủ Nginx trong container phục vụ nội dung tĩnh và hỗ trợ tua MP3. Để dùng trên Internet, đặt dịch vụ trên máy chủ của bạn sau tên miền HTTPS thông qua reverse proxy vào cổng 8080 hoặc dùng dịch vụ lưu trữ web tĩnh. Chỉ chia sẻ tài liệu và âm thanh trong phạm vi bạn được phép phân phối. Kiểm tra giới hạn dung lượng của máy chủ. Gói `downloads/Autumn-English-data.zip` có dung lượng 168.995.393 byte. Bất kỳ ai truy cập được trang cũng có thể tải tệp này. Nếu cần giữ tài liệu trong lớp, hãy giới hạn người truy cập trên máy chủ.

Sau khi đưa lên mạng, thử mở trang trong cửa sổ riêng tư, xem thử một PDF, đăng ký hồ sơ thử, làm một câu, phát và tua một file nghe, mở PDF rồi tải lại. URL của bản xem riêng trong ChatGPT và website do bạn tự triển khai là hai địa chỉ độc lập.

## Cách học

- **Nghe** mở giao diện KET 5–7. Mỗi đề gồm chọn hình, ghép A–H và chọn đáp án. Chấm 5 câu, làm lại Part, đặt lại từng đề hoặc cả 180 câu. Trong mục thẻ nhớ, chọn tất cả hoặc Part 1–3, trộn câu, trả lời rồi mới lật. Có danh sách câu sai và bảng đáp án để in.
- **Đọc** có 110 câu ngữ pháp và từ vựng, 50 thông báo và 30 câu của đề đọc mẫu. Chấm theo nhóm để xem giải thích ngay dưới từng câu. Với bài đọc dài, dùng “Đọc lại đoạn văn” ngay ở câu đang làm.
- **Viết** gồm 85 câu luyện và 5 câu mẫu. Nhập cả câu hoặc phần sau gợi ý. Trình chấm bỏ qua chữ hoa, một số dấu câu, chấp nhận một số dạng viết tắt và phương án tương đương. “Chưa khớp mẫu” là lời mời đối chiếu. Một cách viết đúng khác vẫn có thể chưa nằm trong ngân hàng. Các câu được chấm riêng hoặc theo bài.
- **Viết thư** gồm đề ăn uống từ PDF và 6 đề tự luyện bổ sung. Mỗi đề có một khung điền và một thư mẫu. Tổng số từ gồm cả lời chào, chữ ký. Sáu tiêu chí tự động chỉ kiểm tra hình thức, không cho điểm nội dung hay chứng nhận trình độ. Người học tự tích các ý đã trả lời và so sánh bài mẫu. Tải bản viết thành TXT trước khi xóa dữ liệu.
- **Nói** có khung tự giới thiệu 14 ô, 10 chủ đề, 20 đoạn mẫu, 48 câu trao đổi và gợi ý trả lời. Với mỗi chủ đề, có 30 giây chuẩn bị và bộ đếm 3 hoặc 4 phút. Đoạn mẫu là điểm khởi đầu để người học bổ sung trải nghiệm cá nhân. Nút “Nghe mẫu” dùng giọng đọc tiếng Anh sẵn có trong trình duyệt, có thể cần mạng tùy máy. Trang không thu âm hay chấm phát âm. Đánh dấu chủ đề đã luyện để ghi tiến độ.
- **Đề mẫu** tập hợp 15 câu nghe B1 từ 3 MP3, 30 câu đọc, 5 câu viết lại và thư về nơi ăn yêu thích. Phần đọc và viết dùng chung tiến độ với các mục tương ứng. Nghe mẫu tính riêng với 180 câu KET.
- **Tài liệu** mở từng PDF hoặc tải toàn bộ thư mục `data/` trong `Autumn-English-data.zip`. Bản nén giữ nguyên cấu trúc và tên của 11 tệp gốc gồm 8 ZIP, 3 PDF. Một số bộ bài cần giải nén thêm một lần. Bản mã nguồn dùng một đường dẫn trực tiếp để trình duyệt tải tệp. Bản xem trực tuyến dùng 9 phần dữ liệu và kiểm tra từng phần trước khi ghép thành cùng một ZIP.
- **Giao diện** có nút tròn cạnh tên học viên. Chọn Biển + Thu, Biển về đêm hoặc Thu buổi sáng. Tùy chọn chung của trình duyệt lưu trong `ae1:theme`. Thiết lập giảm chuyển động trên máy sẽ tắt hiệu ứng thuyền buồm.
- **Tác giả** hiện ở góc trên và chân trang, cả trong phần nghe KET và bảng đáp án. Đổi địa chỉ Facebook ở biến `author` trong `theme.js`.

## Hồ sơ và tiến độ

1. Chọn Đăng ký ở đầu trang. Trên điện thoại nhỏ, mở Đăng nhập rồi chuyển sang Đăng ký. Nhập họ tên và lớp. Hai người trùng tên có thể dùng lớp khác nhau. Nếu trùng cả hai, hãy thêm biệt danh. Web giữ dấu tiếng Việt và bỏ qua khác biệt hoa thường cùng khoảng trắng thừa.
2. Trong Hồ sơ học viên, chọn Chỉnh sửa hồ sơ để thêm trường, ngành, năm học và mục tiêu. Nếu muốn dùng nút Điền từ hồ sơ ở phần Giới thiệu bản thân, hãy điền trường, ngành và thứ tự năm học bằng tiếng Anh, chẳng hạn `fourth`. Nút này chỉ điền vào các ô đang trống.
3. Đăng xuất đưa bạn về trang chủ dành cho khách. Bản V3 không đọc hoặc ghi tiến độ khách của V2 và không tự chuyển bài làm cũ của khách sang học viên mới. Khi thấy một hồ sơ cũ chưa có lớp, hãy chỉnh sửa và thêm lớp hoặc vào Đăng nhập → Bổ sung lớp cho hồ sơ cũ. Thay đổi tên và lớp không làm mất bài đã làm.
4. Tiến độ tổng gồm 180 câu KET, 15 câu nghe mẫu B1, 190 câu đọc, 90 câu viết lại, 7 lá thư, 10 chủ đề nói và 1 bài tự giới thiệu. Tổng cộng 493 mục. Thanh tiến độ tính số câu đúng hoặc khớp mẫu và các bài tự luyện đã hoàn thành. Không cộng lặp đề mẫu hay lượt lật thẻ.
5. Với thư, chọn Kiểm tra thư, tự đối chiếu từng ý rồi nhấn Đánh dấu đã luyện. Khi bạn sửa nháp, đánh dấu sẽ bị bỏ để bạn kiểm tra lại. Với nói, đánh dấu từng chủ đề, và điền đủ 14 ô để hoàn thành bài giới thiệu.
6. Xóa tiến độ trong hồ sơ sẽ đặt lại bốn kỹ năng của học viên đó sau khi xác nhận. Đặt lại toàn bộ ở mục Nghe KET chỉ xóa 180 câu cùng thẻ nhớ KET của học viên đang chọn. Các hồ sơ khác được giữ nguyên.

## Dữ liệu người học

Trang dùng localStorage với tiền tố ae1. Người học truy cập đồng thời trên các trình duyệt khác nhau không ghi đè bài của nhau. Hồ sơ trên cùng trình duyệt là cách phân nhóm bài làm, không có mật khẩu. Chuyển hồ sơ cũng đổi hồ sơ ở các tab đang mở của cùng trang. Không nhập thông tin nhạy cảm trên máy dùng chung. Người khác có thể chuyển hồ sơ và xem bài. Dữ liệu không đồng bộ giữa nhiều máy và có thể mất nếu xóa dữ liệu web. Bản tĩnh không có cơ sở dữ liệu, tài khoản mạng hoặc bảng điểm giáo viên. Đáp án có trong mã phía trình duyệt, phù hợp tự luyện.

## Chỉnh sửa mã nguồn

| Tệp | Vai trò |
| --- | --- |
| index.html và style.css | Khung trang, màu, kiểu chữ và bố cục điện thoại |
| access.js | Xác nhận hồ sơ trên trình duyệt, theo dõi đổi phiên và kiểm tra quyền ghi tiến độ |
| app.js | Điều hướng và tải dữ liệu luyện tập sau khi đăng nhập |
| ui.js | Trang chủ, menu, danh sách bài, tài liệu và tiến độ |
| state.js | Đọc ghi LocalStorage và tính điểm từng nhóm |
| profile.js | Đăng nhập cục bộ, đăng ký, chỉnh sửa, đặt lại và nhận diện hồ sơ cũ |
| progress.js | Công thức 493 mục và thanh tiến độ |
| theme.js và themes.css | Ba giao diện, chữ ký, chân trang, bố cục hồ sơ và chuyển động |
| downloads.js | Thẻ tải ZIP cùng cấu hình đường dẫn, hỗ trợ ghép phần khi triển khai trên host giới hạn kích thước |
| downloads/Autumn-English-data.zip | Bản nén nguyên thư mục data dùng cho nút tải |
| practice.js | Chấm trắc nghiệm và đối chiếu câu viết với mẫu gần nhất |
| workshop.js | Thư, giới thiệu, luyện nói và đồng hồ |
| content/quizzes.js | Đề đọc, bài ngữ pháp và nghe mẫu |
| content/writing.js | Câu gốc, gợi ý, phương án chấp nhận và lời giải |
| content/letters.js | Chủ đề, ý cần trả lời, khung thư, thư mẫu, nhận xét |
| content/intro.js và content/speaking.js | Ô tự giới thiệu, 10 chủ đề và các câu thảo luận |
| listen/index.html và listen/app.js | Giao diện và chức năng nghe kế thừa V4 |
| listen/data.js | Câu hỏi, đáp án, lời giải và thời điểm nghe từng đoạn |
| listen/start.js | Kiểm tra phiên trước khi mở bài nghe, thẻ nhớ hoặc bảng đáp án |
| listen/dap-an.html và listen/answers.js | Trang in và nội dung bảng KET. Cần cập nhật khi đổi đáp án |
| listen/audio và listen/img | 36 MP3, 180 lựa chọn hình, 48 trang đề KET |
| assets và originals | Minh họa, logo, ảnh và MP3 nghe mẫu, 10 PDF đối chiếu |

Mỗi bài có id cố định. Một câu trắc nghiệm có các trường n, q, options, a, why. Chữ cái đầu ứng với phương án đầu tiên. Ví dụ a bằng BC khi chấp nhận cả B và C. Trường text chứa thông báo riêng, passage chứa bài đọc chung. Câu viết dùng prefix cho gợi ý và answers cho các câu mẫu đầy đủ. Muốn thêm cách diễn đạt, chỉ cần thêm một chuỗi vào mảng answers và giữ nguyên các cách cũ. Lưu mã UTF-8.

Nếu đổi số câu, cập nhật số liệu trong state.js, ui.js và tests/check.cjs. Nếu thay vị trí hoặc ý nghĩa của câu đã có, hãy đổi id của bài để tránh gán nhầm đáp án cũ. Khi thay cấu trúc KET, kiểm tra cả số 180, số đề và cấu trúc 3 Part trong listen/app.js.

## Đối chiếu với tài liệu

PDF ngữ pháp đánh số 1–100 rồi 111–120. Bản web giữ số gốc và 110 câu thực tế. Một số lỗi in đã được chuẩn hóa, chẳng hạn nhãn đáp án lặp, “harbour”, số ít của “a traffic jam”, từ lặp ở câu 13 và 32. Câu 112 chấp nhận cả “organization” và “organizing”. Phần viết dùng gợi ý đúng chủ ngữ ở các câu bị lệch. Ở đề viết mẫu câu 3, bản in “don’t look like” thiếu bổ ngữ được hiểu theo ngữ cảnh là “don’t look nice”. Các mục cuối phần đề cương liệt kê thêm dạng ngữ pháp nhưng không có câu luyện riêng trong PDF. Mọi câu thực tế đều có trong web.

Đáp án và lời giải là tài liệu tự học do người biên soạn đề xuất. PDF gốc dùng để tra cứu. Thư mục tài liệu ban đầu có nhiều tệp nén trùng nhau. Gói mã nguồn chỉ giữ một bản tài nguyên cần dùng cho mỗi bài. Không cần chép thêm ZIP gốc để chạy.

## Kiểm tra

Chạy `node tests/check.cjs` từ thư mục TADR với Node.js 18+. Lệnh kiểm số câu, mã bài, đường dẫn media, sự có mặt của lời giải, đáp án và biến thể câu viết, độ dài thư mẫu và số chủ đề. Không cần cài gói npm. Đây là kiểm tra tính nhất quán dữ liệu. Khi sửa đáp án, vẫn nên đối chiếu nội dung với đề và âm thanh.

### Kiểm tra phần nâng cấp

Chạy `node tests/profiles.cjs` và `node tests/access.cjs` trong thư mục TADR với Node.js 18 trở lên. Bài thử dùng bộ nhớ mô phỏng để kiểm tra việc tách học viên, hồ sơ cũ, các mốc 0 và 493, tính độc lập khi đặt lại và các tệp đi kèm. Nếu bạn đổi dung lượng tài liệu, hãy cập nhật `downloads.js` và bài thử tương ứng.

Bài thử quyền truy cập kiểm tra trường hợp khách mở thẳng đường dẫn, trình duyệt chặn lưu trữ, hồ sơ không có lớp, đăng xuất và quyền ghi dữ liệu. Các bài kiểm tra chỉ dùng dữ liệu giả lập.
