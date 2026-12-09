import { KEYWORDS, keywordNewsPath } from "../src/data/keywords.js";
import { exampleMoneyHtml, figureHtml, mediaPack } from "./location-articles.mjs";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function relatedOf(item) {
  if (item.group === "dong-nam") {
    const group = KEYWORDS.filter((k) => k.group === item.group);
    const index = group.findIndex((k) => k.slug === item.slug);
    return [1, 2].map((step) => group[(index + step) % group.length]);
  }
  return KEYWORDS.filter((k) => k.group === item.group && k.slug !== item.slug).slice(0, 2);
}

function render(item, spec) {
  const kw = item.phrase;
  const pack = mediaPack(item.slug);
  const related = relatedOf(item);
  const alts = spec.alts;
  const img = (n) => figureHtml(pack.body[n], `${kw} — ${alts[n]}`);
  const blocks = spec.sections
    .map((section, index) => {
      const body = section.paragraphs.map((text) => `<p>${text}</p>`).join("\n");
      const figure = index < 5 ? `\n${img(index)}` : "";
      return `<h2 id="${section.id}">${section.heading}</h2>\n${body}${figure}`;
    })
    .join("\n");
  const toc = spec.sections
    .map((section) => `<li><a href="#${section.id}">${esc(section.toc)}</a></li>`)
    .join("\n");
  const links = related
    .map((entry) => `<a href="${keywordNewsPath(entry)}">${esc(entry.phrase)}</a>`)
    .join(", ");
  return `<p><strong>${esc(kw)}</strong> — ${spec.lead}</p>
<nav class="toc"><strong>Mục lục</strong>
<ol>
${toc}
</ol>
</nav>
<p>${spec.bridge}</p>
${blocks}
${(spec.beats || []).map((text) => `<p>${text}</p>`).join("\n")}
<p>${spec.close} Đặt lịch tại <a href="/lien-he">trang liên hệ</a>, xem <a href="/mau-nha">mẫu nhà</a>, <a href="/bao-gia">bảng giá</a> và <a href="/gioi-thieu">giới thiệu công ty</a>. Đọc thêm: ${links}.</p>
<p>Đối chiếu thủ tục tại <a href="https://dichvucong.gov.vn/">Cổng Dịch vụ công quốc gia</a>. ${spec.office}</p>
${exampleMoneyHtml(item)}
${figureHtml(pack.body[5] || pack.cover, `${kw} — mẫu nhà tham khảo hiện trường`)}
<h2 id="faq">Câu hỏi thường gặp</h2>
${spec.faqs.map((faq) => `<h3>${esc(faq.q)}</h3>\n<p>${esc(faq.a)}</p>`).join("\n")}`;
}

const ARTICLES = {
  "xay-nha-phan-tho-di-an": {
    desc: "Xây nhà phần thô Dĩ An dừng ở khung, tường và mái. Ốp lát, sơn, cửa tính đợt sau. Nền san lấp Bình Dương không lấy theo nhà phố nội thành.",
    alts: [
      "móng và cột trước khi đổ sàn",
      "tường bao và cầu thang thô",
      "sàn mái chờ chống thấm",
      "điện nước âm tường",
      "mặt tiền chưa ốp đá",
    ],
    lead: "là móng, cột, đà, sàn, tường xây, cầu thang, mái và ống điện nước đi âm. Gói này dừng trước ốp lát, sơn màu, cửa đi và thiết bị vệ sinh. Ở Dĩ An nhiều người tưởng “thô” là nhà đã ở được, rồi tranh cãi khi tường mới tô một nước và chưa có bồn nước.",
    sections: [
      {
        id: "tong-quan",
        toc: "xây nhà phần thô dĩ an: phạm vi nào được nhận",
        heading: "xây nhà phần thô dĩ an: phạm vi nào được nhận",
        paragraphs: [
          "Dĩ An giáp TP Thủ Đức nhưng giấy phép đi theo UBND thành phố Dĩ An và quy định xây dựng Bình Dương. Mang bộ hồ sơ phường TP.HCM sang nộp là bị trả. Trước khi đào, đối chiếu sổ với chỉ giới và khoảng lùi đang áp, không lấy nhà bên vừa xây xong làm thước.",
          "Nền san lấp hay gặp trên các lô tách thửa. Móng nhà phố quận nội thành không mang sang được. Đông Hòa có trục nội bộ xe ben vào được, hẻm phía sau phải bơm bê tông và chia gạch. An Bình nhiều nhà cũ liền kề: chụp vết nứt sẵn và ký biên bản trước ngày đào. Tân Đông Hiệp sát khu công nghiệp, giờ xe tải và ca đổ sàn nên thống nhất ban ngày.",
        ],
      },
      {
        id: "ky-thuat",
        toc: "Kỹ thuật phần thô",
        heading: "Kỹ thuật phần thô tại Dĩ An",
        paragraphs: [
          "Việt Dũng Phát ghi phần thô gồm bê tông cốt thép, xây tường, tô một nước, cầu thang, mái và ống điện nước âm, cùng lớp chống thấm khu ướt. Ốp gạch, sơn hoàn thiện, cửa, lan can kính, bồn nước và thiết bị vệ sinh nằm ngoài, trừ khi phụ lục gọi tên từng món.",
          "Mỗi sàn chụp thép trước khi đổ. Không có ảnh thì lúc tường nứt không nhớ ô nào đã kiểm. Mác bê tông và chủng loại thép viết bằng chữ trong hợp đồng. Câu “vật tư tốt” không đối chiếu được. Khu ướt ngâm nước trước khi bàn giao thô. Bỏ bước này, đội hoàn thiện lát lên là thấm sau một mùa mưa.",
          "Cốt sàn trệt nên cao hơn mặt đường đang chạy. Nhiều hẻm Dĩ An đã nâng mặt đường sau khi nhà bên xây. Lấy cao độ trên một bản vẽ cũ là nước vào nhà mùa mưa.",
        ],
      },
      {
        id: "phu-hop",
        toc: "Khi nào nên dừng ở phần thô",
        heading: "Khi nào nên dừng ở phần thô",
        paragraphs: [
          "Nên tách phần thô khi gia chủ muốn tự chọn gạch, sơn, cửa theo đợt tiền sau, hoặc đã có đội hoàn thiện quen. Không nên chọn gói này nếu cần dọn vào ở ngay sau bàn giao. Nhà bàn giao thô vẫn là công trường: bụi tô, chưa khóa cửa, chưa nước sinh hoạt ổn định.",
          "Nhà đang tính vừa ở vừa cho thuê nên chốt tầng trệt trước khi đổ cột: để xe, một phòng thuê, hay bếp thông. Dầm không dịch được sau khi bê tông đã ninh. Việc này quyết ở bước kết cấu, không phải lúc sơn.",
        ],
      },
      {
        id: "quy-trinh",
        toc: "Quy trình nhận thô",
        heading: "Quy trình nhận thô",
        paragraphs: [
          "Buổi đầu đo bốn cạnh đất, miệng hẻm và hướng thoát nước, rồi chụp nhà liền kề. Bản vẽ kết cấu ra trước phối cảnh trang trí. Dự toán tách móng, thân, mái và vận chuyển. Tạm ứng theo đợt, không ứng một khoản lớn trước khi có móng.",
          "Nghiệm thu thô khi có kích thước phòng, độ dốc sàn vệ sinh, ảnh thép và biên bản ngâm nước. Nhìn tường đã xây mà thiếu bốn mục đó thì chưa gọi là xong. Công ty TNHH Kiến trúc Xây dựng Việt Dũng Phát thành lập năm 2014, nhận khảo sát và thi công nhà ở tại Dĩ An.",
        ],
      },
      {
        id: "chi-phi",
        toc: "Cách tính tiền",
        heading: "Cách tính tiền, không nhân diện tích đất",
        paragraphs: [
          "Mốc phần thô năm 2026 là 3.950.000đ/m² sàn xây dựng, để hình dung trước khi khảo sát. Móng cọc, tầng hầm và bơm bê tông trong hẻm hẹp là dòng riêng. Hẻm dưới 3 mét không vào xe ben. Gạch đi ba gác, bê tông phải bơm. Giấu hai khoản này vào đơn giá mét vuông là lúc làm sẽ phát sinh.",
          "Cách đo tim tường hay thông thủy phải kèm sơ đồ. Đổi cách đo trên nhà ba tầng lệch một khoản rõ. Giá ký là bảng sau khi đo đất tại Dĩ An, không phải số trên website. Nếu cần bản vẽ trước, xem thêm thiết kế nhà phố dĩ an. Nhà cũ muốn giữ một phần kết cấu thì chuyển sang cải tạo nhà phố dĩ an, không ép vào đơn giá xây mới.",
        ],
      },
      {
        id: "sai-lam",
        toc: "Sai lầm hay gặp",
        heading: "Sai lầm hay gặp khi giao thô",
        paragraphs: [
          "Sai thứ nhất là nhân diện tích đất với một tầng rồi gọi đó là tiền xây. Nhà ba sàn đội khoảng ba lần con số đó, chưa kể móng. Sai thứ hai là hiểu tô một nước, sơn màu và cửa nhôm đã nằm trong gói thô vì bảng giá ghi chữ “xây nhà”.",
          "Sai thứ ba là đào móng để tranh thủ rồi mới nộp phép Dĩ An. Bị yêu cầu dừng thì tiền công ngày đó và mẻ bê tông không lấy lại. Sai thứ tư là giao cọc cho cá nhân trong khi hợp đồng mang tên công ty.",
        ],
      },
      {
        id: "luu-y",
        toc: "Việc chốt trước ngày đào",
        heading: "Việc chốt trước ngày đào",
        paragraphs: [
          "Giữ 5–10% giá trị đến khi hết lỗi bàn giao: xước, thiếu nắp ga, lệch cửa sổ thô. Thanh lý hết tiền trong ngày nhận nhà thì những việc nhỏ không còn người quay lại. Biên bản nhà liền kề ký kèm ảnh, không ký tờ trắng.",
          "Văn phòng 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức, cách Dĩ An một quãng ngắn nên khảo sát sắp trong ngày làm việc được. Hotline 098.4444.504.",
        ],
      },
    ],
    bridge: "Bài này chỉ nói phần xây đến lúc nhận thô, chưa bàn màu sơn hay tủ bếp.",
    beats: [
      "Khi hỏi xây nhà phần thô dĩ an, hãy yêu cầu bảng ghi rõ tô một nước hay tô hoàn thiện, vì hai việc này lệch nhau một đợt thợ.",
      "Đất san lấp vẫn phải khoan hoặc đào hố thăm dò trước khi chốt móng cho xây nhà phần thô dĩ an, không lấy độ sâu của nhà cách ba căn.",
      "Hẻm không vào xe ben thì dòng bơm bê tông phải có trong dự toán xây nhà phần thô dĩ an trước ngày ký, không phải lúc xe đã tới đầu hẻm.",
      "Ảnh thép từng sàn là điều kiện nghiệm thu xây nhà phần thô dĩ an. Không có ảnh, không có biên bản, thì hạng mục đó chưa được xem là đã kiểm.",
      "Cốt nền xây nhà phần thô dĩ an lấy theo mặt đường đang chạy, kể cả đoạn đường vừa được nâng. Bản vẽ năm trước không còn đúng cao độ.",
      "Giữ một khoản cuối cùng trong hợp đồng xây nhà phần thô dĩ an đến khi ngâm nước khu ướt xong và nắp ga, ống chờ đã đủ.",
      "Nếu gia chủ muốn ở ngay, đừng chọn xây nhà phần thô dĩ an rồi mới tính cửa và nước sinh hoạt. Hai việc đó không có trong ngày bàn giao thô.",
      "Biên bản nhà liền kề ký trước ngày đào là một phần của xây nhà phần thô dĩ an, nhất là ở An Bình nơi nhà cũ sát nhau.",
      "Tạm ứng xây nhà phần thô dĩ an chia theo móng, thân và mái. Một khoản lớn ứng trước móng thì không còn cách yêu cầu sửa khi thép chưa đạt.",
      "Phép xây dựng phải nộp xong trước khi gọi xây nhà phần thô dĩ an vào đào. Đào để tranh thủ rồi mới nộp là mất công nhật nếu bị yêu cầu dừng.",
    ],
    close: "Phần thô chỉ xong khi phạm vi, cách đo mét vuông và ảnh hiện trường nằm trong cùng một hồ sơ.",
    office: "Văn phòng 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức. Hotline 098.4444.504.",
    faqs: [
      {
        q: "Phần thô tại Dĩ An đã gồm sơn và cửa chưa?",
        a: "Chưa. Xây nhà phần thô Dĩ An gồm kết cấu, tường xây, tô một nước, mái và điện nước âm. Sơn màu, cửa, ốp lát và thiết bị ghi riêng trong phụ lục nếu có.",
      },
      {
        q: "Vì sao móng Dĩ An không lấy theo nhà trong hẻm Thủ Đức?",
        a: "Nhiều lô làm xây nhà phần thô Dĩ An là nền san lấp, và phép xây dựng theo Bình Dương. Cùng bề ngang nhà không có nghĩa cùng giải pháp móng.",
      },
      {
        q: "Đơn giá 3.950.000đ/m² đã là giá ký chưa?",
        a: "Đó là mốc năm 2026 để hình dung việc xây nhà phần thô Dĩ An. Giá ký ra sau khi đo đất, chốt số tầng, cách đo mét vuông và khoản vận chuyển hẻm.",
      },
    ],
  },
  "xay-nha-quan-9": {
    desc: "Xây nhà Quận 9 nay làm hồ sơ theo TP Thủ Đức. Hẻm Phước Long, đất Long Trường và cổng Grand Park không dùng chung một cách thi công.",
    alts: [
      "nhà phố hẻm sau khi dựng khung",
      "mặt tiền chờ ốp",
      "cầu thang và giếng trời",
      "sân thượng thoát nước",
      "lối vào công trình",
    ],
    lead: "là việc dựng nhà trên địa bàn người dân vẫn gọi Quận 9, trong khi giấy tờ và giấy phép đã theo TP Thủ Đức. Cùng một cái tên tìm kiếm, hiện trường thì khác: hẻm nhà ống, đất nền Long Trường, và khu căn hộ có nội quy cổng.",
    sections: [
      {
        id: "tong-quan",
        toc: "xây nhà quận 9 trên địa bàn nào",
        heading: "xây nhà quận 9 trên địa bàn nào",
        paragraphs: [
          "Quận 9 không còn là đơn vị hành chính riêng. Hồ sơ kiến trúc, nộp phép và kiểm tra công trình đi theo TP Thủ Đức. Gia chủ tìm thợ bằng tên cũ vẫn đúng đất, nhưng tờ trình ghi “quận 9” theo mẫu vài năm trước dễ bị trả về vì sai đầu mối.",
          "Phước Long là nhà phố và đất nền xen nhau. Tăng Nhơn Phú nhiều nhà ống mặt tiền và hẻm, giờ đổ bê tông phải báo lối đi. Long Trường hay ngập cục bộ mùa mưa, cốt nền xem tại đất chứ không lấy theo Google Maps. Long Phước còn đất vườn, đường vào quyết định xe ben có tới móng hay phải trung chuyển.",
        ],
      },
      {
        id: "ky-thuat",
        toc: "Hiện trường quyết cách xây",
        heading: "Hiện trường quyết cách xây",
        paragraphs: [
          "Nhà trong hẻm dưới 3 mét không hứa đổ sàn bằng xe ben. Bê tông tươi đi đường bơm, gạch chia chuyến. Hai khoản này thành dòng dự toán. Nhà mặt tiền vẫn phải đo khoảng lùi thực tế, gồm vỉa hè. Ban công nhà bên đua ra chưa chắc là được phép đua theo.",
          "Vinhomes Grand Park không thi công như hẻm tự do. Giờ làm việc, cổng bảo vệ, lối phụ và thang máy nội bộ là nội quy ban quản lý. Đội không đăng ký cửa nào thì vật tư nằm ngoài cổng. Việc xây nhà thủ đức nói chung không thay được buổi hỏi nội quy từng cổng.",
          "Điện nước đấu nối đôi khi chờ nhánh từ trụ. Hợp đồng nên tách khoản này. Giả định có nước có điện trong tuần khởi công là hay trễ tiến độ móng.",
        ],
      },
      {
        id: "phu-hop",
        toc: "Chọn thô hay trọn gói",
        heading: "Chọn thô hay trọn gói trước khi gọi thợ",
        paragraphs: [
          "Muốn tự chọn gạch và cửa theo đợt sau thì dừng ở phần thô: khung, tường, mái, điện nước âm. Cần một đầu mối đến lúc sơn và lắp thiết bị thì làm trọn gói, kèm danh mục tên hãng. Gọi chung là “xây nhà” mà không chốt ranh giới thì hai bên hiểu hai phạm vi.",
          "Nhà vừa ở vừa cho thuê phải chốt tầng trệt trước khi đổ cột. Để xe, một căn thuê, hay bếp thông là ba mặt bằng khác nhau. Sửa sau khi đã có dầm là đục.",
        ],
      },
      {
        id: "quy-trinh",
        toc: "Thứ tự làm việc",
        heading: "Thứ tự làm việc",
        paragraphs: [
          "Đo đất và đường vào, đối chiếu sổ với quy hoạch Thủ Đức, rồi mới vẽ số tầng. Phối cảnh mặt tiền ra sau mặt bằng. Dự toán tách móng, thân, vận chuyển và hoàn thiện. Tạm ứng theo đợt móng, thân, mái.",
          "Việt Dũng Phát thành lập năm 2014, văn phòng ở Kha Vạn Cân nên lịch khảo sát nội thành Thủ Đức sắp được trong ngày làm việc. Nhật ký có ảnh thép, ống và lớp chống thấm trước khi che. Mở ảnh lúc đã ốp gạch thì không còn gì để xem.",
        ],
      },
      {
        id: "chi-phi",
        toc: "Mốc tiền năm 2026",
        heading: "Mốc tiền năm 2026",
        paragraphs: [
          "Để hình dung, phần thô khoảng 3.950.000đ/m² và trọn gói khoảng 5.950.000đ/m². Số ký không phải số này. Móng yếu, bơm bê tông, đá mặt tiền, mái kính và thang máy là phụ lục. Xây nhà thành phố thủ đức ở vùng đất nền mới thường cộng khoản nền và thoát nước mặt, khác nhà phố hẻm đã có cốt ổn.",
          "Cách tính mét vuông ghi kèm sơ đồ tim tường hoặc thông thủy. Đổi cách đo lúc nhà đã lên tầng là lệch một khoản không nhỏ. Giữ 5–10% đến khi hết lỗi nhỏ sau bàn giao.",
        ],
      },
      {
        id: "sai-lam",
        toc: "Sai lầm trên địa bàn Quận 9 cũ",
        heading: "Sai lầm trên địa bàn Quận 9 cũ",
        paragraphs: [
          "Dùng giấy phép mẫu quận nội thành, hoặc nộp như thể Quận 9 vẫn là quận. Hồ sơ trả về, móng thì đã thuê người đào. Lấy nhà hàng xóm làm chuẩn ban công khi lộ giới vừa bị rà lại. Phần đua phải cắt.",
          "Mang thợ quen thi công hẻm vào Grand Park mà không hỏi giờ cổng. Xe bị chặn, mẻ bê tông không chờ. Và tính tiền trên diện tích đất một lần rồi nhân cảm tính, bỏ qua số sàn thật.",
        ],
      },
      {
        id: "luu-y",
        toc: "Trước khi đặt cọc",
        heading: "Trước khi đặt cọc",
        paragraphs: [
          "Hỏi ai đứng tên hợp đồng, ai ký nhật ký, và một công trình đang làm có vào xem được không. Ảnh trên mạng không thay buổi ra hiện trường. Cọc chuyển đúng pháp nhân ghi trên hợp đồng.",
          "Hotline 098.4444.504. Văn phòng 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức.",
        ],
      },
    ],
    bridge: "Phần dưới tách hẻm nhà ống, đất nền và khu có ban quản lý, vì ba nơi không xây một kiểu.",
    beats: [
      "Trước khi gọi thợ, ghi rõ xây nhà quận 9 là phần thô hay đến lúc sơn cửa, kẻo hai bên chốt hai phạm vi trên cùng một câu.",
      "Hẻm Phước Long muốn xây nhà quận 9 đúng hẹn thì đo miệng hẻm trước, để biết xe ben vào được hay phải bơm.",
      "Long Trường mùa mưa hay đọng nước. Cốt nền xây nhà quận 9 phải đứng trên đất vào ngày mưa hoặc ngày ngay sau mưa, không chỉ nhìn ảnh nắng.",
      "Căn trong Grand Park khi xây nhà quận 9 phải có giấy đăng ký cổng trước ngày xe vật tư chạy. Không có giấy thì bê tông không vào.",
      "Mặt bằng tầng trệt của xây nhà quận 9 chốt trước khi đổ cột: để xe, cho thuê, hay bếp. Đổi sau khi có dầm là đục.",
      "Ảnh thép từng sàn giữ trong hồ sơ xây nhà quận 9. Nghiệm thu bằng mắt sau khi đã xây tường là không còn gì để đối chiếu.",
      "Đơn giá xây nhà quận 9 chỉ so được khi cùng cách đo mét vuông. Tim tường và thông thủy phải ghi kèm sơ đồ.",
      "Giữ 5–10% khi bàn giao xây nhà quận 9 đến lúc hết lệch cửa và thiếu phụ kiện nhỏ. Trả hết trong ngày là mất người sửa.",
      "Nhà liền kề ở Tăng Nhơn Phú cần ảnh vết nứt cũ trước ngày xây nhà quận 9 đào móng. Không có ảnh, vết cũ thành việc của đội mới.",
      "Hồ sơ xây nhà quận 9 nộp theo TP Thủ Đức. Tờ còn ghi đầu mối quận cũ nên sửa trước khi nộp, không sửa sau khi đã đào.",
    ],
    close: "Địa bàn cũ và đầu mối phép mới phải nằm cùng một thuyết minh, nếu không hồ sơ và công trường đi hai hướng.",
    office: "Văn phòng 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức. Hotline 098.4444.504.",
    faqs: [
      {
        q: "Xây nhà ở Quận 9 cũ xin phép ở đâu?",
        a: "Xây nhà Quận 9 xin theo TP Thủ Đức. Quận 9 không còn là đầu mối hành chính riêng, dù người dân vẫn tìm thợ bằng tên này.",
      },
      {
        q: "Grand Park có xây như nhà hẻm được không?",
        a: "Không. Xây nhà Quận 9 trong Grand Park phải theo giờ thi công, cổng và lối vận chuyển của ban quản lý. Đội phải đăng ký trước khi chở vật tư.",
      },
      {
        q: "Đơn giá trên web đã gồm móng và bơm bê tông chưa?",
        a: "Chưa. Mốc để hình dung xây nhà Quận 9 năm 2026 là 3.950.000đ/m² phần thô và 5.950.000đ/m² trọn gói. Móng, hẻm và hoàn thiện đặc biệt chốt sau khảo sát.",
      },
    ],
  },
  "nha-thau-xay-dung-thu-duc": {
    desc: "Nhà thầu xây dựng Thủ Đức cần một pháp nhân trên hợp đồng, nhật ký công trình và một nhà đang làm để vào xem. Giá thấp chưa kèm phạm vi thì chưa đủ để cọc.",
    alts: [
      "giám sát tại công trình đang dựng",
      "nhật ký thép sàn",
      "nhà phố trong hẻm Thủ Đức",
      "mặt tiền sau khi lên khung",
      "biên bản nghiệm thu từng đợt",
    ],
    lead: "là người đứng tên khi sàn lệch, tường nứt hoặc trễ tiến độ, không phải người báo giá thấp nhất trong tin nhắn. Thủ Đức rộng, từ hẻm Trường Thọ đến đất Linh Xuân, nên năng lực đi đường và giờ đổ bê tông cũng là một tiêu chí chọn, không chỉ xem ảnh phối cảnh.",
    sections: [
      {
        id: "tong-quan",
        toc: "nhà thầu xây dựng thủ đức cần chứng minh gì",
        heading: "nhà thầu xây dựng thủ đức cần chứng minh gì",
        paragraphs: [
          "Hỏi bốn việc trước khi nghe đơn giá. Pháp nhân trên hợp đồng có đúng bên nhận tiền không. Ai là người ký nhật ký mỗi tuần, có tên và số điện thoại. Một công trình đang làm, không phải nhà đã bàn giao ba năm, có cho vào xem móng hoặc sàn đang đổ không. Phạm vi giá đã ghi tường, mái, cửa, sơn hay mới ghi một câu trọn gói.",
          "Việt Dũng Phát thành lập năm 2014, văn phòng tại 942/2/7 Kha Vạn Cân, phường Trường Thọ. Khảo sát các phường gần văn phòng sắp lịch trong ngày làm việc. Xưởng và công trình xa hơn thì hẹn theo cung đường, không hứa có mặt sau một cuộc gọi tối.",
        ],
      },
      {
        id: "ky-thuat",
        toc: "Nhật ký thay cho lời hứa",
        heading: "Nhật ký thay cho lời hứa",
        paragraphs: [
          "Ảnh thép gửi trước mỗi lần đổ. Mác bê tông và loại thép ghi bằng chữ. Khu ướt có biên bản ngâm nước trước khi lát. Thiếu ba mục này, nghiệm thu chỉ còn cảm nhận “nhìn cũng được”. Nhà thầu nhận cả thiết kế lẫn thi công vẫn phải tách bản vẽ xin phép và bản vẽ thi công. Thiếu bản sau, từng lầu dễ lệch cửa sổ.",
          "Hẻm Thủ Đức nhiều đoạn xe ben không vào. Nhà thầu quen nội thành mà chưa đo miệng hẻm sẽ phát sinh bơm bê tông giữa chừng. Linh Xuân có đất tách thửa, đường xe hơi và đường xe máy phải xem tại chỗ. Việc xây nhà linh xuân không ước bằng ảnh vệ tinh.",
          "Nhà mặt tiền muốn phào chỉ thì duyệt một đoạn mẫu trên công trình rồi mới làm đại trà. Đắp theo một tấm ảnh trên mạng, mỗi tầng một tay. Ai đang tìm xây nhà tân cổ điển thủ đức nên yêu cầu đoạn mẫu đó trong hợp đồng, không để đến lúc sơn mới tranh cãi.",
        ],
      },
      {
        id: "phu-hop",
        toc: "Khi nào cần nhà thầu, khi nào chỉ cần tổ thợ",
        heading: "Khi nào cần nhà thầu, khi nào chỉ cần tổ thợ",
        paragraphs: [
          "Nhà từ hai tầng, có phép, có nhà liền kề, nên một đầu mối nghiệm thu. Nhiều tổ không có nhật ký chung thì không biết sàn nào đã kiểm. Sửa một mảng tường, thay một cửa, có thể gọi thợ nghề nếu gia chủ tự trông. Xây mới mà chia năm đội là mất người chịu bảo hành.",
          "Không chọn nhà thầu chỉ vì giá mét vuông thấp hơn mặt bằng mà bảng không ghi cách đo, mác bê tông và việc gì nằm ngoài. Khoản hẻm, móng cọc và tủ bếp là những dòng hay bị gộp vào một câu cho rẻ.",
        ],
      },
      {
        id: "quy-trinh",
        toc: "Cách Việt Dũng Phát nhận việc",
        heading: "Cách Việt Dũng Phát nhận việc",
        paragraphs: [
          "Xem sổ hoặc ảnh hiện trạng, đo đất, rồi mới ra dự toán. Hợp đồng theo đợt móng, thân, mái, hoàn thiện. Giám sát có tên. Bàn giao kèm ảnh hạng mục đã bị che. Giữ 5–10% đến khi hết xước gạch, lệch cửa, thiếu tay nắm.",
          "Hotline 098.4444.504. Không nhận cọc chuyển vào tài khoản cá nhân nếu hợp đồng đứng tên công ty.",
        ],
      },
      {
        id: "chi-phi",
        toc: "Đọc báo giá của nhà thầu",
        heading: "Đọc báo giá của nhà thầu",
        paragraphs: [
          "Mốc năm 2026 để đối chiếu: phần thô khoảng 3.950.000đ/m², trọn gói khoảng 5.950.000đ/m². Bản nhà thầu gửi sau khảo sát mới là giá để ký. Nếu một báo giá thấp hơn nhiều mà không kèm danh mục cửa, sơn, gạch, thì những món đó chưa được xem là đã gồm.",
          "Cách đo mét vuông phải có sơ đồ. Tim tường và thông thủy trên nhà ba tầng không phải một con số. Phí thiết kế, nếu có, tách khỏi đơn giá thi công để biết tiền nào trả cho bản vẽ, tiền nào trả cho công trường.",
        ],
      },
      {
        id: "sai-lam",
        toc: "Sai khi chọn nhà thầu",
        heading: "Sai khi chọn nhà thầu",
        paragraphs: [
          "Chọn theo một album nhà mẫu không ghi địa chỉ, rồi không đến công trình đang làm. Ký khi mới có phối cảnh, chưa có mặt cắt cầu thang, lúc xây mới thấy dầm chắn đầu. Giao khoán miệng cho cai quản lý mà hợp đồng không ghi tên người phụ trách.",
          "Tin đơn giá “đã gồm mọi thứ” rồi phát hiện vận chuyển hẻm, móng và đá mặt tiền nằm ngoài. Đổi gạch sau khi ký mà không lập phụ lục, tiến độ gãy và không biết khoản nào được trả.",
        ],
      },
      {
        id: "luu-y",
        toc: "Buổi gặp đầu tiên nên mang gì",
        heading: "Buổi gặp đầu tiên nên mang gì",
        paragraphs: [
          "Mang sổ hoặc ảnh đất, kích thước mặt tiền, bề ngang miệng hẻm và hướng nhà muốn dùng: ở, cho thuê, hay cả hai. Chưa đủ bốn thông tin thì buổi hẹn chỉ là xem đất, chưa có dự toán đáng ký.",
          "Đối chiếu mã số thuế trên hợp đồng với bên nhận tiền. Văn phòng ở Trường Thọ, gần trục Kha Vạn Cân, thuận để hẹn xem hồ sơ giấy trước khi ra công trường.",
        ],
      },
    ],
    bridge: "Phần dưới là cách kiểm tra người nhận thầu, chưa phải bảng khối lượng của một căn cụ thể.",
    beats: [
      "Nhà thầu xây dựng Thủ Đức đáng gặp là người cho xem một sàn đang đổ, không chỉ gửi album nhà đã sơn.",
      "Hợp đồng nhà thầu xây dựng Thủ Đức ghi đúng bên nhận tiền. Cọc chuyển cho cá nhân khi hợp đồng đứng tên công ty là lệch người chịu trách nhiệm.",
      "Hẻm hẹp vẫn là việc của nhà thầu xây dựng Thủ Đức: phải nói được xe nào vào, và tiền bơm bê tông nằm ở dòng nào.",
      "Nhật ký nhà thầu xây dựng Thủ Đức có tên người ký từng tuần. Không có tên thì ảnh công trình không biết ai chịu.",
      "Mác bê tông và loại thép viết bằng chữ trong báo giá của nhà thầu xây dựng Thủ Đức. Câu vật tư tốt không dùng lúc nghiệm thu.",
      "Nhà từ hai tầng nên một nhà thầu xây dựng Thủ Đức nghiệm thu, không chia năm tổ rồi nhờ một người đứng tên cho có.",
      "Giữ 5–10% với nhà thầu xây dựng Thủ Đức đến khi hết xước gạch và lệch cửa. Thanh lý sạch trong ngày bàn giao thì không còn người quay lại.",
      "Linh Xuân và Trường Thọ khác nhau về đường vào. Nhà thầu xây dựng Thủ Đức phải đo miệng hẻm tại đất, không ước từ bản đồ.",
      "Phào chỉ chỉ giao cho nhà thầu xây dựng Thủ Đức khi đã có một đoạn mẫu trên nhà thật, không đắp đại trà theo một ảnh mạng.",
      "Buổi đầu với nhà thầu xây dựng Thủ Đức chưa đủ số liệu đất thì chỉ là đi xem, chưa phải buổi chốt giá.",
    ],
    close: "Một nhà thầu đáng cọc là người chỉ được việc đang làm, người ký nhật ký, và phạm vi giá viết thành dòng.",
    office: "Văn phòng 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức. Hotline 098.4444.504.",
    faqs: [
      {
        q: "Xem ảnh nhà mẫu trên mạng đã đủ để chọn nhà thầu Thủ Đức chưa?",
        a: "Chưa. Chọn nhà thầu xây dựng Thủ Đức sau khi vào một công trình đang làm, hỏi tên người giám sát và đối chiếu pháp nhân trên hợp đồng với tài khoản nhận cọc.",
      },
      {
        q: "Nhà thầu có khảo sát Linh Xuân trong ngày không?",
        a: "Nhà thầu xây dựng Thủ Đức có lịch trong ngày làm việc nếu đất gần văn phòng Kha Vạn Cân. Đường vào hẹp thì đo miệng hẻm trước khi hứa ngày đổ sàn.",
      },
      {
        q: "Giá mét vuông thấp hơn mặt bằng có nên chốt ngay?",
        a: "Chỉ chốt nhà thầu xây dựng Thủ Đức khi bảng đã ghi cách đo mét vuông, mác bê tông, loại thép và các khoản nằm ngoài như móng cọc, bơm bê tông, cửa và đá mặt tiền.",
      },
    ],
  },
  "nha-thau-xay-dung-bien-hoa": {
    desc: "Nhà thầu xây dựng Biên Hòa phải làm hồ sơ Đồng Nai. Hẻm trung tâm và đất ven sông không cùng móng, cũng không dùng mẫu phép của phường TP.HCM.",
    alts: [
      "công trình nhà phố giữa Biên Hòa",
      "móng trên nền cần xem lại",
      "xe bê tông ở hẻm trung tâm",
      "nhà ven sông chờ cao độ",
      "hồ sơ phép tỉnh trên bàn",
    ],
    lead: "là bên chịu phép tỉnh Đồng Nai và chịu hiện trường Biên Hòa, không phải đội chỉ quen nộp hồ sơ phường TP.HCM rồi sang làm khoán. Trung tâm thành phố nhiều hẻm hẹp. Ven sông và các phường đất mới lại vướng nền, chỉ giới và đường công vụ. Một đơn giá mét vuông không phủ được cả hai.",
    sections: [
      {
        id: "tong-quan",
        toc: "nhà thầu xây dựng biên hòa khác đội nội thành chỗ nào",
        heading: "nhà thầu xây dựng biên hòa khác đội nội thành chỗ nào",
        paragraphs: [
          "Giấy phép, khoảng lùi và kiểm tra công trình theo tỉnh Đồng Nai. Bản vẽ đẹp để đăng ảnh không thay tờ nộp. Nhà thầu nói “bên em quen quận, qua Biên Hòa làm cũng vậy” thì hỏi thẳng họ đã nộp một bộ hồ sơ Đồng Nai nào chưa, và ai đứng tên trên tờ đó.",
          "Hẻm trung tâm thường không vào xe ben. Bê tông bơm, vật tư chia chuyến, giờ đổ sàn thống nhất với nhà liền kề. Đất ven sông và phường mở rộng cần xem cao độ đường, hướng thoát nước và có phải móng cọc hay không. Long Bình Tân là đất nền và nhà phố mới: lộ giới đối chiếu giấy tờ trước khi vẽ mặt đứng, không vẽ theo nhà đối diện.",
        ],
      },
      {
        id: "ky-thuat",
        toc: "Việc nhà thầu phải ghi trước khi đào",
        heading: "Việc nhà thầu phải ghi trước khi đào",
        paragraphs: [
          "Biên bản nhà liền kề kèm ảnh vết nứt cũ. Phương án vận chuyển: xe ben, bơm, hay ba gác. Mác bê tông, loại thép, và sàn nào phải chụp trước khi đổ. Không có các dòng này, hợp đồng chỉ là một con số mét vuông.",
          "Ba tầng là ba lần đổ sàn. Nhà thầu chỉ mời chủ nhà xem sàn trệt rồi bỏ qua hai sàn trên là thiếu nhật ký. Ai đang tính xây nhà 3 tầng biên hòa nên yêu cầu lịch mời nghiệm thu từng sàn bằng văn bản, không hẹn miệng.",
          "Mặt đứng tân cổ điển cần một đoạn phào mẫu trên nhà thật. Nhà thầu nhận xây nhà tân cổ điển biên hòa mà chỉ đưa một ảnh phối cảnh, chưa có chi tiết phào và chưa chốt đá ốp, thì phần hoàn thiện sẽ mỗi thợ một tay.",
        ],
      },
      {
        id: "phu-hop",
        toc: "Nên giao những việc nào",
        heading: "Nên giao những việc nào",
        paragraphs: [
          "Giao trọn nhà mới, nhà từ hai tầng, hoặc cải tạo có đụng kết cấu. Những việc này cần một người nghiệm thu và một pháp nhân bảo hành. Sơn lại một phòng, thay một bộ cửa, gia chủ có thể thuê thợ riêng nếu tự trông được tiến độ.",
          "Không giao móng cho một tổ, thân nhà cho tổ khác, mái cho tổ thứ ba, rồi nhờ nhà thầu “đứng tên cho có”. Lúc thấm mái không biết việc của ai. Một hợp đồng, một nhật ký.",
        ],
      },
      {
        id: "quy-trinh",
        toc: "Buổi khảo sát tại Biên Hòa",
        heading: "Buổi khảo sát tại Biên Hòa",
        paragraphs: [
          "Việt Dũng Phát hẹn đo đất, miệng hẻm, nhà liền kề và hướng thoát nước. Sau buổi đó mới có bảng khối lượng. Tạm ứng theo đợt. Giám sát có tên. Công ty thành lập năm 2014, văn phòng ở Thủ Đức nên lịch sang Biên Hòa xếp theo buổi, không xen vào một chuyến đi việc khác.",
          "Hotline 098.4444.504. Mang sổ hoặc ảnh hiện trạng. Chưa có kích thước mặt tiền thì chưa yêu cầu giá ký trong ngày.",
        ],
      },
      {
        id: "chi-phi",
        toc: "Đọc giá nhà thầu gửi",
        heading: "Đọc giá nhà thầu gửi",
        paragraphs: [
          "Mốc tham khảo năm 2026: phần thô 3.950.000đ/m², trọn gói 5.950.000đ/m². Tại Biên Hòa, cộng hoặc trừ vận chuyển và móng sau khảo sát, không áp cứng bảng TP.HCM. Phào, đá mặt tiền, mái thái và hàng rào là phụ lục.",
          "Giữ 5–10% đến hết lỗi bàn giao. Nhà thầu nào đòi thanh lý 100% trong ngày nhận chìa khóa thì những việc nhỏ sẽ không còn người sửa. Cọc chuyển đúng tên công ty trên hợp đồng.",
        ],
      },
      {
        id: "sai-lam",
        toc: "Sai lầm khi thuê thầu ở Biên Hòa",
        heading: "Sai lầm khi thuê thầu ở Biên Hòa",
        paragraphs: [
          "Thuê đội giá rẻ từ nơi khác, không ai ở lại xử lý thấm sau mưa thứ nhất. Nộp phép theo thói quen TP.HCM. Đào trước, nộp sau, rồi bị dừng. Lấy nhà hàng xóm đang lấn chỉ giới làm chuẩn để đua ban công.",
          "Tin một báo giá không ghi cách đo mét vuông. Nhà ba tầng đo thông thủy và đo tim tường lệch một khoản đủ để cãi nhau lúc quyết toán.",
        ],
      },
      {
        id: "luu-y",
        toc: "Trước khi chuyển cọc",
        heading: "Trước khi chuyển cọc",
        paragraphs: [
          "Xin xem một công trình Biên Hòa hoặc lân cận đang làm, không chỉ album nhà ở tỉnh khác. Hỏi ai trực điện thoại khi sự cố ngoài giờ đổ sàn. Khoảng cách từ trụ sở nhà thầu đến đất là việc thực tế: người ở quá xa thường đến sau khi việc đã che khuất.",
          "Văn phòng Việt Dũng Phát: 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức. Hồ sơ giấy xem tại văn phòng, hiện trường xem tại đất.",
        ],
      },
    ],
    bridge: "Biên Hòa có hẻm trung tâm và đất ven sông. Một nhà thầu phải đọc được cả hai, không dùng một đơn giá mang từ TP.HCM sang.",
    beats: [
      "Nhà thầu xây dựng Biên Hòa phải đưa được một bộ hồ sơ đã nộp theo tỉnh Đồng Nai, không chỉ nói quen làm bên Thủ Đức.",
      "Hẻm trung tâm giao cho nhà thầu xây dựng Biên Hòa khi đã có phương án bơm bê tông và giờ đổ sàn thống nhất với nhà liền kề.",
      "Đất ven sông cần nhà thầu xây dựng Biên Hòa xem cao độ và hướng thoát nước tại chỗ trước khi vẽ móng.",
      "Ba tầng thì nhà thầu xây dựng Biên Hòa mời nghiệm thu đủ ba sàn. Chỉ xem sàn trệt rồi bỏ hai sàn trên là thiếu nhật ký.",
      "Phào mặt tiền do nhà thầu xây dựng Biên Hòa làm sau khi có một đoạn mẫu trên nhà, không đắp theo ảnh phối cảnh.",
      "Cọc cho nhà thầu xây dựng Biên Hòa chuyển đúng tên công ty trên hợp đồng. Lệch tên là lúc sự cố không biết đòi ai.",
      "Giữ 5–10% với nhà thầu xây dựng Biên Hòa đến hết lỗi bàn giao. Đòi thanh lý hết trong ngày nhận chìa khóa thì việc nhỏ không còn người sửa.",
      "Biên bản nứt nhà liền kề là việc nhà thầu xây dựng Biên Hòa lập trước ngày đào, kèm ảnh, không ký tờ trắng.",
      "Cách đo mét vuông phải có trong báo giá của nhà thầu xây dựng Biên Hòa. Đổi tim tường sang thông thủy lúc đã lên tầng là lệch quyết toán.",
      "Khoảng cách từ trụ sở đến đất cũng là tiêu chí chọn nhà thầu xây dựng Biên Hòa. Người ở quá xa thường đến sau khi hạng mục đã bị che.",
    ],
    close: "Nhà thầu phù hợp Biên Hòa là người làm được hồ sơ Đồng Nai và đọc được hẻm, nền, nhà liền kề trên chính thửa đó.",
    office: "Văn phòng 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức. Hotline 098.4444.504.",
    faqs: [
      {
        q: "Nhà thầu TP.HCM sang Biên Hòa có xin phép giúp được không?",
        a: "Chỉ khi nhà thầu xây dựng Biên Hòa làm hồ sơ theo tỉnh Đồng Nai. Mẫu phường TP.HCM không dùng được cho đất Biên Hòa.",
      },
      {
        q: "Có cần nhà thầu riêng cho hẻm trung tâm và đất ven sông?",
        a: "Không nhất thiết đổi nhà thầu xây dựng Biên Hòa, nhưng phải hai phương án: vận chuyển trong hẻm khác móng và cao độ ven sông. Một đơn giá chung là chưa khảo sát.",
      },
      {
        q: "Nên giữ lại bao nhiêu tiền lúc bàn giao?",
        a: "Với nhà thầu xây dựng Biên Hòa, giữ 5–10% giá trị đến khi hết lỗi nhỏ. Thanh lý hết trong ngày nhận nhà thì không còn đòn bẩy để gọi người sửa.",
      },
    ],
  },
  "nha-thau-xay-dung-quan-9": {
    desc: "Nhà thầu xây dựng Quận 9 phải quen cả hẻm Tăng Nhơn Phú và nội quy cổng Grand Park. Phép nộp theo TP Thủ Đức, không nộp như quận cũ.",
    alts: [
      "đội thi công trong hẻm nhà ống",
      "cổng khu đô thị chờ đăng ký xe",
      "sàn đang buộc thép",
      "nhà phố Phước Long lên tầng",
      "biên bản với ban quản lý",
    ],
    lead: "là người làm nhà trên địa bàn dân vẫn gọi Quận 9, với phép và kiểm tra của TP Thủ Đức. Chọn sai thường vì tưởng mọi ngõ ở đây giống nhau. Hẻm Tăng Nhơn Phú, đất Long Trường và cổng Vinhomes Grand Park là ba cách đưa vật tư khác nhau.",
    sections: [
      {
        id: "tong-quan",
        toc: "nhà thầu xây dựng quận 9 phải biết cổng nào",
        heading: "nhà thầu xây dựng quận 9 phải biết cổng nào",
        paragraphs: [
          "Nhà ống trong hẻm cần giờ đổ sàn, che chắn nhà liền kề và đường bơm bê tông. Đất nền Long Trường và Long Phước cần xem đường vào mùa mưa và cốt thoát nước mặt. Grand Park cần đăng ký bảo vệ, giờ thi công, lối phụ. Nhà thầu chỉ có kinh nghiệm hẻm tự do mà nhận căn trong khu sẽ để xe vật tư ngoài cổng.",
          "Phước Long xen nhà cũ và đất tách. Tăng Nhơn Phú sát nhà liền kề, biên bản nứt có sẵn phải chụp trước ngày đào. Không có ảnh thì vết cũ thành việc của đội mới.",
        ],
      },
      {
        id: "ky-thuat",
        toc: "Hồ sơ nhà thầu để lại",
        heading: "Hồ sơ nhà thầu để lại",
        paragraphs: [
          "Nhật ký tuần, ảnh thép, ảnh ống điện nước, biên bản ngâm khu ướt. Phép xây dựng ghi đúng đầu mối Thủ Đức. Hợp đồng một pháp nhân. Người giám sát có tên, không phải “mai anh qua”. Thiếu một trong các mục này thì chưa đủ để so với một báo giá rẻ hơn.",
          "Nội thất không đo gỗ khi nhà còn thô. Nhà thầu nhận kèm thiết kế nội thất quận 9 phải hẹn đo lại sau khi tường tô, nếu không tủ hụt vài phân. Trần và máy lạnh âm chốt trước khi đóng trần.",
          "Mặt tiền có phào thì làm một đoạn mẫu. Việc xây nhà tân cổ điển quận 9 trên nhà ống hẹp không bê nguyên mật độ hoa của một biệt thự sân vườn. Nhà thầu phải nói được chỗ nào giảm chỉ, chỗ nào giữ.",
        ],
      },
      {
        id: "phu-hop",
        toc: "Giao việc nào cho một đầu mối",
        heading: "Giao việc nào cho một đầu mối",
        paragraphs: [
          "Xây mới, nâng tầng khi đã đủ phép và đủ tải móng, hoặc sửa có đụng kết cấu: một nhà thầu. Việc lặt vặt không đụng dầm cột có thể tách. Không thuê một người “xin phép giúp”, một tổ móng, một tổ hoàn thiện mà không ai giữ nhật ký chung.",
          "Căn trong khu đô thị chỉ giao cho nhà thầu chịu làm việc với ban quản lý. Tiết kiệm được một chút đơn giá nhưng bị dừng xe là đắt hơn.",
        ],
      },
      {
        id: "quy-trinh",
        toc: "Thứ tự trước khi nhận cọc",
        heading: "Thứ tự trước khi nhận cọc",
        paragraphs: [
          "Xem một công trình đang làm trên địa bàn hoặc lân cận. Đối chiếu mã số thuế. Đọc phạm vi giá. Rồi mới chuyển cọc đúng tên công ty. Việt Dũng Phát thành lập năm 2014, văn phòng Kha Vạn Cân, nhận khảo sát các phường Quận 9 cũ theo lịch ngày làm việc.",
          "Sau khi đo đất mới có dự toán. Tạm ứng theo móng, thân, mái, hoàn thiện. Giữ 5–10% lúc bàn giao. Hotline 098.4444.504.",
        ],
      },
      {
        id: "chi-phi",
        toc: "So giá giữa hai nhà thầu",
        heading: "So giá giữa hai nhà thầu",
        paragraphs: [
          "Chỉ so khi cùng năm, cùng cách đo mét vuông, cùng danh mục thô hoặc trọn gói. Mốc 2026: phần thô khoảng 3.950.000đ/m², trọn gói khoảng 5.950.000đ/m². Bản một bên gồm bơm bê tông, bản kia chưa gồm, thì số thấp hơn chưa phải rẻ hơn.",
          "Phí đăng ký thi công trong khu đô thị, nếu có, ghi riêng. Đá mặt tiền, cửa và tủ bếp không gộp vào câu “đã gồm hoàn thiện” khi chưa có tên hãng hoặc chủng loại.",
        ],
      },
      {
        id: "sai-lam",
        toc: "Sai lầm khi chọn thầu",
        heading: "Sai lầm khi chọn thầu",
        paragraphs: [
          "Chọn người báo giá trong ngày qua điện thoại, chưa thấy đất. Tin Quận 9 vẫn xin phép như một quận. Đưa thợ vào Grand Park không khai báo. Ký với cá nhân, chuyển khoản cho công ty, hoặc ngược lại.",
          "Nhận đơn giá không ghi sàn nào được mời xem thép. Đến lúc nứt thì không còn ảnh. Và thanh lý hết tiền ngày bàn giao.",
        ],
      },
      {
        id: "luu-y",
        toc: "Buổi ra đất nên hỏi gì",
        heading: "Buổi ra đất nên hỏi gì",
        paragraphs: [
          "Hẻm rộng bao nhiêu, xe gì vào được, nhà liền kề có vết nứt không, khu này có ban quản lý không, phép nộp ở đâu. Năm câu này lọc được nhà thầu chỉ gửi bảng giá mẫu.",
          "Văn phòng xem hồ sơ: 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức. Công trường xem tại đất, không xem qua ảnh chụp lại từ điện thoại người khác.",
        ],
      },
    ],
    bridge: "Chọn người làm việc, không chọn câu báo giá gửi qua điện thoại khi chưa thấy cổng và chưa thấy hẻm.",
    beats: [
      "Nhà thầu xây dựng Quận 9 phải nói được xe vào bằng hẻm hay bằng cổng ban quản lý trước khi đưa đơn giá.",
      "Grand Park chỉ nên giao nhà thầu xây dựng Quận 9 nào đã đăng ký giờ làm và lối vận chuyển. Tiết kiệm đơn giá rồi bị chặn xe là đắt hơn.",
      "Tăng Nhơn Phú cần nhà thầu xây dựng Quận 9 chụp vết nứt nhà liền kề trước ngày đào. Không có ảnh thì vết cũ thành việc mới.",
      "Long Trường giao nhà thầu xây dựng Quận 9 sau khi đã xem đường vào ngày mưa và hướng nước chảy trên mặt đất.",
      "Nhật ký của nhà thầu xây dựng Quận 9 gồm ảnh thép, ảnh ống và biên bản ngâm khu ướt. Thiếu một mục thì chưa đủ để so với báo giá rẻ hơn.",
      "Phép do nhà thầu xây dựng Quận 9 nộp theo TP Thủ Đức. Hồ sơ còn ghi đầu mối quận cũ phải sửa trước khi đào.",
      "Nội thất đo lại sau khi tường tô. Nhà thầu xây dựng Quận 9 cắt tủ theo kích thước lúc nhà còn thô thì tủ hụt.",
      "Cọc cho nhà thầu xây dựng Quận 9 chuyển đúng pháp nhân trên hợp đồng, sau khi đã xem một công trình đang làm.",
      "Giữ 5–10% với nhà thầu xây dựng Quận 9 đến hết lỗi bàn giao. Trả sạch ngày nhận nhà thì phụ kiện thiếu không còn người gắn.",
      "Một nhà thầu xây dựng Quận 9 nhận cả móng lẫn hoàn thiện thì một nhật ký. Chia ba tổ không người giữ sổ là mất dấu bảo hành.",
    ],
    close: "Nhà thầu đáng chọn là người nói được cổng nào, hẻm nào, và phép nộp ở đầu mối nào trước khi đưa đơn giá.",
    office: "Văn phòng 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức. Hotline 098.4444.504.",
    faqs: [
      {
        q: "Nhà thầu xây dựng Quận 9 xin phép ở quận hay ở Thủ Đức?",
        a: "Nhà thầu xây dựng Quận 9 nộp phép theo TP Thủ Đức. Quận 9 là tên người dân còn dùng, không còn là đầu mối cấp phép.",
      },
      {
        q: "Thợ quen làm hẻm có vào Grand Park được không?",
        a: "Chỉ khi nhà thầu xây dựng Quận 9 đăng ký với ban quản lý về giờ làm, cổng và lối vận chuyển. Không khai báo thì vật tư có thể không qua cổng.",
      },
      {
        q: "Cần xem công trình nào trước khi cọc?",
        a: "Trước khi cọc cho nhà thầu xây dựng Quận 9, xem một công trình đang làm để thấy thép, mặt bằng và người giám sát. Nhà đã sơn kín không thay được buổi đó.",
      },
    ],
  },
  "thiet-ke-nha-pho-quan-9": {
    desc: "Thiết kế nhà phố Quận 9 gồm bản xin phép Thủ Đức và bản thi công. Mặt bằng, cầu thang và giếng trời chốt trước khi vẽ mặt đứng.",
    alts: [
      "mặt bằng tầng trệt và cầu thang",
      "giếng trời xuyên các tầng",
      "mặt đứng nhà phố hẹp",
      "mặt cắt thang và chiếu nghỉ",
      "bản vẽ xin phép trên bàn",
    ],
    lead: "là bộ hồ sơ để xây một nhà trên đất người ta vẫn gọi Quận 9, nộp phép theo TP Thủ Đức, và để thợ làm đúng từng tầng. Thiếu bản thi công, phối cảnh đẹp vẫn bị cột ăn phòng và cầu thang đụng dầm.",
    sections: [
      {
        id: "tong-quan",
        toc: "thiết kế nhà phố quận 9 gồm những bản nào",
        heading: "thiết kế nhà phố quận 9 gồm những bản nào",
        paragraphs: [
          "Một bộ đủ việc có bản đo hiện trạng, mặt bằng từng tầng, mặt đứng, mặt cắt cầu thang, và hồ sơ xin phép đúng đầu mối Thủ Đức. Phối cảnh 3D chỉ để duyệt hình, không thay mặt cắt. Nhiều nhà xây lệch cửa sổ giữa các tầng vì thợ chỉ cầm ảnh mặt tiền.",
          "Đất nở hậu hoặc thóp hậu phải đo đủ bốn cạnh. Vẽ một hình chữ nhật cho đẹp rồi phóng ra công trường, phòng trên lệch phòng dưới. Hẻm quyết định chỗ để xe và chỗ đổ rác, không phải chi tiết để tính sau.",
        ],
      },
      {
        id: "ky-thuat",
        toc: "Mặt bằng trước, mặt tiền sau",
        heading: "Mặt bằng trước, mặt tiền sau",
        paragraphs: [
          "Nhà phố khoảng 5 mét mặt tiền cần giếng trời và cầu thang ngay trong mặt bằng đầu. Cắt giếng để thêm một phòng tối là mét vuông không ở được. Chiếu nghỉ quá ngắn, bậc quá cao, ở vài tháng sẽ muốn đục. Những kích thước này chốt trước khi vẽ ô cửa cho đối xứng.",
          "Ban công và tum đối chiếu chỉ giới đang áp dụng, không copy nhà bên. Nhà bên có thể đang sai. Khoảng lùi tính cả vỉa hè. Bản vẽ ghi rõ ô nào được đua, ô nào phải lùi.",
          "Tầng trệt nên quyết sớm: để xe, một phòng cho thuê, hay bếp thông ra sân sau. Ba phương án là ba hệ dầm. Sửa sau khi kết cấu đã duyệt là làm lại một phần hồ sơ. Nếu đất rộng hơn một nhà ống và chủ muốn sân, ngôn ngữ chuyển sang biệt thự thì nên xem thi công biệt thự quận 9 như một việc khác, không phóng to mặt bằng nhà phố.",
        ],
      },
      {
        id: "phu-hop",
        toc: "Khi nào thiết kế mới, khi nào chỉ cải tạo",
        heading: "Khi nào thiết kế mới, khi nào chỉ cải tạo",
        paragraphs: [
          "Đất trống hoặc nhà xuống cấp đến mức không giữ kết cấu thì thiết kế xây mới. Nhà còn khung tốt, chỉ nứt, thấm, tối hoặc cần thêm một tầng, thì lập hồ sơ cải tạo. Cải tạo nhà quận 9 vẫn phải xem phép và tải móng. Có phép thêm tầng mà móng không chịu, hoặc móng chịu mà phép không cho, thì dừng ở khảo sát.",
          "Chưa có sổ hoặc chưa rõ chỉ giới thì có thể phác thảo, chưa nên khóa hồ sơ nộp. Khóa sớm rồi đất bị điều chỉnh lộ giới là vẽ lại.",
        ],
      },
      {
        id: "quy-trinh",
        toc: "Các buổi làm việc",
        heading: "Các buổi làm việc",
        paragraphs: [
          "Buổi một: đo đất, hẻm, hướng và nghe nhà sẽ ở mấy người, có cho thuê không. Buổi hai: mặt bằng, chưa cần màu sơn. Buổi ba: mặt đứng và vật liệu mặt tiền. Buổi bốn: hồ sơ kỹ thuật để xin phép và để thi công. Việt Dũng Phát thành lập năm 2014, nhận việc này tại văn phòng Kha Vạn Cân hoặc tại đất.",
          "Bản vẽ bàn giao gồm file và bản in đúng bộ đã nộp. Giữ một bộ tại nhà. Thợ trên công trường không nên làm theo ảnh chụp màn hình bị cắt mất kích thước.",
        ],
      },
      {
        id: "chi-phi",
        toc: "Tiền thiết kế và tiền xây",
        heading: "Tiền thiết kế và tiền xây",
        paragraphs: [
          "Tiền thiết kế tính theo gói hoặc theo mét vuông sàn, tách khỏi đơn giá xây. Mốc xây năm 2026, phần thô khoảng 3.950.000đ/m² và trọn gói khoảng 5.950.000đ/m², chỉ dùng sau khi hồ sơ đã chốt số tầng và móng. Vẽ xong mới xin giá thi công thì đơn giá bám đúng nhà, đỡ cãi vì phát sinh phòng.",
          "Phí hồ sơ và lệ phí nộp phép không gộp vào tiền vẽ nếu hợp đồng không ghi. Hỏi rõ trước. Một bộ rẻ mà chỉ có phối cảnh, không có mặt cắt và không có bản xin phép, là chưa đủ để xây.",
        ],
      },
      {
        id: "sai-lam",
        toc: "Sai ngay từ bản vẽ",
        heading: "Sai ngay từ bản vẽ",
        paragraphs: [
          "Duyệt mặt tiền trước, ép mặt bằng chạy theo ô cửa. Cầu thang và giếng trời bị dồn vào góc không đi được. Vẽ nhà chữ nhật trên đất méo. Quên ghi cao độ sàn trệt so với mặt đường đang chạy, mùa mưa nước vào.",
          "Dùng hồ sơ xin phép của một căn khác, đổi mỗi tên đường. Thủ Đức đối chiếu chỉ giới từng thửa. Và đưa thợ thi công khi gia chủ chỉ duyệt ảnh 3D, chưa ký mặt bằng.",
        ],
      },
      {
        id: "luu-y",
        toc: "Mang gì tới buổi đo",
        heading: "Mang gì tới buổi đo",
        paragraphs: [
          "Sổ hoặc ảnh sổ, kích thước nếu đã đo sơ, và danh sách người ở: ông bà, con, chỗ làm việc tại nhà, chỗ để xe. Thiết kế nhà phố đúng việc khi những nhu cầu này có mặt trước lúc vẽ, không phải lúc đã đổ sàn một.",
          "Hotline 098.4444.504. Văn phòng 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức. Đất trong khu có ban quản lý thì mang thêm nội quy về giờ thi công và khoảng lùi, để bản vẽ không vẽ một ban công bị cấm.",
        ],
      },
    ],
    bridge: "Phối cảnh để duyệt hình. Mặt bằng, mặt cắt và hồ sơ phép mới là bản mang ra công trường.",
    beats: [
      "Thiết kế nhà phố Quận 9 bắt đầu bằng bốn cạnh đất. Đất nở hậu mà vẽ chữ nhật thì phòng trên lệch phòng dưới.",
      "Cầu thang và giếng trời của thiết kế nhà phố Quận 9 chốt trong mặt bằng đầu, trước khi vẽ ô cửa cho đối xứng.",
      "Chỉ giới ban công trong thiết kế nhà phố Quận 9 lấy theo quy định đang áp, không copy nhà bên đang đua ô văng.",
      "Tầng trệt trên bản thiết kế nhà phố Quận 9 phải ghi để xe, cho thuê hay bếp thông. Ba việc là ba cách bố trí dầm.",
      "Hồ sơ thiết kế nhà phố Quận 9 nộp theo TP Thủ Đức. Bộ photo từ một căn khác, chỉ đổi tên đường, dễ bị trả.",
      "Cao độ sàn trệt trong thiết kế nhà phố Quận 9 so với mặt đường đang chạy. Đường đã nâng mà bản vẽ cũ thì nước vào nhà.",
      "Tiền thiết kế nhà phố Quận 9 tách khỏi đơn giá xây. Bộ chỉ có ảnh 3D, không có mặt cắt, là chưa đủ để thuê thợ.",
      "Bản thi công thiết kế nhà phố Quận 9 để tại nhà một bộ in. Thợ không làm theo ảnh chụp màn hình bị cắt kích thước.",
      "Nhà còn khung tốt thì chưa vội thiết kế nhà phố Quận 9 theo kiểu xây mới. Xem phép và móng trước, có khi chỉ là hồ sơ cải tạo.",
      "Nội quy khu đô thị đưa cho người thiết kế nhà phố Quận 9 ngay buổi đo, để ban công và giờ thi công không vẽ vượt quy định cổng.",
    ],
    close: "Bản vẽ đáng xây là bản đo đúng thửa, chốt được thang và giếng trời, và nộp đúng đầu mối phép của Thủ Đức.",
    office: "Văn phòng 942/2/7 Kha Vạn Cân, Trường Thọ, Thủ Đức. Hotline 098.4444.504.",
    faqs: [
      {
        q: "Chỉ cần phối cảnh 3D đã xây được nhà phố Quận 9 chưa?",
        a: "Chưa. Thiết kế nhà phố Quận 9 cần mặt bằng, mặt cắt cầu thang và hồ sơ xin phép theo TP Thủ Đức. Ảnh 3D chỉ để duyệt hình mặt tiền.",
      },
      {
        q: "Đất méo có vẽ hình chữ nhật cho dễ không?",
        a: "Không. Thiết kế nhà phố Quận 9 phải đo đủ bốn cạnh. Vẽ chữ nhật trên đất nở hậu hoặc thóp hậu thì phòng trên lệch phòng dưới khi ra công trường.",
      },
      {
        q: "Tiền thiết kế có nằm trong đơn giá xây mét vuông không?",
        a: "Tách riêng khỏi tiền thiết kế nhà phố Quận 9. Đơn giá phần thô hoặc trọn gói là tiền thi công. Lệ phí phép ghi thành khoản khác nếu chưa nằm trong hợp đồng thiết kế.",
      },
    ],
  },
};

export function indexedMeta(item) {
  const spec = ARTICLES[item?.slug];
  if (!spec) return null;
  return { title: spec.title, desc: spec.desc, faqs: spec.faqs, image: mediaPack(item.slug).cover };
}

export function indexedHtml(item) {
  const spec = ARTICLES[item?.slug];
  if (!spec) return null;
  return render(item, spec);
}
