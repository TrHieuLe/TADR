// Chỉ đề đầu lấy từ đề thi mẫu. Các đề sau dùng để luyện thêm.
const LETTERS = [
  {
    title: "Ăn ở nhà hay ở quán?",
    prompt: "I went to a great restaurant with my family last night. Which do you prefer: eating at home or in restaurants? Tell me about your favourite place to eat.",
    points: ["Bạn thích ăn ở đâu hơn và vì sao?", "Miêu tả nơi ăn yêu thích, món ăn và một chi tiết đáng nhớ."],
    form: `Hi [name],

It was great to hear from you! Your evening out sounds like fun. I usually prefer [trả lời câu 1] because [lý do]. Still, there’s one place I always look forward to visiting. [Trả lời câu 2]. What I like most about it is [chi tiết riêng]. If you ever come to visit, we should go there together. What did you order on your night out?

Best regards,
[your name]`,
    example: `Hi Ben,

It was great to hear from you! Your family dinner sounds like fun. I usually prefer eating at home because I can help my mum cook and talk to her about my day. Still, my favourite place to eat is a tiny noodle shop near the lake. The owner makes wonderful chicken soup and always remembers my order. When you come to Hanoi, we should go there together. What did you have for dinner last night?

Best regards,
Minh`,
    why: "Câu “I usually prefer…” nêu lựa chọn và lý do. “Still” chuyển tự nhiên sang quán yêu thích mà không mâu thuẫn với việc thường ăn ở nhà. Câu hỏi cuối nối lại bữa tối của bạn."
  },
  {
    title: "Rủ bạn đi chơi",
    prompt: "I’ll be in your town this weekend. What could we do together? Where and when should we meet?",
    points: ["Gợi ý một hoạt động và lý do chọn.", "Hẹn địa điểm và giờ cụ thể, có thể thêm phương án khi trời mưa."],
    form: `Dear [name],

I’m so glad you’ll be here soon! I’ve been thinking about your visit, and I’d love to [trả lời câu 1]. I know how much you enjoy [sở thích], so I think you’ll love it. Let’s meet [trả lời câu 2]. If the weather changes, we can always [phương án khác]. Does that sound good to you? I can’t wait to catch up.

Best regards,
[your name]`,
    example: `Dear Alex,

I’m so glad you’ll be here soon! Why don’t we spend Saturday morning cycling around West Lake? I know how much you enjoy taking pictures, and the light is beautiful there in the morning. Let’s meet outside my university gate at eight. I can borrow an extra bike from my cousin, so you only need to bring your camera. If it rains, we can visit the photography exhibition nearby instead. Does that sound good to you?

Best regards,
An`,
    why: "“Why don’t we…?” là lời rủ thân mật. “Outside my university gate at eight” trả lời cả nơi lẫn giờ. Kế hoạch khi mưa cho thấy người viết quan tâm đến chuyến thăm."
  },
  {
    title: "Gợi ý cách học",
    prompt: "I feel nervous when I speak English. How do you practise? What could I do before my next speaking test?",
    points: ["Chia sẻ thói quen luyện nói của mình.", "Đưa ra một lời khuyên cụ thể có thể làm trước kỳ thi."],
    form: `Hi [name],

I know exactly how you feel. I had the same problem when I first [tình huống]. What works for me is [trả lời câu 1]. It helps because [lý do]. Before your test, why don’t you [trả lời câu 2]? You could also [một việc nhỏ]. Let me know how it goes. I’d be happy to practise with you.

Best regards,
[your name]`,
    example: `Hi Lucy,

I know exactly how you feel. I used to forget even simple words in front of my teacher! These days I record myself talking about a photo for two minutes. I listen again and choose just one thing to improve. Before your next test, why don’t you practise with a friend? Ask them to surprise you with a few questions so you get used to thinking quickly. We could even have a short video call tomorrow.

Best regards,
Mai`,
    why: "Mở bằng trải nghiệm tương tự giúp lời khuyên tự nhiên. Hiện tại đơn kể cách luyện thường ngày, còn “why don’t you” đưa ra đề nghị cho người nhận."
  },
  {
    title: "Kể về chuyến đi",
    prompt: "Where did you go on your last holiday? Who went with you? What was the most memorable part?",
    points: ["Địa điểm và thời gian.", "Người đồng hành.", "Kể một khoảnh khắc đáng nhớ và cảm xúc lúc đó."],
    form: `Hi [name],

Your photos brought back some great memories! Last [thời gian], I went to [trả lời câu 1] with [trả lời câu 2]. We spent most of our time [hoạt động]. I’ll never forget the moment when [trả lời câu 3]. I felt [cảm xúc] because [lý do]. I’d love to go back one day. Have you ever been there?

Best regards,
[your name]`,
    example: `Hi Anna,

Your photos brought back some great memories! Last June I went to Da Nang with my parents and my little brother. We stayed near the beach and went swimming almost every day. The best part was getting up early to watch the sunrise with Dad. We sat on the sand and shared a warm loaf of bread while the sky slowly turned orange. I took dozens of photos, but none of them looked as beautiful as the real thing.

Best regards,
Linh`,
    why: "Địa điểm và người đi cùng nằm trong một câu. Động từ quá khứ kể sự kiện theo trình tự. Chi tiết bầu trời và ổ bánh mì giải thích vì sao buổi sáng ấy đáng nhớ."
  },
  {
    title: "Cảm ơn một món quà",
    prompt: "Did my birthday present arrive? What do you think of it? When are you going to use it?",
    points: ["Xác nhận đã nhận quà.", "Nêu một điểm yêu thích.", "Nói khi nào và dự định dùng quà ra sao."],
    form: `Dear [name],

Thank you so much for [món quà]! [Trả lời câu 1]. You know me so well. I especially love [trả lời câu 2] because [lý do]. I’m going to [trả lời câu 3]. It’ll be perfect for [mục đích]. I’ll send you a photo when I do. Thanks again for thinking of me.

Best regards,
[your name]`,
    example: `Dear Tom,

Thank you so much for the backpack! It arrived yesterday, just as I was leaving for class. I love the dark blue colour and all the little pockets inside. Now I can finally find my keys without taking everything out of my bag. I’m going to use it this Saturday when my classmates and I go hiking. There’s even enough room for my camera and lunch. I’ll send you a photo from the top of the hill!

Best regards,
Hoa`,
    why: "“Arrived yesterday” xác nhận đã nhận quà. Chi tiết về túi nhỏ cho thấy vì sao thích. “I’m going to…” nêu rõ dịp sử dụng trong tương lai."
  },
  {
    title: "Xin lỗi và đổi lịch",
    prompt: "I waited at the café yesterday. What happened? When can we meet instead?",
    points: ["Xin lỗi và giải thích chuyện đã xảy ra.", "Đề nghị giờ và nơi hẹn mới, hỏi lại xem bạn có rảnh không."],
    form: `Hi [name],

I’m really sorry I missed our meeting. [Trả lời câu 1]. I should have [việc lẽ ra nên làm]. I hope I didn’t keep you waiting too long. Would [trả lời câu 2] work for you? We could [hoạt động] and have a proper chat. Please let me know if another time is better for you.

Best regards,
[your name]`,
    example: `Hi Chris,

I’m really sorry I left you waiting at the café yesterday. My bike broke down on the way there, and my phone was out of battery. I should have borrowed a phone to let you know. Are you free this Friday after class? We could meet at the same café at four and try the chocolate cake you told me about. This time the drinks are on me. Please let me know if Saturday would be easier.

Best regards,
Nam`,
    why: "Lời xin lỗi xuất hiện ngay đầu thư. “Should have borrowed” thể hiện sự tiếc nuối. Lịch hẹn mới gồm ngày, giờ và địa điểm, có kèm phương án khác."
  },
  {
    title: "Thư trả lời nhiều chủ đề",
    prompt: "How are things at university? What do you enjoy most about your course? What are your plans after graduation?",
    points: ["Cập nhật tình hình gần đây.", "Nêu điều yêu thích kèm ví dụ.", "Chia sẻ dự định và lý do."],
    form: `Hi [name],

It was good to hear from you again! I hope things are going well with you. [Trả lời câu 1]. One thing I really enjoy is [trả lời câu 2]. For example, [chi tiết ngắn]. As for [chủ đề tiếp theo], [trả lời câu 3]. I’m looking forward to [điều mong đợi]. How about you? Write back when you have time.

Best regards,
[your name]`,
    example: `Hi Sophie,

It was good to hear from you again! University has been busy lately, but I’m enjoying my new classes. My favourite part of the course is working in the lab with my friends. Last week we built a little robot that can follow a black line across the floor. After graduation, I’d like to continue my studies and become a teacher. I enjoy helping others understand difficult ideas. How are things going with your new job?

Best regards,
An`,
    why: "Ba câu trả lời được nối bằng cùng một chủ đề, từ lớp học đến dự định nghề nghiệp. Có thể thay các cụm trong ngoặc, bỏ câu chuyển không phù hợp và giữ một đoạn thân thư tự nhiên."
  }
];
