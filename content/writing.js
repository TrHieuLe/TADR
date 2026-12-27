const WRITING = [
  {
    "id": "w1",
    "title": "Quá khứ đơn và hiện tại hoàn thành",
    "items": [
      {
        "n": "1",
        "q": "My uncle last painted his house last year.",
        "prefix": "My uncle",
        "answers": [
          "My uncle hasn't painted his house since last year."
        ],
        "why": "Lần sơn cuối là năm ngoái. “Since last year” tính từ mốc đó đến nay, nên dùng phủ định “hasn’t painted”."
      },
      {
        "n": "2",
        "q": "They last visited me 5 years ago.",
        "prefix": "They",
        "answers": [
          "They haven't visited me for 5 years."
        ],
        "why": "“5 years ago” chuyển thành khoảng thời gian “for five years”. Chủ ngữ số nhiều dùng haven’t."
      },
      {
        "n": "3",
        "q": "Mary last took some pictures when she was on holiday last year.",
        "prefix": "Mary",
        "answers": [
          "Mary hasn't taken any pictures since she was on holiday last year.",
          "Mary hasn't taken any photos since she was on holiday last year."
        ],
        "why": "Sau have/has dùng phân từ “taken”. Phủ định thường đổi some thành any. Sau since giữ quá khứ đơn."
      },
      {
        "n": "4",
        "q": "My children last ate ice cream last summer.",
        "prefix": "My children",
        "answers": [
          "My children haven't eaten ice cream since last summer.",
          "My children haven't eaten any ice cream since last summer."
        ],
        "why": "“Last summer” là mốc nên dùng since. “Eat” có phân từ là “eaten”."
      },
      {
        "n": "5",
        "q": "The last time my sister bought some clothes was 9 months ago.",
        "prefix": "My sister",
        "answers": [
          "My sister hasn't bought any clothes for 9 months.",
          "My sister hasn't bought clothes for 9 months."
        ],
        "why": "“The last time” chuyển sang phủ định. Chín tháng là khoảng thời gian, đi với for."
      },
      {
        "n": "6",
        "q": "He last wrote to his parents 6 months ago.",
        "prefix": "He",
        "answers": [
          "He hasn't written to his parents for 6 months."
        ],
        "why": "Phân từ của write là written. Đề in “He last” sẽ lặp cấu trúc cũ, vì vậy gợi ý được sửa thành “He”."
      },
      {
        "n": "7",
        "q": "They last had a holiday abroad in 2019.",
        "prefix": "They",
        "answers": [
          "They haven't had a holiday abroad since 2019."
        ],
        "why": "Năm 2019 là mốc. “Had” sau haven’t là phân từ của have trong cụm have a holiday."
      },
      {
        "n": "8",
        "q": "Janet started playing the piano when she was in grade 5.",
        "prefix": "Janet",
        "answers": [
          "Janet has played the piano since she was in grade 5.",
          "Janet has been playing the piano since she was in grade 5."
        ],
        "why": "Nếu Janet vẫn chơi đàn, dùng hiện tại hoàn thành hoặc hoàn thành tiếp diễn. Mệnh đề chỉ lúc bắt đầu giữ “was”."
      },
      {
        "n": "9",
        "q": "These workers began working in that factory in 2001.",
        "prefix": "These workers",
        "answers": [
          "These workers have worked in that factory since 2001.",
          "These workers have been working in that factory since 2001.",
          "These workers have worked at that factory since 2001."
        ],
        "why": "Công việc bắt đầu năm 2001 và được hiểu là còn tiếp diễn. Chủ ngữ số nhiều nên dùng have."
      },
      {
        "n": "10",
        "q": "My friends began studying English 15 years ago.",
        "prefix": "My friends",
        "answers": [
          "My friends have studied English for 15 years.",
          "My friends have been studying English for 15 years."
        ],
        "why": "“Began … 15 years ago” chỉ khoảng thời gian học tính đến nay. Dùng for và không giữ ago."
      }
    ],
    "pattern": "Đổi lần cuối hoặc mốc bắt đầu sang hiện tại hoàn thành. Dùng since trước mốc và for trước khoảng thời gian.",
    "section": "writing",
    "pdf": "transforms"
  },
  {
    "id": "w2",
    "title": "So sánh",
    "items": [
      {
        "n": "1",
        "q": "No student in the class is as smart as Bill.",
        "prefix": "Bill",
        "answers": [
          "Bill is the smartest student in the class.",
          "Bill is smarter than any other student in the class."
        ],
        "why": "Không bạn nào trong lớp thông minh bằng Bill nên dùng “the smartest” hoặc so sánh với “any other student”."
      },
      {
        "n": "2",
        "q": "The countryside is more peaceful than the city.",
        "prefix": "The city",
        "answers": [
          "The city is not as peaceful as the countryside.",
          "The city is less peaceful than the countryside."
        ],
        "why": "Đổi vị trí thành phố và nông thôn thì phải đảo chiều so sánh. Gợi ý “Yesterday morning” bị lệch trong bản gốc."
      },
      {
        "n": "3",
        "q": "The seats at the front are more expensive than the seats at the back.",
        "prefix": "The seats at the back",
        "answers": [
          "The seats at the back are cheaper than the seats at the front.",
          "The seats at the back are not as expensive as the seats at the front.",
          "The seats at the back are less expensive than the seats at the front."
        ],
        "why": "Ghế trước đắt hơn tức ghế sau rẻ hơn. Dùng cheaper hoặc not as expensive as."
      },
      {
        "n": "4",
        "q": "No city in Britain is as exciting as Liverpool.",
        "prefix": "Liverpool",
        "answers": [
          "Liverpool is the most exciting city in Britain.",
          "Liverpool is more exciting than any other city in Britain."
        ],
        "why": "Không thành phố nào ở Anh thú vị bằng Liverpool. Tính từ dài exciting dùng “the most”."
      },
      {
        "n": "5",
        "q": "Speaking Japanese is easier than writing Japanese.",
        "prefix": "Writing Japanese",
        "answers": [
          "Writing Japanese is more difficult than speaking Japanese.",
          "Writing Japanese is harder than speaking Japanese.",
          "Writing Japanese is not as easy as speaking Japanese."
        ],
        "why": "Nói dễ hơn viết nghĩa là viết khó hơn nói. Hai hoạt động cùng dùng dạng V-ing để cân đối."
      },
      {
        "n": "6",
        "q": "Travelling by plane is more comfortable than by train.",
        "prefix": "Travelling by train",
        "answers": [
          "Travelling by train is less comfortable than travelling by plane.",
          "Travelling by train is not as comfortable as travelling by plane.",
          "Travelling by train is not as comfortable as by plane."
        ],
        "why": "Máy bay thoải mái hơn nên khi đổi sang tàu, chọn “less comfortable” hoặc “not as comfortable as”."
      },
      {
        "n": "7",
        "q": "The countryside is not as noisy as the city.",
        "prefix": "The city",
        "answers": [
          "The city is noisier than the countryside."
        ],
        "why": "Vùng quê ít ồn hơn nên thành phố ồn hơn. Noisy đổi y thành i rồi thêm er."
      },
      {
        "n": "8",
        "q": "Many people say that no city in the world is as romantic as Venice.",
        "prefix": "Many people say that Venice is",
        "answers": [
          "Many people say that Venice is the most romantic city in the world."
        ],
        "why": "“No city in the world” xác định phạm vi so sánh nhất. Giữ “Many people say that” để không đổi nguồn ý kiến."
      },
      {
        "n": "9",
        "q": "No place on the Earth is as cold as Antarctica.",
        "prefix": "Antarctica",
        "answers": [
          "Antarctica is the coldest place on Earth.",
          "Antarctica is the coldest place on the Earth."
        ],
        "why": "Không nơi nào lạnh bằng Nam Cực. Cold là tính từ ngắn, dùng the coldest."
      },
      {
        "n": "10",
        "q": "Central Park in New York is bigger than Hyde Park in London.",
        "prefix": "Hyde Park in London",
        "answers": [
          "Hyde Park in London is smaller than Central Park in New York.",
          "Hyde Park in London is not as big as Central Park in New York."
        ],
        "why": "Đảo hai công viên thì “bigger” chuyển thành “smaller”. Giữ tên và thành phố của mỗi nơi."
      }
    ],
    "pattern": "Đảo chủ thể để đổi hướng so sánh, hoặc dùng so sánh nhất khi câu so với tất cả đối tượng còn lại.",
    "section": "writing",
    "pdf": "transforms"
  },
  {
    "id": "w3",
    "title": "Mệnh đề quan hệ",
    "items": [
      {
        "n": "1",
        "q": "He worked for a woman. She used to be an artist.",
        "prefix": "He worked",
        "answers": [
          "He worked for a woman who used to be an artist."
        ],
        "why": "Who thay she và bổ nghĩa cho woman. Chủ ngữ của used to đã là who nên bỏ she."
      },
      {
        "n": "2",
        "q": "They called a doctor. He lived nearby.",
        "prefix": "They called",
        "answers": [
          "They called a doctor who lived nearby."
        ],
        "why": "Doctor là người. Dùng who làm chủ ngữ của lived và bỏ he."
      },
      {
        "n": "3",
        "q": "I wrote an email to my sister. She lives in Italy.",
        "prefix": "I wrote",
        "answers": [
          "I wrote an email to my sister, who lives in Italy."
        ],
        "why": "Who thay she. Dùng dấu phẩy khi “lives in Italy” chỉ là thông tin bổ sung về người chị đã xác định."
      },
      {
        "n": "4",
        "q": "The police officer has just arrested a man. He robbed the bank.",
        "prefix": "The police officer",
        "answers": [
          "The police officer has just arrested a man who robbed the bank."
        ],
        "why": "Đặt who sát “a man” để cho biết người đàn ông đó đã cướp ngân hàng. Giữ thời của cả hai động từ."
      },
      {
        "n": "5",
        "q": "We broke a car. It belonged to my uncle.",
        "prefix": "We broke",
        "answers": [
          "We broke a car which belonged to my uncle."
        ],
        "why": "Car là vật, dùng which thay chủ ngữ it. Giữ giới từ “to” sau belonged."
      },
      {
        "n": "6",
        "q": "Nam loves books. They have happy endings.",
        "prefix": "Nam loves",
        "answers": [
          "Nam loves books which have happy endings."
        ],
        "why": "Which thay “they” chỉ books số nhiều, vì vậy dùng have thay cho has."
      },
      {
        "n": "7",
        "q": "I first learned English from a book. I’ve just reread it.",
        "prefix": "I",
        "answers": [
          "I first learned English from a book which I've just reread.",
          "I've just reread the book from which I first learned English.",
          "I've just reread the book which I first learned English from."
        ],
        "why": "Which làm tân ngữ của reread và thay thế it. Reread có cách viết giống nhau ở các dạng."
      },
      {
        "n": "8",
        "q": "She opened the cupboard. She kept her best glasses in there.",
        "prefix": "She opened",
        "answers": [
          "She opened the cupboard where she kept her best glasses.",
          "She opened the cupboard in which she kept her best glasses."
        ],
        "why": "Where đã bao hàm ý “in the cupboard”. Bỏ cụm in there để tránh lặp nơi chốn."
      },
      {
        "n": "9",
        "q": "This is a very old house. General Giap lived here.",
        "prefix": "This is",
        "answers": [
          "This is a very old house where General Giap lived.",
          "This is a very old house in which General Giap lived."
        ],
        "why": "House là nơi vị tướng từng sống. Where thay “here”, cũng có thể dùng in which."
      },
      {
        "n": "10",
        "q": "There's a great new bookshop in town. You can buy all the latest magazines there.",
        "prefix": "There",
        "answers": [
          "There is a great new bookshop in town where you can buy all the latest magazines.",
          "There is a great new bookshop in town in which you can buy all the latest magazines."
        ],
        "why": "Where nối địa điểm bookshop với việc có thể mua tạp chí tại đó. Bỏ there ở cuối."
      }
    ],
    "pattern": "Nối hai câu bằng who, which hoặc where. Không lặp đại từ đã được thay thế.",
    "section": "writing",
    "pdf": "transforms"
  },
  {
    "id": "w4",
    "title": "Điều kiện loại 1 · Unless",
    "items": [
      {
        "n": "1",
        "q": "I'll be very disappointed unless he passes his exam.",
        "prefix": "If",
        "answers": [
          "If he doesn't pass his exam, I'll be very disappointed.",
          "If he fails his exam, I'll be very disappointed."
        ],
        "why": "“Unless he passes” tương đương “if he doesn’t pass”. Sau doesn’t dùng pass nguyên mẫu."
      },
      {
        "n": "2",
        "q": "They won’t let her into the concert if she doesn’t have a ticket.",
        "prefix": "Unless",
        "answers": [
          "Unless she has a ticket, they won't let her into the concert."
        ],
        "why": "Unless đã có nghĩa phủ định nên “doesn’t have” đổi thành “has”. Giữ won’t ở kết quả."
      },
      {
        "n": "3",
        "q": "If she doesn’t water these plants, they will die.",
        "prefix": "Unless",
        "answers": [
          "Unless she waters these plants, they will die."
        ],
        "why": "Khi bỏ doesn’t, thêm s vào water vì chủ ngữ she. Giữ “will die”."
      },
      {
        "n": "4",
        "q": "I won’t be able to do any work if I don’t have a quiet room.",
        "prefix": "Unless",
        "answers": [
          "Unless I have a quiet room, I won't be able to do any work."
        ],
        "why": "Điều kiện là phải có phòng yên tĩnh. Đưa mệnh đề unless lên đầu và giữ nguyên won’t be able to."
      },
      {
        "n": "5",
        "q": "If you don’t stop smoking, you will be seriously ill.",
        "prefix": "Unless",
        "answers": [
          "Unless you stop smoking, you will be seriously ill."
        ],
        "why": "Unless thay “if you don’t”. Sau stop dùng smoking để nói bỏ hẳn thói quen."
      },
      {
        "n": "6",
        "q": "She won’t agree to that unless you accept her suggestion.",
        "prefix": "If",
        "answers": [
          "If you don't accept her suggestion, she won't agree to that."
        ],
        "why": "Điều kiện gốc ở khẳng định sau unless, nên khi đổi sang if phải thêm don’t."
      },
      {
        "n": "7",
        "q": "If she doesn’t pay up, we’re going to be in real trouble.",
        "prefix": "Unless",
        "answers": [
          "Unless she pays up, we are going to be in real trouble."
        ],
        "why": "“Doesn’t pay up” đổi thành “pays up”. Giữ dự báo “are going to” như câu gốc."
      },
      {
        "n": "8",
        "q": "If it doesn’t rain this August, there will be water shortages.",
        "prefix": "Unless",
        "answers": [
          "Unless it rains this August, there will be water shortages."
        ],
        "why": "Sau unless bỏ doesn’t và chia rain thành rains với chủ ngữ it."
      },
      {
        "n": "9",
        "q": "Unless it stops raining, we will not have a picnic.",
        "prefix": "If",
        "answers": [
          "If it doesn't stop raining, we will not have a picnic."
        ],
        "why": "Điều kiện để đi dã ngoại là mưa tạnh. Chuyển unless thành if và phủ định stop."
      },
      {
        "n": "10",
        "q": "Unless you start now, you will not reach there in time.",
        "prefix": "If",
        "answers": [
          "If you don't start now, you will not reach there in time.",
          "If you don't start now, you will not get there in time."
        ],
        "why": "Cần bắt đầu ngay mới kịp đến nơi. Dùng hiện tại đơn sau if, không dùng will ở vế điều kiện."
      }
    ],
    "pattern": "Unless mang nghĩa if … not. Chỉ đổi phủ định trong mệnh đề điều kiện.",
    "section": "writing",
    "pdf": "transforms"
  },
  {
    "id": "w5",
    "title": "Điều kiện loại 2",
    "items": [
      {
        "n": "1",
        "q": "I can’t take you to the airport because I don’t have a car.",
        "prefix": "If",
        "answers": [
          "If I had a car, I could take you to the airport.",
          "If I had a car, I would be able to take you to the airport."
        ],
        "why": "Hiện tôi không có xe. Giả định ngược dùng had và đổi can’t thành could để nói khả năng."
      },
      {
        "n": "2",
        "q": "I have a headache. I can’t go swimming.",
        "prefix": "If",
        "answers": [
          "If I didn't have a headache, I could go swimming.",
          "If I didn't have a headache, I would be able to go swimming."
        ],
        "why": "Đảo tình trạng đang đau đầu bằng didn’t have. Kết quả là có thể đi bơi nên dùng could."
      },
      {
        "n": "3",
        "q": "We don’t take a holiday this year because we haven’t got any money.",
        "prefix": "If",
        "answers": [
          "If we had some money, we would take a holiday this year.",
          "If we had money, we would take a holiday this year.",
          "If we had enough money, we would take a holiday this year."
        ],
        "why": "Nguyên nhân là không có tiền. Đổi sang giả định có tiền “if we had…” và kết quả “would take”."
      },
      {
        "n": "4",
        "q": "We don’t live in a big house. We can’t invite friends to stay.",
        "prefix": "If",
        "answers": [
          "If we lived in a big house, we could invite friends to stay.",
          "If we lived in a big house, we could invite our friends to stay."
        ],
        "why": "Giả sử ở nhà rộng trái với hiện tại, dùng lived. Có thể mời bạn ở lại là could invite."
      },
      {
        "n": "5",
        "q": "Kevin doesn’t get good grades because he doesn’t study much.",
        "prefix": "If",
        "answers": [
          "If Kevin studied more, he would get good grades.",
          "If Kevin studied harder, he would get better grades.",
          "If Kevin studied harder, he would get good grades."
        ],
        "why": "Ít học dẫn đến điểm chưa tốt. Đảo nguyên nhân thành studied more rồi dùng would get."
      },
      {
        "n": "6",
        "q": "Francis works very hard. He doesn’t have time to spend with his family.",
        "prefix": "If",
        "answers": [
          "If Francis didn't work so hard, he would have time to spend with his family.",
          "If Francis worked less, he would have time to spend with his family."
        ],
        "why": "Giả sử Francis làm việc ít hơn. Sau didn’t dùng work, sau would dùng have nguyên mẫu."
      },
      {
        "n": "7",
        "q": "Andrea doesn’t pay attention in class. Then she doesn’t understand the homework.",
        "prefix": "If",
        "answers": [
          "If Andrea paid attention in class, she would understand the homework."
        ],
        "why": "Đối lập với hiện tại là chú ý nghe giảng. Pay chuyển thành paid, kết quả dùng would understand."
      },
      {
        "n": "8",
        "q": "Johnny’s mom often gets angry with Johnny because he doesn’t pick up his toys.",
        "prefix": "If",
        "answers": [
          "If Johnny picked up his toys, his mom wouldn't get angry with him so often.",
          "If Johnny picked up his toys, his mom wouldn't get angry with him.",
          "If Johnny picked up his toys, his mother wouldn't get angry with him so often."
        ],
        "why": "Nhặt đồ chơi là điều kiện, “so often” giữ sắc thái tần suất. Mẹ sẽ bớt giận nên kết quả ở phủ định."
      },
      {
        "n": "9",
        "q": "Ben drives too fast so he gets a lot of speeding tickets.",
        "prefix": "If",
        "answers": [
          "If Ben didn't drive so fast, he wouldn't get so many speeding tickets.",
          "If Ben drove more slowly, he wouldn't get so many speeding tickets.",
          "If Ben didn't drive too fast, he wouldn't get a lot of speeding tickets."
        ],
        "why": "Giả định Ben lái chậm hơn. “Wouldn’t get so many” diễn tả số vé phạt giảm đi."
      },
      {
        "n": "10",
        "q": "Andrew coughs a lot because he smokes.",
        "prefix": "If",
        "answers": [
          "If Andrew didn't smoke, he wouldn't cough so much.",
          "If Andrew didn't smoke, he wouldn't cough a lot."
        ],
        "why": "Đảo nguyên nhân hút thuốc thành “didn’t smoke”. Ho ít đi được diễn đạt bằng wouldn’t cough so much."
      }
    ],
    "pattern": "Hãy tưởng tượng tình huống trái với hiện tại. Dùng If + quá khứ đơn, would/could + động từ.",
    "section": "writing",
    "pdf": "transforms"
  },
  {
    "id": "w6",
    "title": "Câu tường thuật",
    "items": [
      {
        "n": "1",
        "q": "Jane said, \"I want to study medicine, father.\"",
        "prefix": "Jane",
        "answers": [
          "Jane told her father that she wanted to study medicine.",
          "Jane said to her father that she wanted to study medicine."
        ],
        "why": "Father là người nghe. Dùng told + người nghe, I chuyển thành she và want lùi thành wanted."
      },
      {
        "n": "2",
        "q": "“I studied music for five years.” Alex said",
        "prefix": "Alex",
        "answers": [
          "Alex said that he had studied music for five years.",
          "Alex said that she had studied music for five years."
        ],
        "why": "“Studied” lùi thành “had studied”. Tên Alex có thể dùng với he hoặc she tùy người nói."
      },
      {
        "n": "3",
        "q": "“I've been to Shanghai.” She said",
        "prefix": "She",
        "answers": [
          "She said that she had been to Shanghai."
        ],
        "why": "“Have been” ở hiện tại hoàn thành chuyển thành “had been”, I đổi thành she."
      },
      {
        "n": "4",
        "q": "“We can help you.” John said",
        "prefix": "John",
        "answers": [
          "John said that they could help me.",
          "John said that they could help us.",
          "John said that they could help you."
        ],
        "why": "Can lùi thành could, we thành they. Đề không nêu người nghe nên đại từ cuối phụ thuộc ngữ cảnh."
      },
      {
        "n": "5",
        "q": "He said to me, \"I saw your friend at the cinema yesterday.\"",
        "prefix": "He",
        "answers": [
          "He told me that he had seen my friend at the cinema the day before.",
          "He told me that he had seen my friend at the cinema the previous day.",
          "He said to me that he had seen my friend at the cinema the day before."
        ],
        "why": "“Your friend” thành “my friend”. Saw lùi thành had seen và yesterday chuyển thành the day before."
      },
      {
        "n": "6",
        "q": "Mr West said, \"I am very tired.\"",
        "prefix": "Mr West",
        "answers": [
          "Mr West said that he was very tired."
        ],
        "why": "Mr West kể về bản thân nên I → he. Hiện tại “am” lùi thành “was”."
      },
      {
        "n": "7",
        "q": "He said, \"I am flying to Rome tomorrow.\"",
        "prefix": "He",
        "answers": [
          "He said that he was flying to Rome the next day.",
          "He said that he was flying to Rome the following day."
        ],
        "why": "Am flying lùi thành was flying. Tomorrow đổi thành the next day khi kể lại vào ngày khác."
      },
      {
        "n": "8",
        "q": "George said, \"I have lived in this village all my life.\"",
        "prefix": "George",
        "answers": [
          "George said that he had lived in that village all his life.",
          "George said that he had lived in this village all his life."
        ],
        "why": "Have lived lùi thành had lived, my đổi thành his. Dùng this nếu vẫn đang đứng ở cùng làng."
      },
      {
        "n": "9",
        "q": "Peter said to me, “I can't go out with you because I am not feeling well.\"",
        "prefix": "Peter",
        "answers": [
          "Peter told me that he couldn't go out with me because he wasn't feeling well.",
          "Peter said to me that he couldn't go out with me because he wasn't feeling well."
        ],
        "why": "“With you” thành “with me”. Can’t lùi thành couldn’t và am not feeling thành wasn’t feeling."
      },
      {
        "n": "10",
        "q": "Helen said to me, \"I hope you have enjoyed yourself.\"",
        "prefix": "Helen",
        "answers": [
          "Helen told me that she hoped I had enjoyed myself.",
          "Helen said to me that she hoped I had enjoyed myself."
        ],
        "why": "Helen là she. Người nghe trở thành I nên yourself thành myself. Hope và have enjoyed đều được lùi thì."
      }
    ],
    "pattern": "Đổi đại từ theo người nói và người nghe. Lùi thì và điều chỉnh từ chỉ thời gian, nơi chốn.",
    "section": "writing",
    "pdf": "transforms"
  },
  {
    "id": "w7",
    "title": "Động từ khuyết thiếu",
    "items": [
      {
        "n": "1",
        "q": "Why was it necessary for you to go to school last Saturday?",
        "prefix": "Why did you",
        "answers": [
          "Why did you have to go to school last Saturday?"
        ],
        "why": "“Last Saturday” yêu cầu quá khứ. Sau did dùng have to, không dùng had to."
      },
      {
        "n": "2",
        "q": "I don’t think it’s a good idea for you to spend too much time playing games.",
        "prefix": "You",
        "answers": [
          "You shouldn't spend too much time playing games."
        ],
        "why": "“I don’t think it’s a good idea” là lời khuyên tránh làm gì. Dùng shouldn’t + spend."
      },
      {
        "n": "3",
        "q": "It’s necessary for the children to wear a uniform.",
        "prefix": "The children",
        "answers": [
          "The children have to wear a uniform.",
          "The children must wear a uniform."
        ],
        "why": "“Necessary” nêu nghĩa vụ. Dùng have to với chủ ngữ số nhiều hoặc must + động từ."
      },
      {
        "n": "4",
        "q": "I think it would be a good idea to say sorry to your parents.",
        "prefix": "You",
        "answers": [
          "You should say sorry to your parents.",
          "You should apologize to your parents."
        ],
        "why": "“A good idea” là lời khuyên. Sau should dùng nguyên mẫu say hoặc apologize."
      },
      {
        "n": "5",
        "q": "It is not a good idea for you to drink so much coffee.",
        "prefix": "You",
        "answers": [
          "You shouldn't drink so much coffee."
        ],
        "why": "Cấu trúc “not a good idea” diễn đạt lời khuyên phủ định, dùng shouldn’t drink."
      },
      {
        "n": "6",
        "q": "It is not necessary for him to apologize. He was absolutely right.",
        "prefix": "He doesn't",
        "answers": [
          "He doesn't have to apologize. He was absolutely right.",
          "He doesn't have to apologise. He was absolutely right."
        ],
        "why": "“Không cần” là doesn’t have to. Mustn’t có nghĩa bị cấm nên sẽ đổi nghĩa."
      },
      {
        "n": "7",
        "q": "It is necessary for us to give him our answer today or we’ll lose out on the contract.",
        "prefix": "We have",
        "answers": [
          "We have to give him our answer today or we'll lose out on the contract."
        ],
        "why": "“Necessary for us” chuyển thành “we have to”. Giữ mệnh đề or để diễn đạt hậu quả nếu không trả lời."
      },
      {
        "n": "8",
        "q": "It’s a good idea for you to go and lie down.",
        "prefix": "You",
        "answers": [
          "You should go and lie down."
        ],
        "why": "Đây là lời khuyên. Hai động từ go và lie dùng chung should nên đều ở dạng nguyên mẫu."
      },
      {
        "n": "9",
        "q": "It’s not necessary for you to learn all the new words.",
        "prefix": "You",
        "answers": [
          "You don't have to learn all the new words.",
          "You needn't learn all the new words."
        ],
        "why": "Không cần học hết nên dùng don’t have to hoặc needn’t. Điều này vẫn cho phép người học học hết."
      },
      {
        "n": "10",
        "q": "Is it necessary for you to attend every English lesson?",
        "prefix": "Do you",
        "answers": [
          "Do you have to attend every English lesson?"
        ],
        "why": "Câu hỏi về nghĩa vụ dùng “Do you have to + động từ?”. Attend đi thẳng với tân ngữ."
      },
      {
        "n": "11",
        "q": "It would be a good idea if Harry took a holiday.",
        "prefix": "Harry",
        "answers": [
          "Harry should take a holiday."
        ],
        "why": "Người được khuyên nghỉ là Harry. Đề in “You” bị lệch chủ ngữ nên dùng Harry để giữ nghĩa."
      },
      {
        "n": "12",
        "q": "It’s not a good idea to leave a child unsupervised",
        "prefix": "You",
        "answers": [
          "You shouldn't leave a child unsupervised."
        ],
        "why": "“Not a good idea” là lời khuyên không nên để trẻ thiếu người trông nom. Dùng shouldn’t leave."
      },
      {
        "n": "13",
        "q": "It is necessary to register in advance to take the course.",
        "prefix": "You",
        "answers": [
          "You have to register in advance to take the course.",
          "You must register in advance to take the course."
        ],
        "why": "Đăng ký trước là điều kiện cần thiết nên dùng have to hoặc must. Giữ “in advance”."
      },
      {
        "n": "14",
        "q": "It is not necessary to read all those books.",
        "prefix": "You",
        "answers": [
          "You don't have to read all those books.",
          "You needn't read all those books."
        ],
        "why": "“Not necessary” chuyển thành don’t have to. “All those books” chỉ toàn bộ số sách đó."
      },
      {
        "n": "15",
        "q": "I think she needs to spend more time with you.",
        "prefix": "She",
        "answers": [
          "She should spend more time with you.",
          "She needs to spend more time with you."
        ],
        "why": "Người cần dành thêm thời gian là she. Gợi ý “You” của bản in gây đảo vai, nên dùng she để đưa lời khuyên."
      }
    ],
    "pattern": "Phân biệt lời khuyên, sự bắt buộc và việc không cần thiết.",
    "section": "writing",
    "pdf": "transforms"
  },
  {
    "id": "w8",
    "title": "Although và in spite of",
    "items": [
      {
        "n": "1",
        "q": "Although she is beautiful, everybody hates her.",
        "prefix": "In spite of",
        "answers": [
          "In spite of her beauty, everybody hates her.",
          "In spite of the fact that she is beautiful, everybody hates her."
        ],
        "why": "Ưu tiên “her beauty” để nêu rõ người đẹp là cô ấy. “The fact that” cũng cho phép giữ đủ chủ ngữ và động từ."
      },
      {
        "n": "2",
        "q": "Jane rarely sees Alan although they are neighbors.",
        "prefix": "In spite of",
        "answers": [
          "In spite of the fact that they are neighbors, Jane rarely sees Alan.",
          "In spite of their being neighbors, Jane rarely sees Alan.",
          "In spite of being Alan's neighbor, Jane rarely sees him."
        ],
        "why": "Hai người là hàng xóm nhưng Jane ít thấy Alan. “The fact that” giữ được chủ ngữ số nhiều they."
      },
      {
        "n": "3",
        "q": "Kate did not do well in the exam in spite of working very hard.",
        "prefix": "Although",
        "answers": [
          "Although Kate worked very hard, she did not do well in the exam.",
          "Although she worked very hard, Kate did not do well in the exam."
        ],
        "why": "Although cần mệnh đề. Khôi phục chủ ngữ của working và chuyển sang worked cùng thì với did."
      },
      {
        "n": "4",
        "q": "Although I was very hungry, I couldn't eat.",
        "prefix": "In spite of",
        "answers": [
          "In spite of being very hungry, I couldn't eat.",
          "In spite of my hunger, I couldn't eat.",
          "In spite of the fact that I was very hungry, I couldn't eat."
        ],
        "why": "Hai vế cùng chủ ngữ I nên “I was” có thể rút thành being sau in spite of."
      },
      {
        "n": "5",
        "q": "In spite of the difficulty, they managed to solve the math problem.",
        "prefix": "Although",
        "answers": [
          "Although it was difficult, they managed to solve the math problem.",
          "Although the math problem was difficult, they managed to solve it."
        ],
        "why": "Danh từ “difficulty” phải thành mệnh đề có động từ. Dùng “it was difficult” vì câu gốc ở quá khứ."
      },
      {
        "n": "6",
        "q": "She decided to go abroad for a year in spite of loving her boyfriend very much.",
        "prefix": "Although",
        "answers": [
          "Although she loved her boyfriend very much, she decided to go abroad for a year.",
          "Although she loves her boyfriend very much, she decided to go abroad for a year."
        ],
        "why": "Sau although, thêm she trước động từ. Loved cùng thời với decided, loves nếu tình cảm ấy vẫn còn."
      },
      {
        "n": "7",
        "q": "Although it was cold, Marie didn't put on her coat.",
        "prefix": "In spite of",
        "answers": [
          "In spite of the cold, Marie didn't put on her coat.",
          "In spite of the cold weather, Marie didn't put on her coat.",
          "In spite of the fact that it was cold, Marie didn't put on her coat."
        ],
        "why": "Dùng cụm danh từ “the cold” để chỉ thời tiết, tránh chuyển thành Marie cảm thấy lạnh nếu chưa biết điều ấy."
      },
      {
        "n": "8",
        "q": "Clare did the work in spite of being ill.",
        "prefix": "Although",
        "answers": [
          "Although Clare was ill, she did the work.",
          "Although she was ill, Clare did the work."
        ],
        "why": "“Being ill” trở lại mệnh đề “Clare was ill”. Giữ did cho hành động làm việc đã xảy ra."
      },
      {
        "n": "9",
        "q": "Although the weather was bad, we enjoyed our trip.",
        "prefix": "In spite of",
        "answers": [
          "In spite of the bad weather, we enjoyed our trip.",
          "In spite of the fact that the weather was bad, we enjoyed our trip."
        ],
        "why": "Đổi “the weather was bad” thành cụm danh từ “the bad weather” sau giới từ of."
      },
      {
        "n": "10",
        "q": "The children slept well in spite of the noise.",
        "prefix": "Although",
        "answers": [
          "Although it was noisy, the children slept well.",
          "Although there was noise, the children slept well.",
          "Although there was a lot of noise, the children slept well."
        ],
        "why": "“The noise” là danh từ, sau although phải thêm chủ ngữ và động từ như “it was noisy”."
      }
    ],
    "pattern": "Although đi với mệnh đề. Despite và in spite of đi với cụm danh từ, V-ing hoặc the fact that + mệnh đề.",
    "section": "writing",
    "pdf": "transforms"
  },
  {
    "id": "w9",
    "title": "Đề viết mẫu B1 · Part 1",
    "items": [
      {
        "n": "1",
        "q": "She started working for a foreign company when she graduated from university.",
        "prefix": "She has",
        "answers": [
          "She has worked for a foreign company since she graduated from university.",
          "She has been working for a foreign company since she graduated from university."
        ],
        "why": "Việc làm kéo dài từ khi tốt nghiệp. Dùng hiện tại hoàn thành ở vế chính, since + quá khứ đơn cho mốc."
      },
      {
        "n": "2",
        "q": "This is the laptop. My brother has just bought it. (Use a relative pronoun.)",
        "prefix": "This is",
        "answers": [
          "This is the laptop which my brother has just bought.",
          "This is the laptop that my brother has just bought."
        ],
        "why": "Which hoặc that thay it làm tân ngữ. Đề yêu cầu có đại từ quan hệ nên không lược bỏ."
      },
      {
        "n": "3",
        "q": "People throw rubbish in the streets so the streets don’t look nice. (Use the second conditional.)",
        "prefix": "If",
        "answers": [
          "If people didn't throw rubbish in the streets, the streets would look nice.",
          "If people didn't throw rubbish in the streets, they would look nicer.",
          "If people didn't throw rubbish in the streets, the streets would look nicer."
        ],
        "why": "Bản in có “don’t look like” thiếu bổ ngữ. Theo ngữ cảnh hiểu là “don’t look nice”. Dùng didn’t throw và would look."
      },
      {
        "n": "4",
        "q": "The boys said, “We won the football match because the whole team played really well.”",
        "prefix": "The boys said that",
        "answers": [
          "The boys said that they had won the football match because the whole team had played really well.",
          "The boys said that they had won the football match because the whole team played really well."
        ],
        "why": "We đổi thành they. Để thể hiện rõ thời điểm trước lời kể, lùi won thành had won và played thành had played."
      },
      {
        "n": "5",
        "q": "Although their house is small, they keep it neat and tidy.",
        "prefix": "Despite",
        "answers": [
          "Despite their small house, they keep it neat and tidy.",
          "Despite the small size of their house, they keep it neat and tidy.",
          "Despite the fact that their house is small, they keep it neat and tidy.",
          "Despite having a small house, they keep it neat and tidy."
        ],
        "why": "Sau despite dùng cụm danh từ hoặc the fact that + mệnh đề. Không thêm of sau despite."
      }
    ],
    "pattern": "Viết lại từng câu sao cho không thay đổi nghĩa. Dùng phần mở đầu được gợi ý.",
    "section": "writing",
    "pdf": "writing"
  }
];
