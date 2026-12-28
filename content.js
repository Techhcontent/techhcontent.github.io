// Tự sinh từ file Excel Tong hop kich ban PG.xlsx. {op} = câu chào theo vùng, {shop} = tên shop.
window.REGIONS={"BB": {"name": "Miền Bắc", "op": ["Cả nhà ơi", "Mọi người ơi"]}, "MTTN": {"name": "Miền Trung", "op": ["Cả nhà ơi", "Bà con ơi"]}, "HCM": {"name": "Miền Đông, HCM", "op": ["Mấy bà ơi", "Ê mọi người"]}, "MT": {"name": "Miền MEKONG", "op": ["Bà con ơi", "Mấy bạn ơi"]}};
window.LINKS={"BB": "https://drive.google.com/drive/folders/1BDoACaBcuK5Qt9RZjD6Ea2MESot5ANIH", "MTTN": "https://drive.google.com/drive/folders/1P0jnesaFPuuJf2qbAqgzCsVUu7MZY46o", "HCM": "https://drive.google.com/drive/folders/1L9nfW2QcIHsDP61XOG4a6tNwzAqhXodN", "MT": "https://drive.google.com/drive/folders/1ekiIHdciflYF6GhnOvd4iGzBQtlv2MwM"};
window.CATS={"A": "A. Ngoại quan – Thiết kế", "B": "B. Camera – Chụp ảnh", "C": "C. Hệ điều hành – Hiệu năng", "D": "D. Thương hiệu – TVC"};
window.REVEAL={"bian": {"label": "Bí ẩn", "rule": "Chưa gọi tên máy. Chỉ gọi là \"em mới\", \"máy mới nhà OPPO\" hoặc \"bé mèo xanh\".", "tags": "#OPPO #dienthoaimoi #honghot #congnghe"}, "helo": {"label": "Hé lộ", "rule": "Được nói \"Reno mới\", chưa nói số đời.", "tags": "#OPPO #OPPOReno #dienthoaimoi #honghot"}, "goiten": {"label": "Gọi tên", "rule": "Được gọi \"OPPO Reno17\" và nói \"sắp có mặt tại Việt Nam\", không nói ngày.", "tags": "#OPPO #OPPOReno17 #honghot"}};
window.RULES=["Đây là video hóng từ Trung Quốc: luôn nói \"bên Trung Quốc\", không nói máy đã có ở Việt Nam.", "Không nói giá, ngày mở bán, quà tặng hay đặt cọc.", "Không nhắc bản Pro.", "Không nói thông số (inch, số MP, pin, chống nước…).", "Không so sánh hay chê hãng khác.", "Tắt âm gốc của clip (có tiếng Trung). Không phóng to hay giải thích chữ Trung trên màn hình máy."];
window.POSTS=[
{
"id": 1,
"date": "15/12",
"dow": "T3",
"gd": "GĐ1 · Ngoại quan",
"pillar": "Teaser",
"angle": "Đoán máy qua 1 góc nhỏ",
"reveal": "bian",
"cats": [
"A",
"D"
],
"music": "hồi hộp, bí ẩn",
"avoid": [
"reno"
],
"hooks": [
{
"say": "{op}, bên Trung Quốc đang rần rần một em điện thoại mới nè mọi người hóng hớt cùng mình nha.",
"text": "Hóng từ Trung Quốc 👀"
},
{
"say": "{op}, nhìn mấy góc nhỏ này thôi, bạn có đoán ra được siêu phẩm nào sắp ra mắt không?.",
"text": "Đoán máy qua 3 gợi ý"
},
{
"say": "Shop mới hóng được mấy hình này từ Trung Quốc, coi xong là muốn trải nghiệm liền.",
"text": "Em này là ai vậy ta? 🤔"
},
{
"say": "{op}, cho bạn ba gợi ý, đoán thử em điện thoại này là dòng nào nha.",
"text": "3 gợi ý – 1 đáp án"
}
],
"beats": [
{
"need": [
[
"camera"
],
[
"can"
]
],
"say": [
"Gợi ý thứ nhất: cụm camera nè, nhìn lạ không?",
"Đầu tiên là cụm camera, nhìn kỹ nha."
],
"text": [
"Gợi ý 1: cụm camera",
"Gợi ý 1 👀"
],
"act": "chỉ tay vào cụm camera"
},
{
"need": [
[
"meo",
"can"
],
[
"meo"
]
],
"say": [
"Gợi ý thứ hai: mặt lưng có một chi tiết rất đặc biệt, thấy chưa?",
"Gợi ý hai: nhìn kỹ mặt lưng, có một chi tiết dễ thương lắm nè."
],
"text": [
"Gợi ý 2: nhìn kỹ mặt lưng",
"Gợi ý 2: thấy gì chưa?"
],
"act": "nheo mắt, chỉ vào mặt lưng"
},
{
"need": [
[
"xanh",
"camtay"
]
],
"say": [
"Gợi ý cuối: màu xanh này, cầm lên tay là mê.",
"Và gợi ý cuối cùng là màu xanh rất riêng này."
],
"text": [
"Gợi ý 3: màu xanh này",
"Gợi ý 3 💙"
],
"act": "làm mặt thích thú"
}
],
"ctas": [
{
"say": "Đoán được thì comment liền nha, shop ghim bạn đoán đúng đầu tiên!",
"text": "Comment tên máy bạn đoán 👇"
},
{
"say": "Bạn đoán là dòng máy gì nè? Comment đi, mai shop bật mí thêm một gợi ý.",
"text": "Mai có thêm gợi ý nha"
},
{
"say": "Comment dòng máy bạn đang đoán và bấm theo dõi để biết đáp án nha.",
"text": "Theo dõi để biết đáp án"
}
],
"shots": [
"Quay tay kéo một tấm khăn đang che trên mặt quầy",
"Quay tay gõ nhẹ 2 cái lên mặt quầy rồi đưa ngón tay lên làm dấu \"suỵt\"",
"Lia chậm từ cửa shop vào quầy trưng bày"
],
"captions": [
"{shop} vừa hóng được em này từ Trung Quốc 👀 Đoán thử là máy gì nè!",
"3 gợi ý về chiếc điện thoại mới đang được bàn tán. Bạn đoán ra chưa? – {shop}",
"Ai đoán đúng em này là ai thì đúng là dân công nghệ 😎 | {shop}"
],
"pins": [
"Shop bật mí dần trong mấy ngày tới, nhớ theo dõi nha!",
"Bạn đoán là máy gì? Đoán đúng shop ghim lên đầu nè 👇"
],
"note": "Hôm nay chưa được nói tên máy. Web đã bỏ các clip thấy rõ chữ Reno hoặc số 17."
},
{
"id": 2,
"date": "15/12",
"dow": "T3",
"gd": "GĐ1 · Ngoại quan",
"pillar": "Bàn tán",
"angle": "Đặt tên cho màu xanh",
"reveal": "bian",
"cats": [
"A",
"D"
],
"music": "nhẹ nhàng, tươi sáng",
"avoid": [
"reno"
],
"hooks": [
{
"say": "{op}, màu xanh này độc đáo quá, đặt tên giúp shop với!",
"text": "Màu \"xanh\" này độc đáo quá 💙"
},
{
"say": "{op}, màu xanh này gọi là xanh dương gì ta?.",
"text": "Gọi là xanh dương gì nhỉ 😤"
},
{
"say": "Ai đặt tên màu giỏi vô đây giúp shop với, màu này là màu gì vậy ta?",
"text": "Màu này tên gì vậy ta?"
},
{
"say": "{op}, mấy video bên Trung Quốc toàn khoe màu xanh này, nhìn mê ghê.",
"text": "Màu xanh đang được khoe khắp nơi 💙"
}
],
"beats": [
{
"need": [
[
"xanh",
"camtay"
]
],
"say": [
"Cầm trên tay thì nó xanh nhạt nhẹ nhàng vầy nè.",
"Nhìn bình thường thì xanh nhạt, dịu mắt."
],
"text": [
"Cầm lên: xanh nhạt",
"Nhìn thường: dịu mắt"
],
"act": "đưa tay như đang cầm máy"
},
{
"need": [
[
"xanh",
"canh"
],
[
"xanh",
"camtay"
]
],
"say": [
"Nghiêng qua một chút là thấy ánh màu khác liền.",
"Đổi góc nhìn là màu cũng đổi theo luôn."
],
"text": [
"Nghiêng nhẹ: đổi ánh",
"Đổi góc: đổi màu"
],
"act": "nghiêng đầu theo clip"
},
{
"need": [
[
"xanh",
"can"
],
[
"xanh",
"anhsang"
]
],
"say": [
"Lại gần thì thấy lấp lánh nữa, xinh xỉu.",
"Nhìn gần còn có lấp lánh lung linh nữa nè."
],
"text": [
"Lại gần: lấp lánh ✨",
"Nhìn gần ✨"
],
"act": "ghé sát camera"
}
],
"ctas": [
{
"say": "Xanh băng, xanh bạc hà hay xanh mèo? Bạn đặt tên gì thì comment liền nha!",
"text": "Xanh băng? Xanh bạc hà? Xanh mèo?"
},
{
"say": "Tên nào hay nhất shop ghim lên đầu luôn, comment đi!",
"text": "Tên hay nhất được ghim 📌"
},
{
"say": "Bạn đặt tên màu xanh này là gì? Để lại bình luận cho shop nha.",
"text": "Bạn đặt tên màu xanh này là gì? 👇"
}
],
"shots": [
"Quay tay cầm một món đồ màu xanh có sẵn trong shop (ốp lưng, túi, ly…) đưa lên trước camera",
"Lia chậm qua góc shop có đồ màu xanh",
"Quay tay viết chữ \"Màu này tên gì?\" lên tờ giấy note"
],
"captions": [
"Màu xanh này mà gọi là xanh dương thì phí quá 😤 Đặt tên giúp {shop} với!",
"Hóng từ Trung Quốc: màu xanh nhìn là mê 💙 Bạn đặt tên gì? – {shop}",
"{shop} cần một cái tên thật xịn cho màu này. Comment liền!"
],
"pins": [
"Tên hay nhất shop ghim lên đầu nha 📌",
"Xanh băng, xanh bạc hà hay xanh mèo? Bạn chọn đi 👇"
],
"note": "Chưa gọi tên máy. Không nói màu này có bán ở Việt Nam hay không."
},
{
"id": 3,
"date": "16/12",
"dow": "T4",
"gd": "GĐ1 · Ngoại quan",
"pillar": "Soi kỹ",
"angle": "Chi tiết mèo 3D trốn trên máy",
"reveal": "bian",
"cats": [
"A",
"D"
],
"music": "dễ thương, vui tai",
"avoid": [
"reno"
],
"hooks": [
{
"say": "{op}, nhìn kỹ mặt lưng nè, có một bé mèo đang trốn ở  đây.",
"text": "Có bé mèo đang trốn 🐱"
},
{
"say": "Hội mê mèo vô đây, chiếc điện thoại này sinh ra cho mấy bạn luôn.",
"text": "Hội mê mèo vô đây!"
},
{
"say": "{op}, fan công nghệ đang mê chi tiết này lắm, thấy chưa?",
"text": "Chi tiết đang gây sốt 👀"
}
],
"beats": [
{
"need": [
[
"meo",
"camtay"
],
[
"meo"
]
],
"say": [
"Đường viền hình con mèo nằm ngay mặt lưng luôn.",
"Thấy hình con mèo trên lưng máy chưa?"
],
"text": [
"Thấy bé mèo chưa? 🐱",
"Mèo nằm trên lưng máy"
],
"act": "vẽ hình tai mèo bằng tay"
},
{
"need": [
[
"meo",
"can"
]
],
"say": [
"Nhìn gần thì nó nổi lên như 3D, có cả lấp lánh.",
"Lại gần mới thấy nó nổi khối, lấp lánh li ti."
],
"text": [
"Nổi 3D + lấp lánh ✨",
"Nhìn gần mới thấy"
],
"act": "ghé sát camera"
},
{
"need": [
[
"meo",
"anhsang"
],
[
"meo",
"dethuong"
]
],
"say": [
"Mấy video bên đó còn làm bé mèo phát sáng nữa, cute xỉu.",
"Các bạn nghĩ xem tại sao lại là mèo?"
],
"text": [
"Cute xỉu 😻",
"Bé mèo sống dậy luôn"
],
"act": "ôm má làm mặt cute"
}
],
"ctas": [
{
"say": "Team mèo hay team cún? Điểm danh dưới comment nha!",
"text": "Team mèo 🐱 hay team cún 🐶?"
},
{
"say": "Nhà bạn có nuôi mèo không? Khoe tên boss đi!",
"text": "Khoe tên boss nhà bạn 👇"
},
{
"say": "Chi tiết mèo này bạn thấy cute hay hơi trẻ con? Comment cho shop biết nha.",
"text": "Cute hay trẻ con?"
}
],
"shots": [
"Quay tay vuốt nhẹ lên mặt quầy như đang vuốt mèo",
"Nếu shop có thú bông mèo: quay cận 2 giây",
"Quay tay vẽ hình đầu mèo lên tờ giấy note"
],
"captions": [
"Nhìn kỹ đi, có bé mèo đang trốn trên lưng máy 🐱 – {shop}",
"Hội mê mèo điểm danh! Chi tiết này đang gây sốt bên Trung Quốc 😻 | {shop}",
"{shop} soi kỹ giùm bạn: mặt lưng có gì đặc biệt nè 👀"
],
"pins": [
"Team mèo hay team cún? Điểm danh nha 🐱🐶",
"Khoe tên boss nhà bạn đi, shop đọc hết á!"
],
"note": "Chưa gọi tên máy. Clip hoạt hình hay ánh sáng là video quảng cáo bên Trung Quốc: chỉ nói \"video bên đó\", không nói đó là tính năng của máy."
},
{
"id": 4,
"date": "17/12",
"dow": "T5",
"gd": "GĐ1 · Ngoại quan",
"pillar": "Bàn tán",
"angle": "3 màu – 3 tính cách",
"reveal": "bian",
"cats": [
"A",
"D"
],
"music": "vui, nhịp nhanh",
"avoid": [
"reno"
],
"hooks": [
{
"say": "{op}, nghe nói chọn màu điện thoại là biết tính cách luôn á.",
"text": "Chọn màu = lộ tính cách 😆"
},
{
"say": "Hóng từ Trung Quốc: em này có mấy màu lận, bạn thuộc team nào?",
"text": "Bạn thuộc team màu nào?"
},
{
"say": "{op}, mỗi màu một tính cách, xem bạn là ai nè.",
"text": "Mỗi màu 1 tính cách"
}
],
"beats": [
{
"need": [
[
"trang"
],
[
"nhieumau"
]
],
"say": [
"Team màu sáng: nhẹ nhàng, thanh lịch, ít nói mà tinh tế.",
"Chọn màu sáng chắc là người nhẹ nhàng, chỉn chu."
],
"text": [
"Màu sáng: thanh lịch",
"Team sáng màu ✨"
],
"act": "làm dáng thanh lịch"
},
{
"need": [
[
"nhieumau"
],
[
"xanh",
"camtay"
]
],
"say": [
"Còn ai thích hết mấy màu mà vẫn phân vân thì chắc là người khó chọn rồi đó.",
"Ai thích hết mấy màu thì đúng là người tham lam đáng yêu."
],
"text": [
"Thích hết, khó chọn 😅",
"Thích hết thì sao?"
],
"act": "lắc đầu phân vân"
},
{
"need": [
[
"xanh",
"meo"
]
],
"say": [
"Còn màu xanh này: tò mò, mê khám phá, lại là màu xuất hiện nhiều nhất trong mấy video shop hóng được.",
"Và màu xanh: người thích phiêu lưu, năng động, hay đi đầu xu hướng."
],
"text": [
"Màu xanh: tò mò, mê khám phá 💙",
"Team xanh: đi đầu xu hướng"
],
"act": "chỉ tay vào clip, gật đầu"
}
],
"ctas": [
{
"say": "Bạn chọn màu nào? Comment liền nha!",
"text": "Bạn chọn màu nào? 👇"
},
{
"say": "Comment màu của bạn, shop đoán tính cách cho!",
"text": "Comment màu – shop đoán tính cách"
},
{
"say": "Tag đứa bạn hợp với màu xanh này vô đây nè.",
"text": "Tag bạn hợp màu xanh"
}
],
"shots": [
"Quay 3 món đồ khác màu trên quầy (ly, sổ, ốp…), tay chỉ lần lượt",
"Quay tay xòe 3 tờ giấy note 3 màu",
"Lia chậm qua kệ phụ kiện nhiều màu trong shop"
],
"captions": [
"Chọn màu điện thoại là lộ tính cách luôn 😆 Bạn team nào? – {shop}",
"Hóng từ Trung Quốc: em này có mấy màu, bạn chọn màu nào? | {shop}",
"{shop} đoán tính cách qua màu điện thoại, comment thử đi!"
],
"pins": [
"Comment màu bạn chọn, shop đoán tính cách cho 👇",
"Team xanh điểm danh 💙"
],
"note": "Chưa gọi tên máy. Chưa rõ màu nào bán tại Việt Nam: chỉ nói \"bên Trung Quốc có\", không hứa màu."
},
{
"id": 5,
"date": "18/12",
"dow": "T6",
"gd": "GĐ1 · Ngoại quan",
"pillar": "Teaser",
"angle": "Lộ diện chữ đầu tiên",
"reveal": "helo",
"cats": [
"A",
"B"
],
"music": "hồi hộp, rồi bùng lên ở cuối",
"hooks": [
{
"say": "{op}, mấy hôm nay shop nhá hoài, thôi hôm nay lộ luôn một chữ nè.",
"text": "Thôi lộ luôn 1 chữ nè…"
},
{
"say": "{op}, ai đoán là dòng Reno 17 thì vô đây nhận kết quả nè.",
"text": "Ai đoán Reno vô đây!"
},
{
"say": "Hóng từ Trung Quốc tiếp nè, hôm nay có manh mối lớn luôn.",
"text": "Manh mối lớn nhất 👀"
}
],
"beats": [
{
"need": [
[
"xanh",
"meo"
]
],
"say": [
"Nhìn lại em quen thuộc mấy hôm nay nè.",
"Vẫn là em màu xanh có bé mèo trên lưng."
],
"text": [
"Vẫn là em này 💙",
"Nhớ em này không?"
],
"act": "chỉ tay vào clip"
},
{
"need": [
[
"camera",
"can"
]
],
"say": [
"Giờ nhìn kỹ cụm camera, có một dòng chữ nhỏ xíu.",
"Zoom vô cụm camera đi, thấy dòng chữ nhỏ chưa?"
],
"text": [
"Nhìn kỹ dòng chữ nhỏ…",
"Thấy chữ gì chưa?"
],
"act": "ghé sát camera, nheo mắt"
},
{
"need": [
[
"xanh",
"camtay"
]
],
"say": [
"Đúng rồi đó, là Reno mới của OPPO!",
"Chính xác, đây là Reno mới nhà OPPO nè."
],
"text": [
"Reno mới nhà OPPO ✨",
"Là Reno mới!"
],
"act": "vỗ tay, cười"
}
],
"ctas": [
{
"say": "Bạn từng dùng Reno đời nào rồi? Comment cho shop biết nha.",
"text": "Bạn từng dùng Reno nào?"
},
{
"say": "Đoán thử Reno mới này là đời số mấy? Comment đi!",
"text": "Đoán số đời nha 👇"
},
{
"say": "Theo dõi shop, mấy hôm tới bật mí tiếp nha.",
"text": "Theo dõi để hóng tiếp"
}
],
"shots": [
"Quay tay kéo tấm khăn khỏi mặt quầy",
"Quay tay lật tờ giấy note có chữ \"RENO\" viết tay",
"Lia chậm từ cửa vào quầy trưng bày OPPO"
],
"captions": [
"Thôi lộ luôn: là Reno mới nhà OPPO nè ✨ – {shop}",
"Manh mối lớn nhất đây rồi 👀 Bạn từng dùng Reno nào? | {shop}",
"{shop} hóng tiếp từ Trung Quốc: Reno mới đây rồi!"
],
"pins": [
"Bạn đoán đây là Reno đời số mấy? 👇",
"Từng dùng Reno nào thì điểm danh nha!"
],
"note": "Từ hôm nay được nói \"Reno mới\", chưa nói số đời. Web đã bỏ các clip thấy rõ chữ Reno17 hoặc số 17."
},
{
"id": 6,
"date": "19/12",
"dow": "T7",
"gd": "GĐ1 · Ngoại quan",
"pillar": "Soi kỹ",
"angle": "Màn to mà cầm vẫn gọn",
"reveal": "helo",
"cats": [
"A",
"C"
],
"music": "nhẹ nhàng, tươi",
"hooks": [
{
"say": "{op}, màn hình nét mà cầm một tay vẫn gọn thì có ai mê không?",
"text": "Màn hình nét mà cầm vẫn gọn?"
},
{
"say": "Ai tay nhỏ mà thích máy màn to thì coi cái này nè.",
"text": "Hội tay nhỏ vô đây"
},
{
"say": "{op}, coi người ta cầm Reno mới bên Trung Quốc nè.",
"text": "Cầm lên tay trông sao?"
}
],
"beats": [
{
"need": [
[
"xanh",
"camtay"
]
],
"say": [
"Cầm một tay nhìn vừa vặn ghê.",
"Nằm gọn trong lòng bàn tay luôn nè."
],
"text": [
"Vừa tay ✋",
"Cầm một tay vẫn gọn"
],
"act": "giơ tay làm động tác cầm máy"
},
{
"need": [
[
"canh"
],
[
"xanh",
"can"
]
],
"say": [
"Nhìn cạnh máy nè, mỏng gọn ghê.",
"Xoay ngang ra là thấy cạnh máy thanh ghê."
],
"text": [
"Cạnh máy thanh gọn",
"Nhìn cạnh nè 👀"
],
"act": "đưa ngón tay vuốt dọc như cạnh máy"
},
{
"need": [
[
"xanh",
"camtay"
]
],
"say": [
"Bỏ túi áo hay cầm đi chơi đều hợp.",
"Đi chơi, chụp hình, cầm cả ngày cũng nhẹ nhàng."
],
"text": [
"Vừa tay – vừa túi – vừa khung selfie",
"Đi chơi cầm cả ngày"
],
"act": "cười, gật đầu"
}
],
"ctas": [
{
"say": "Bạn thích máy to hay máy nhỏ gọn? Comment nha!",
"text": "Máy to hay nhỏ gọn? 👇"
},
{
"say": "Tay bạn to hay nhỏ? Cầm máy kiểu nào cho đỡ mỏi?",
"text": "Bạn cầm máy kiểu nào?"
},
{
"say": "Tag đứa bạn hay than máy nặng tay vô đây.",
"text": "Tag bạn hay than máy nặng"
}
],
"shots": [
"Quay bàn tay bạn xòe ra rồi nắm lại trước camera",
"Quay tay bỏ một món đồ vào túi áo đồng phục",
"Quay góc quầy, tay đặt nhẹ lên mặt kính"
],
"captions": [
"Màn to mà cầm một tay vẫn gọn, ai mê thì vô đây ✋ – {shop}",
"Hội tay nhỏ thích máy màn to điểm danh! | {shop}",
"{shop} hóng từ Trung Quốc: Reno mới cầm lên tay trông vầy nè"
],
"pins": [
"Bạn thích máy to hay nhỏ gọn? 👇",
"Tag bạn hay than máy nặng vô đây nha!"
],
"note": "Không nói số inch, độ dày hay cân nặng khi brand chưa công bố."
},
{
"id": 7,
"date": "19/12",
"dow": "T7",
"gd": "GĐ1 · Ngoại quan",
"pillar": "Trend & dịp lễ",
"angle": "Điều ước Noel màu xanh",
"reveal": "helo",
"cats": [
"A",
"D"
],
"music": "nhạc Giáng sinh đang thịnh hành",
"hooks": [
{
"say": "{op}, Noel năm nay điều ước của shop là… một chiếc máy màu xanh.",
"text": "Điều ước Noel của shop 🎄"
},
{
"say": "Viết điều ước Noel đi, của mình là em này nè.",
"text": "Điều ước Noel: em này 💙"
},
{
"say": "{op}, Giáng sinh tới rồi, ai đang ước có máy mới giống shop không?",
"text": "Ai đang ước máy mới?"
}
],
"beats": [
{
"need": [
[
"xanh",
"camtay"
],
[
"hop"
]
],
"say": [
"Màu xanh như tuyết mùa đông nè.",
"Màu này mà đi chơi Noel thì hợp ghê."
],
"text": [
"Xanh như tuyết ❄️",
"Hợp mùa Noel ghê"
],
"act": "làm động tác tuyết rơi bằng tay"
},
{
"need": [
[
"dethuong"
],
[
"anhsang"
]
],
"say": [
"Có cả bé mèo dễ thương làm bạn nữa.",
"Lấp lánh y như đèn cây thông."
],
"text": [
"Có bé mèo làm bạn 🐱",
"Lấp lánh như đèn thông ✨"
],
"act": "chắp tay ước"
},
{
"need": [
[
"xanh",
"meo"
]
],
"say": [
"Ông già Noel nghe thấy thì gửi về shop sớm sớm nha!",
"Mong ông già Noel đọc được điều ước này."
],
"text": [
"Ông già Noel ơi 🎅",
"Mong điều ước thành thật"
],
"act": "nháy mắt"
}
],
"ctas": [
{
"say": "Tag người bạn muốn gửi điều ước này nha!",
"text": "Tag người bạn muốn gửi 🎁"
},
{
"say": "Điều ước Noel của bạn là gì? Comment đi.",
"text": "Điều ước Noel của bạn?"
},
{
"say": "Ai cũng ước giống shop thì thả tim nha.",
"text": "Ước giống shop thì thả tim ❤️"
}
],
"shots": [
"Quay tay treo một quả châu Noel lên cây thông của shop",
"Quay tay viết \"Điều ước Noel\" lên tấm thiệp",
"Lia qua góc shop trang trí Giáng sinh"
],
"captions": [
"Điều ước Noel năm nay của {shop}: một em màu xanh 💙🎄",
"Noel tới rồi, bạn ước gì? Shop ước em này nè | {shop}",
"Ông già Noel ơi, gửi em này về {shop} sớm nha 🎅"
],
"pins": [
"Điều ước Noel của bạn là gì? 🎄",
"Tag người bạn muốn gửi điều ước này nha!"
],
"note": "Máy chưa bán trước Noel: không hứa có hàng, không nói ngày."
},
{
"id": 8,
"date": "20/12",
"dow": "CN",
"gd": "GĐ1 · Ngoại quan",
"pillar": "Bàn tán",
"angle": "Sen yêu mèo: đi đâu cũng có hoàng thượng",
"reveal": "helo",
"cats": [
"A",
"D"
],
"music": "dễ thương, ấm áp",
"hooks": [
{
"say": "{op}, điện thoại có hình mèo: fan yêu mèo có nhớ boss cưng ở nhà?",
"text": "Đi làm mà nhớ boss 🥺"
},
{
"say": "{op}, điện thoại có mèo, đi đâu cũng có hoàng thượng theo cùng nè.",
"text": "Đi đâu cũng có hoàng thượng 👑🐱"
},
{
"say": "Ai đi làm cả ngày mà cứ mở hình hoàng thượng ra coi thì vô đây.",
"text": "Hội sen nhớ hoàng thượng"
}
],
"beats": [
{
"need": [
[
"meo",
"camtay"
],
[
"meo"
]
],
"say": [
"Mặt lưng có hẳn một bé mèo nằm đây nè.",
"Lật máy lại là thấy hoàng thượng liền."
],
"text": [
"Có bé mèo trên lưng máy",
"Lật lại là thấy mèo 🐱"
],
"act": "vuốt nhẹ như đang vuốt mèo"
},
{
"need": [
[
"meo",
"dethuong"
],
[
"anhsang"
],
[
"meo",
"can"
]
],
"say": [
"Nhìn cưng y chang hoàng thượng ở nhà lúc đang ngủ.",
"Cầm lên là nhớ cái mặt boss ở nhà liền."
],
"text": [
"Cưng y chang hoàng thượng 😻",
"Nhớ boss ghê"
],
"act": "ôm hai tay trước ngực"
},
{
"need": [
[
"xanh",
"meo"
]
],
"say": [
"Bạn có phải sen yêu mèo chính hiệu không?",
"Mang hoàng thượng theo cả ngày, sen nào mà không mê."
],
"text": [
"Sen yêu mèo chính hiệu? 🙋",
"Mang hoàng thượng theo cả ngày 💙"
],
"act": "chỉ tay ra camera, cười"
}
],
"ctas": [
{
"say": "Gửi ảnh hoàng thượng ở nhà bạn vào đây nha!",
"text": "Khoe ảnh hoàng thượng 👇"
},
{
"say": "Kể tật xấu đáng yêu nhất của hoàng thượng nhà bạn đi!",
"text": "Tật xấu đáng yêu của boss?"
},
{
"say": "Tag đứa bạn là sen yêu mèo chính hiệu vô đây.",
"text": "Tag sen chính hiệu"
}
],
"shots": [
"Nếu bạn nuôi mèo: quay màn hình điện thoại đang mở ảnh hoàng thượng (2 giây)",
"Quay tay vuốt thú bông hoặc gối hình mèo",
"Quay tay vẽ mặt mèo đội vương miện lên tờ giấy note"
],
"captions": [
"Điện thoại có mèo, đi đâu cũng có hoàng thượng 👑🐱 – {shop}",
"Sen yêu mèo điểm danh! Gửi ảnh hoàng thượng nhà bạn đi | {shop}",
"{shop} hỏi hội sen: tật xấu đáng yêu nhất của hoàng thượng nhà bạn là gì?"
],
"pins": [
"Gửi ảnh hoàng thượng nhà bạn vào đây 👇",
"Bạn có phải sen yêu mèo chính hiệu không?"
],
"note": "Không nói thông số. Nếu dùng ảnh hoặc quay mèo thật, chỉ dùng mèo của bạn hoặc được chủ cho phép."
},
{
"id": 9,
"date": "20/12",
"dow": "CN",
"gd": "GĐ1 · Ngoại quan",
"pillar": "Teaser",
"angle": "Đẹp rồi, chụp thì sao?",
"reveal": "helo",
"cats": [
"A",
"B"
],
"music": "nhịp nhanh, chuyển cảnh theo nhạc",
"hooks": [
{
"say": "{op}, ngoại hình 10 điểm rồi, còn camera thì sao ta?",
"text": "Đẹp rồi, chụp thì sao?"
},
{
"say": "Một tuần hóng ngoại hình rồi, tuần sau tới camera nha.",
"text": "Tuần sau: camera 📸"
},
{
"say": "{op}, tổng kết tuần này trước khi qua phần hay nhất.",
"text": "Tổng kết tuần 1"
}
],
"beats": [
{
"need": [
[
"xanh",
"camtay"
]
],
"say": [
"Tuần này mình đã coi màu xanh,",
"Màu đẹp, cầm gọn,"
],
"text": [
"✔ Màu xanh",
"✔ Cầm gọn"
],
"act": "đếm ngón tay 1"
},
{
"need": [
[
"meo",
"can"
]
],
"say": [
"bé mèo trên lưng máy,",
"chi tiết mèo lấp lánh,"
],
"text": [
"✔ Bé mèo 3D",
"✔ Lấp lánh"
],
"act": "đếm ngón tay 2"
},
{
"need": [
[
"matca"
],
[
"chupanh"
]
],
"say": [
"còn cái này… tuần sau shop bật mí!",
"nhưng cái hay nhất là camera, tuần sau coi tiếp nha."
],
"text": [
"Camera? Tuần sau nha 👀",
"Phần hay nhất: camera"
],
"act": "che miệng cười bí mật"
}
],
"ctas": [
{
"say": "Bạn muốn xem tính năng camera nào trước? Comment nha.",
"text": "Muốn xem camera gì trước?"
},
{
"say": "Theo dõi shop để không lỡ phần camera nha.",
"text": "Theo dõi để xem tiếp"
},
{
"say": "Chấm điểm ngoại hình em này đi, thang 10!",
"text": "Chấm điểm ngoại hình /10"
}
],
"shots": [
"Quay tay lật lịch để bàn sang tuần mới",
"Quay tay cầm tờ giấy ghi \"Tuần sau: Camera\"",
"Lia nhanh qua quầy shop"
],
"captions": [
"Ngoại hình 10 điểm rồi, còn camera thì sao? Tuần sau {shop} bật mí 📸",
"Tổng kết 1 tuần hóng Reno mới | {shop}",
"Chấm điểm ngoại hình em này giùm {shop} nha!"
],
"pins": [
"Muốn xem tính năng camera nào trước? 👇",
"Chấm điểm ngoại hình /10 đi nè"
],
"note": "Clip mắt cá ở cuối chỉ lướt nhanh 1–2 giây, chưa giải thích."
},
{
"id": 10,
"date": "21/12",
"dow": "T2",
"gd": "GĐ2 · Camera",
"pillar": "Teaser",
"angle": "Đếm \"mắt\" của máy",
"reveal": "helo",
"cats": [
"A",
"B"
],
"music": "đếm nhịp 1-2-3",
"hooks": [
{
"say": "{op}, mặt lưng có mấy con mắt? Đếm thử với shop nè.",
"text": "Đếm thử: mấy con mắt? 👀"
},
{
"say": "Tuần này qua camera nha, bắt đầu bằng trò đếm nè.",
"text": "Tuần camera bắt đầu!"
},
{
"say": "{op}, nhìn cụm camera này bạn thấy có mấy ống?",
"text": "Cụm camera có mấy ống?"
}
],
"beats": [
{
"need": [
[
"camera",
"can"
]
],
"say": [
"Một nè…",
"Cái thứ nhất nè…"
],
"text": [
"1️⃣",
"Một…"
],
"act": "giơ 1 ngón tay"
},
{
"need": [
[
"camera",
"can"
]
],
"say": [
"Hai, ba nè…",
"Thêm cái nữa, rồi cái nữa…"
],
"text": [
"2️⃣ 3️⃣",
"Hai… ba…"
],
"act": "giơ 2, 3 ngón tay"
},
{
"need": [
[
"camera"
],
[
"xanh",
"camtay"
]
],
"say": [
"Chụp ra sao thì mai shop cho coi nha!",
"Đếm đủ chưa? Mai mình coi thử em này chụp ra sao nha."
],
"text": [
"Chụp ra sao? Mai coi tiếp",
"Mai coi ảnh nha 📸"
],
"act": "làm động tác bấm máy"
}
],
"ctas": [
{
"say": "Bạn hay chụp camera nào nhất: selfie, chụp xa hay góc rộng?",
"text": "Selfie, chụp xa hay góc rộng?"
},
{
"say": "Comment số con mắt bạn đếm được nha!",
"text": "Bạn đếm được mấy? 👇"
},
{
"say": "Bạn chụp ảnh nhiều nhất lúc nào? Comment nha.",
"text": "Bạn hay chụp lúc nào?"
}
],
"shots": [
"Quay tay chỉ lần lượt vào mấy cái đèn trên trần shop",
"Quay tay đếm ngón 1-2-3 trước quầy",
"Lia qua kệ phụ kiện camera hoặc gậy chụp hình trong shop"
],
"captions": [
"Đếm thử đi: mặt lưng có mấy con mắt? 👀 – {shop}",
"Tuần camera bắt đầu rồi nha! | {shop}",
"{shop} hỏi nè: bạn cần camera nào nhất?"
],
"pins": [
"Bạn đếm được mấy ống? 👇",
"Selfie, chụp xa hay góc rộng, bạn chọn gì?"
],
"note": "Không nói số camera hay số MP khi brand VN chưa xác nhận. Chỉ đếm vui."
},
{
"id": 11,
"date": "22/12",
"dow": "T3",
"gd": "GĐ2 · Camera",
"pillar": "Soi kỹ",
"angle": "Mắt cá chụp boss",
"reveal": "helo",
"cats": [
"B"
],
"music": "vui nhộn, dễ thương",
"hooks": [
{
"say": "{op}, chụp mèo bằng mắt cá là mặt boss to gấp đôi luôn.",
"text": "Mặt boss to gấp đôi 😹"
},
{
"say": "Hội nuôi mèo vô đây, chế độ chụp này sinh ra cho mấy bạn.",
"text": "Hội nuôi mèo vô đây!"
},
{
"say": "{op}, bên Trung Quốc chụp mèo kiểu này đang hot lắm.",
"text": "Kiểu chụp mèo đang hot"
}
],
"beats": [
{
"need": [
[
"matca",
"meothat"
]
],
"say": [
"Coi nè, mặt boss phồng to tròn ủm.",
"Chụp mắt cá là cái mặt boss tròn vo như vầy."
],
"text": [
"Mặt tròn vo 😹",
"Boss phồng to"
],
"act": "phồng má"
},
{
"need": [
[
"matca",
"dethuong"
],
[
"matca"
]
],
"say": [
"Chụp gì cũng tròn tròn dễ thương.",
"Đồ chơi, thú bông chụp lên cũng cute xỉu."
],
"text": [
"Cái gì cũng tròn xinh",
"Cute xỉu"
],
"act": "vẽ vòng tròn bằng tay"
},
{
"need": [
[
"matca",
"chupanh"
],
[
"matca"
]
],
"say": [
"Có sẵn trong camera, khỏi tải app.",
"Bật lên là chụp liền, không cần app khác."
],
"text": [
"Có sẵn, khỏi tải app",
"Bật lên là chụp"
],
"act": "làm động tác bấm máy"
}
],
"ctas": [
{
"say": "Boss nhà bạn tên gì? Khoe đi!",
"text": "Boss nhà bạn tên gì? 👇"
},
{
"say": "Comment ảnh boss nhà bạn đi, shop coi hết á.",
"text": "Khoe ảnh boss đi!"
},
{
"say": "Team mèo hay team chó? Điểm danh nha.",
"text": "Team mèo hay chó?"
}
],
"shots": [
"Nếu bạn có ảnh thú cưng tự chụp: quay màn hình điện thoại đang mở ảnh đó",
"Quay tay vuốt thú bông mèo ở shop (nếu có)",
"Quay tay làm hình tai mèo trước camera"
],
"captions": [
"Chụp mắt cá mà mặt boss to gấp đôi 😹 – {shop}",
"Hội nuôi mèo coi cái này nè! | {shop}",
"{shop} hóng kiểu chụp mèo đang hot bên Trung Quốc"
],
"pins": [
"Boss nhà bạn tên gì? Khoe đi 👇",
"Team mèo hay team chó?"
],
"note": ""
},
{
"id": 12,
"date": "23/12",
"dow": "T4",
"gd": "GĐ2 · Camera",
"pillar": "Trend & dịp lễ",
"angle": "Trend ảnh mắt cá, khỏi cần app",
"reveal": "helo",
"cats": [
"B"
],
"music": "nhạc trend đang thịnh hành",
"hooks": [
{
"say": "{op}, trend ảnh mắt cá đang hot, máy này có sẵn luôn nè.",
"text": "Trend mắt cá có sẵn 📸"
},
{
"say": "Ai đang phải tải app để chụp mắt cá thì coi cái này.",
"text": "Khỏi tải app nữa!"
},
{
"say": "{op}, Noel này chụp ảnh mắt cá đi, xinh lắm nè.",
"text": "Noel này chụp mắt cá đi"
}
],
"beats": [
{
"need": [
[
"matca",
"phongcanh"
],
[
"matca"
]
],
"say": [
"Chụp cảnh là ra cái khung tròn như nhìn qua lỗ cửa.",
"Phong cảnh chụp mắt cá nhìn lạ mắt ghê."
],
"text": [
"Cảnh tròn như ống kính",
"Lạ mắt ghê"
],
"act": "giơ tay làm khung tròn trước mắt"
},
{
"need": [
[
"matca",
"cuahang"
],
[
"matca",
"chupanh"
]
],
"say": [
"Bật lên chụp liền, không cần chỉnh gì.",
"Mở camera là có, bấm một cái xong."
],
"text": [
"Bật lên là chụp",
"Bấm một cái xong"
],
"act": "bấm máy"
},
{
"need": [
[
"matca",
"dethuong"
],
[
"matca"
]
],
"say": [
"Chụp đồ chơi, đồ ăn cũng cute.",
"Chụp gì cũng thành ảnh dễ thương."
],
"text": [
"Chụp gì cũng vui",
"Cute xỉu"
],
"act": "cười"
}
],
"ctas": [
{
"say": "Noel này bạn muốn chụp hình ở đâu?",
"text": "Noel này chụp hình ở đâu? 👇"
},
{
"say": "Tag đứa bạn hay rủ đi chụp hình nha.",
"text": "Tag bạn hay rủ chụp hình"
},
{
"say": "Bạn đã thử trend mắt cá chưa? Comment nha.",
"text": "Bạn thử trend này chưa?"
}
],
"shots": [
"Quay sát mặt bạn vào camera điện thoại hiện tại rồi lùi ra (không cần lộ cả mặt, chỉ quay mắt, mũi)",
"Quay tay khoanh tròn quanh ống kính điện thoại của bạn",
"Lia qua cây thông Noel của shop"
],
"captions": [
"Trend mắt cá đang hot, máy này có sẵn khỏi tải app 📸 – {shop}",
"Noel này chụp mắt cá đi nè | {shop}",
"{shop} hóng trend chụp đang hot bên Trung Quốc"
],
"pins": [
"Noel này bạn muốn chụp ở đâu? 👇",
"Tag đứa bạn hay rủ đi chụp nha!"
],
"note": ""
},
{
"id": 13,
"date": "23/12",
"dow": "T4",
"gd": "GĐ2 · Camera",
"pillar": "Soi kỹ",
"angle": "Tự pha màu ảnh ngay trong camera",
"reveal": "helo",
"cats": [
"B"
],
"music": "chill, nhẹ nhàng",
"hooks": [
{
"say": "{op}, khỏi app chỉnh màu, vặn một cái là ra tông phim.",
"text": "Vặn một cái ra tông phim 🎞️"
},
{
"say": "Ai mê chỉnh màu ảnh thì coi cái này nè.",
"text": "Hội mê chỉnh màu vô đây"
},
{
"say": "{op}, bên Trung Quốc đang khoe cách pha màu ảnh trong camera nè.",
"text": "Pha màu ngay trong camera"
}
],
"beats": [
{
"need": [
[
"chinhmau"
]
],
"say": [
"Trước khi chụp, kéo cái bảng này là đổi tông màu.",
"Có cái bảng màu ngay trong camera, kéo thử nè."
],
"text": [
"Kéo bảng màu",
"Đổi tông trước khi chụp"
],
"act": "làm động tác kéo ngón tay"
},
{
"need": [
[
"chinhmau",
"phongcanh"
],
[
"chinhmau"
]
],
"say": [
"Kéo qua là ấm, kéo lại là lạnh.",
"Muốn ảnh vàng ấm hay xanh mát đều được."
],
"text": [
"Ấm ☀️ hay lạnh ❄️",
"Tùy bạn chọn"
],
"act": "nghiêng đầu qua lại"
},
{
"need": [
[
"chinhmau"
],
[
"chupanh"
]
],
"say": [
"Chụp xong là có ảnh đúng gu, khỏi chỉnh thêm.",
"Đúng tông mình thích là bấm, xong luôn."
],
"text": [
"Chụp xong là đẹp",
"Khỏi chỉnh thêm"
],
"act": "giơ ngón cái"
}
],
"ctas": [
{
"say": "Bạn thích màu ảnh nào: rực rỡ, trong trẻo hay trầm ấm?",
"text": "Rực rỡ, trong trẻo hay trầm ấm?"
},
{
"say": "Bạn hay chỉnh ảnh bằng app gì? Comment nha.",
"text": "Bạn chỉnh ảnh bằng gì?"
},
{
"say": "Comment tông màu bạn thích nhất nha.",
"text": "Tông màu bạn thích? 👇"
}
],
"shots": [
"Quay tay xếp 3 tờ giấy màu vàng, xanh, hồng lên quầy",
"Quay tay xoay núm hoặc kéo trượt một món đồ trong shop",
"Quay góc shop có ánh đèn vàng ấm"
],
"captions": [
"Khỏi app chỉnh màu, vặn một cái là ra tông phim 🎞️ – {shop}",
"Hội mê chỉnh màu ảnh coi cái này! | {shop}",
"{shop} hỏi nè: bạn thích màu ảnh nào?"
],
"pins": [
"Rực rỡ, trong trẻo hay trầm ấm? Chọn đi 👇",
"Bạn hay chỉnh ảnh bằng app gì?"
],
"note": "Giao diện camera là tiếng Trung: không phóng to chữ, không giải thích từng nút."
},
{
"id": 14,
"date": "24/12",
"dow": "T5",
"gd": "GĐ2 · Camera",
"pillar": "Trend & dịp lễ",
"angle": "Đêm Noel đi chơi, chụp gì cũng xinh",
"reveal": "helo",
"cats": [
"B",
"D"
],
"music": "nhạc Giáng sinh đang thịnh hành",
"hooks": [
{
"say": "{op}, tối nay đi chơi Noel, ảnh có lung linh không ta?",
"text": "Tối nay đi chơi Noel 🎄"
},
{
"say": "Đêm Giáng sinh rồi, chuẩn bị chụp hình sống ảo chưa?",
"text": "Sống ảo đêm Noel chưa?"
},
{
"say": "{op}, đêm Noel coi bên Trung Quốc chụp hình nè.",
"text": "Ảnh đêm Noel nè ✨"
}
],
"beats": [
{
"need": [
[
"dem"
],
[
"chupanh",
"phongcanh"
]
],
"say": [
"Ra đường chụp đèn, chụp cảnh nè.",
"Đi chơi chụp phố, chụp đèn nè."
],
"text": [
"Ra phố chụp đèn",
"Đi chơi chụp cảnh"
],
"act": "chỉ tay ra xa"
},
{
"need": [
[
"anhsang"
]
],
"say": [
"Lấp lánh y như đêm Giáng sinh.",
"Ánh sáng lung linh ghê chưa."
],
"text": [
"Lung linh ✨",
"Lấp lánh như Noel"
],
"act": "làm động tác pháo hoa"
},
{
"need": [
[
"chupanh",
"chinhmau"
],
[
"chupanh"
]
],
"say": [
"Chỉnh màu một chút là ảnh có không khí liền.",
"Màu ảnh ấm áp, đúng không khí lễ."
],
"text": [
"Ảnh có không khí",
"Ấm áp đúng mùa lễ"
],
"act": "ôm tay, làm mặt ấm áp"
}
],
"ctas": [
{
"say": "Khoe ảnh Noel của bạn dưới comment nha!",
"text": "Khoe ảnh Noel đi 📸"
},
{
"say": "Tối nay bạn đi chơi ở đâu? Comment nha.",
"text": "Tối nay đi đâu? 👇"
},
{
"say": "Merry Christmas! Chúc lại shop một câu nha.",
"text": "Merry Christmas 🎄"
}
],
"shots": [
"Quay cây thông Noel hoặc dây đèn trang trí trong shop",
"Quay tay đội nón Noel lên một món đồ trên quầy",
"Lia chậm qua shop buổi tối có đèn"
],
"captions": [
"Tối nay đi chơi Noel, ảnh có lung linh không? 🎄 – {shop}",
"Đêm Giáng sinh rồi, sống ảo thôi! | {shop}",
"{shop} chúc cả nhà Giáng sinh vui vẻ ✨"
],
"pins": [
"Khoe ảnh Noel của bạn đi 📸",
"Tối nay bạn đi chơi ở đâu?"
],
"note": "Không nói về khả năng chụp đêm hay thông số camera."
},
{
"id": 15,
"date": "24/12",
"dow": "T5",
"gd": "GĐ2 · Camera",
"pillar": "Bàn tán",
"angle": "Ảnh mắt cá, quá cute",
"reveal": "helo",
"cats": [
"B"
],
"music": "vui, nhịp nhanh",
"hooks": [
{
"say": "{op}, bạn đã chụp ảnh dạng mắt cá chưa? Vote liền!",
"text": "Bạn chụp ảnh mắt cá chưa? 🗳️"
},
{
"say": "Ảnh mắt cá cute quá trời, coi thử nè.",
"text": "Ảnh mắt cá, quá cute 😻"
},
{
"say": "{op}, kiểu ảnh tròn tròn này bạn thử chưa?",
"text": "Thử ảnh tròn tròn chưa?"
}
],
"beats": [
{
"need": [
[
"matca",
"meothat"
],
[
"matca"
]
],
"say": [
"Chụp thú cưng là cute khỏi bàn.",
"Chụp mèo mắt cá ai cũng phải khen."
],
"text": [
"Thú cưng: cute 😻",
"Chụp mèo: 10 điểm"
],
"act": "ôm má"
},
{
"need": [
[
"matca",
"dethuong"
],
[
"matca"
]
],
"say": [
"Chụp đồ chơi cũng tròn xinh.",
"Đồ chơi, mô hình chụp lên vui mắt ghê."
],
"text": [
"Đồ chơi: tròn xinh",
"Vui mắt ghê"
],
"act": "vẽ vòng tròn bằng tay"
},
{
"need": [
[
"matca",
"phongcanh"
],
[
"matca"
]
],
"say": [
"Phong cảnh cũng thành ảnh lạ mắt. Bạn thử chưa?",
"Chụp cảnh đi chơi cũng xinh. Bạn đã chụp kiểu này chưa?"
],
"text": [
"Phong cảnh: lạ mắt",
"Bạn thử chưa? 🗳️"
],
"act": "chỉ tay ra camera"
}
],
"ctas": [
{
"say": "Bình chọn ngay trên video: chụp rồi hay chưa?",
"text": "Vote: chụp rồi / chưa 🗳️"
},
{
"say": "Comment \"Rồi\" hoặc \"Chưa\" nha.",
"text": "Rồi hay Chưa? 👇"
},
{
"say": "Bạn muốn chụp mắt cá con gì nhất? Comment nha.",
"text": "Muốn chụp mắt cá gì nhất?"
}
],
"shots": [
"Quay tay chọn sticker bình chọn trên TikTok",
"Quay tay khoanh tròn quanh ống kính điện thoại của bạn",
"Quay góc quầy có cây thông Noel"
],
"captions": [
"Ảnh mắt cá, quá cute 😻 Bạn chụp thử chưa? – {shop}",
"Bạn đã chụp ảnh dạng mắt cá chưa? Vote đi! 🗳️ | {shop}",
"{shop} hỏi: bạn muốn chụp mắt cá cái gì nhất?"
],
"pins": [
"Chụp rồi hay chưa? Vote đi 👇",
"Bạn muốn chụp mắt cá con gì nhất?"
],
"note": "Dùng sticker bình chọn (Poll) của TikTok."
},
{
"id": 16,
"date": "25/12",
"dow": "T6",
"gd": "GĐ2 · Camera",
"pillar": "Soi kỹ",
"angle": "Thử chụp xa xem tới đâu",
"reveal": "helo",
"cats": [
"B"
],
"music": "hồi hộp, nhịp tăng dần",
"hooks": [
{
"say": "{op}, thử chụp xa coi tới đâu thì mờ nè.",
"text": "Chụp xa tới đâu? 🔍"
},
{
"say": "Ai hay đi concert mà ngồi xa thì coi cái này.",
"text": "Hội ngồi xa sân khấu"
},
{
"say": "{op}, bên Trung Quốc thử chụp xa bảng hiệu nè.",
"text": "Thử chụp xa nè"
}
],
"beats": [
{
"need": [
[
"zoom"
],
[
"chupanh",
"phongcanh"
]
],
"say": [
"Đứng xa vầy nè, nhìn chưa thấy gì.",
"Bắt đầu từ xa nha."
],
"text": [
"Bắt đầu từ xa…",
"Xa tít"
],
"act": "nheo mắt nhìn xa"
},
{
"need": [
[
"zoom"
],
[
"chupanh"
]
],
"say": [
"Kéo lại gần coi…",
"Kéo gần thêm nữa…"
],
"text": [
"Kéo gần… 🔍",
"Gần thêm nữa…"
],
"act": "đưa tay làm động tác kéo"
},
{
"need": [
[
"camera",
"can"
],
[
"camera"
],
[
"chupanh"
]
],
"say": [
"Thấy rõ chữ luôn ha. Bạn hay chụp xa cái gì?",
"Vậy là rõ rồi đó, bạn hay chụp xa gì nhất?"
],
"text": [
"Rõ chưa? 👀",
"Bạn chụp xa gì?"
],
"act": "gật gù"
}
],
"ctas": [
{
"say": "Bạn hay chụp xa gì: concert, phong cảnh hay… crush?",
"text": "Concert, cảnh hay crush? 😆"
},
{
"say": "Comment chỗ bạn hay phải chụp xa nha.",
"text": "Bạn hay chụp xa ở đâu?"
},
{
"say": "Tag đứa bạn hay đi concert vô đây.",
"text": "Tag bạn mê concert"
}
],
"shots": [
"Quay từ cửa shop nhìn ra đường thật xa",
"Quay tay chụm lại như ống nhòm",
"Quay tay chỉ ra bảng hiệu shop từ xa"
],
"captions": [
"Thử chụp xa coi tới đâu thì mờ 🔍 – {shop}",
"Hội ngồi xa sân khấu coi cái này nè | {shop}",
"{shop} hỏi: bạn hay chụp xa gì nhất?"
],
"pins": [
"Concert, phong cảnh hay crush? 😆",
"Bạn hay phải chụp xa ở đâu?"
],
"note": "Không nói mức zoom tối đa hay thông số camera. Giao diện tiếng Trung: không phóng to chữ."
},
{
"id": 17,
"date": "25/12",
"dow": "T6",
"gd": "GĐ2 · Camera",
"pillar": "Trend & dịp lễ",
"angle": "Giáng sinh của bé mèo xanh",
"reveal": "helo",
"cats": [
"D",
"B"
],
"music": "nhạc Giáng sinh dễ thương",
"hooks": [
{
"say": "{op}, Merry Christmas từ một bé mèo sắp về shop nè!",
"text": "Merry Christmas 🎄🐱"
},
{
"say": "Giáng sinh rồi, bé mèo xanh cũng đi chơi Noel nè.",
"text": "Bé mèo đi chơi Noel"
},
{
"say": "{op}, quà Giáng sinh của shop hôm nay là… bé mèo này.",
"text": "Quà Noel của shop 🎁"
}
],
"beats": [
{
"need": [
[
"anhsang",
"meo"
]
],
"say": [
"Bé mèo lấp lánh như đèn Noel.",
"Ánh sáng hình mèo lung linh ghê."
],
"text": [
"Mèo lấp lánh ✨",
"Lung linh như Noel"
],
"act": "làm động tác pháo hoa"
},
{
"need": [
[
"dethuong",
"meo"
],
[
"meothat"
]
],
"say": [
"Dễ thương xỉu luôn.",
"Đáng yêu muốn ôm về nhà."
],
"text": [
"Cute xỉu 😻",
"Muốn ôm về"
],
"act": "ôm tay như ôm mèo"
},
{
"need": [
[
"xanh",
"meo"
]
],
"say": [
"Chúc cả nhà Giáng sinh ấm áp nha!",
"Merry Christmas cả nhà!"
],
"text": [
"Giáng sinh ấm áp 🎄",
"Merry Christmas!"
],
"act": "vẫy tay chúc"
}
],
"ctas": [
{
"say": "Bạn có kế hoạch gì cho dịp Giáng sinh này?",
"text": "Giáng sinh này bạn đi đâu? 🎄"
},
{
"say": "Chúc lại shop một câu nha!",
"text": "Chúc lại shop đi 🎄"
},
{
"say": "Giáng sinh này bạn được quà gì? Comment nha.",
"text": "Bạn được quà gì?"
},
{
"say": "Tag người bạn muốn chúc Noel nha.",
"text": "Tag người bạn muốn chúc"
}
],
"shots": [
"Quay cả team (chỉ quay tay) vẫy chúc Giáng sinh trước quầy",
"Quay cây thông Noel của shop",
"Quay tay đặt hộp quà lên quầy"
],
"captions": [
"Merry Christmas từ bé mèo xanh và {shop} 🎄🐱",
"Giáng sinh ấm áp nha cả nhà! | {shop}",
"{shop} chúc bạn một mùa Noel thật vui ✨"
],
"pins": [
"Chúc lại shop một câu nha 🎄",
"Giáng sinh này bạn được quà gì?"
],
"note": "Clip hoạt hình hay ánh sáng là video quảng cáo bên Trung Quốc: không nói đó là tính năng của máy."
},
{
"id": 18,
"date": "26/12",
"dow": "T7",
"gd": "GĐ2 · Camera",
"pillar": "Bàn tán",
"angle": "Bạn chụp gì nhiều nhất?",
"reveal": "helo",
"cats": [
"B"
],
"music": "vui, đổi cảnh theo nhịp",
"hooks": [
{
"say": "{op}, thử mở album ảnh ra, xem bạn chụp gì nhiều nhất?",
"text": "Album bạn toàn ảnh gì? 📱"
},
{
"say": "Thử thách nè: mở album, ảnh đầu tiên là gì?",
"text": "Mở album ra coi!"
},
{
"say": "{op}, tuần camera sắp hết, hỏi bạn câu này nè.",
"text": "Câu hỏi cuối tuần camera"
}
],
"beats": [
{
"need": [
[
"meothat"
],
[
"dethuong"
]
],
"say": [
"Có phải toàn ảnh thú cưng không?",
"Một: thú cưng."
],
"text": [
"1. Thú cưng 🐱",
"Thú cưng?"
],
"act": "giơ 1 ngón tay"
},
{
"need": [
[
"phongcanh",
"anhmau"
],
[
"phongcanh"
]
],
"say": [
"Hay toàn phong cảnh đi chơi?",
"Hai: phong cảnh đi chơi."
],
"text": [
"2. Phong cảnh 🌳",
"Đi chơi?"
],
"act": "giơ 2 ngón tay"
},
{
"need": [
[
"dethuong"
],
[
"chupanh"
]
],
"say": [
"Hay đồ ăn, đồ chơi, đủ thứ trên đời?",
"Ba: đồ ăn, đồ chơi. Tuần sau mình coi bộ não bên trong nha."
],
"text": [
"3. Đồ ăn, đồ chơi 🍜",
"Tuần sau: bộ não bên trong"
],
"act": "giơ 3 ngón tay"
}
],
"ctas": [
{
"say": "Comment: thú cưng, phong cảnh, đồ ăn hay selfie?",
"text": "Thú cưng, cảnh, đồ ăn hay selfie?"
},
{
"say": "Ảnh mới nhất trong album bạn là gì? Thú thật đi.",
"text": "Ảnh mới nhất của bạn là gì?"
},
{
"say": "Theo dõi shop, tuần sau coi tiếp nha.",
"text": "Tuần sau coi tiếp nha"
}
],
"shots": [
"Quay tay lướt album trên điện thoại của bạn (che ảnh riêng tư)",
"Quay tay giơ 1-2-3 ngón trước quầy",
"Lia qua quầy shop"
],
"captions": [
"Mở album ra coi, bạn chụp gì nhiều nhất? 📱 – {shop}",
"Thú cưng, phong cảnh hay đồ ăn? | {shop}",
"{shop} hỏi thật: ảnh mới nhất của bạn là gì?"
],
"pins": [
"Thú cưng, phong cảnh, đồ ăn hay selfie? 👇",
"Thú thật đi, ảnh mới nhất của bạn là gì?"
],
"note": ""
},
{
"id": 19,
"date": "27/12",
"dow": "CN",
"gd": "GĐ3 · HĐH & Thương hiệu",
"pillar": "Soi kỹ",
"angle": "Lỡ làm rơi vào nước",
"reveal": "goiten",
"cats": [
"C"
],
"music": "hồi hộp rồi nhẹ nhõm",
"hooks": [
{
"say": "{op}, lỡ tay làm rơi điện thoại vào nước… thót tim không?",
"text": "Rơi vào nước… thót tim! 😱"
},
{
"say": "Ai từng làm rơi điện thoại vào nước thì vô đây.",
"text": "Ai từng làm rơi máy?"
},
{
"say": "{op}, bên Trung Quốc thử thả OPPO Reno17 xuống nước nè.",
"text": "Thả Reno17 xuống nước?!"
}
],
"beats": [
{
"need": [
[
"nuoc",
"nhieumau"
],
[
"nuoc"
]
],
"say": [
"Bên đó thả máy xuống nước luôn nè.",
"Coi người ta thả xuống bồn nước nè."
],
"text": [
"Thả xuống nước 💦",
"Ủa thả thiệt luôn?"
],
"act": "che mắt, hé nhìn"
},
{
"need": [
[
"nuoc",
"xanh"
],
[
"nuoc"
]
],
"say": [
"Xả nước lên máy nữa.",
"Rồi còn để dưới vòi nước nữa."
],
"text": [
"Xả nước luôn 🚿",
"Dưới vòi nước"
],
"act": "làm mặt lo lắng"
},
{
"need": [
[
"nuoc",
"camtay"
],
[
"nuoc"
],
[
"giaodien"
]
],
"say": [
"Lau khô cái là vẫn bật lên bình thường.",
"Vớt lên vẫn sáng màn hình, đỡ lo ghê."
],
"text": [
"Vẫn sáng màn hình 😮‍💨",
"Đỡ lo ghê"
],
"act": "thở phào"
}
],
"ctas": [
{
"say": "Bạn từng làm rơi điện thoại vào đâu? Kể nghe với.",
"text": "Bạn từng làm rơi máy ở đâu?"
},
{
"say": "Comment chuyện làm rơi máy hài nhất của bạn nha.",
"text": "Kể chuyện rơi máy đi 👇"
},
{
"say": "Tag đứa bạn hay làm rơi điện thoại nhất.",
"text": "Tag bạn hay làm rơi máy"
}
],
"shots": [
"Quay tay rót một ly nước trên quầy (không để điện thoại gần nước)",
"Quay tay lau mặt quầy bằng khăn",
"Quay ly nước đặt cạnh quầy, ngón tay gõ nhẹ vào ly"
],
"captions": [
"Lỡ làm rơi điện thoại vào nước… thót tim không? 😱 – {shop}",
"Bên Trung Quốc thả OPPO Reno17 xuống nước luôn | {shop}",
"{shop} hỏi: bạn từng làm rơi máy ở đâu?"
],
"pins": [
"Bạn từng làm rơi máy vào đâu? Kể nghe 👇",
"Không thử tại nhà nha cả nhà!"
],
"note": "Ghi chữ \"Không thử tại nhà\" trên video. Không nói chuẩn chống nước hay hứa máy không hư khi rơi nước."
},
{
"id": 20,
"date": "27/12",
"dow": "CN",
"gd": "GĐ3 · HĐH & Thương hiệu",
"pillar": "Teaser",
"angle": "Bé mèo xanh là ai?",
"reveal": "goiten",
"cats": [
"D"
],
"music": "kiểu trailer phim",
"hooks": [
{
"say": "{op}, bé mèo này xuất hiện khắp nơi mấy tuần nay… nó là ai?",
"text": "Bé mèo này là ai? 🐱"
},
{
"say": "Hai tuần hóng rồi, hôm nay giới thiệu chính thức nè.",
"text": "Giới thiệu chính thức!"
},
{
"say": "{op}, cuối cùng cũng được nói tên rồi.",
"text": "Cuối cùng cũng được nói tên"
}
],
"beats": [
{
"need": [
[
"anhsang",
"meo"
]
],
"say": [
"Một bé mèo ánh sáng…",
"Nó xuất hiện từ ánh sáng…"
],
"text": [
"Một bé mèo…",
"Từ ánh sáng…"
],
"act": "nhìn theo clip, ngạc nhiên"
},
{
"need": [
[
"cgi",
"meo"
],
[
"dethuong"
]
],
"say": [
"đi khắp mấy video bên Trung Quốc…",
"đáng yêu, tò mò, thích phiêu lưu…"
],
"text": [
"đi khắp nơi…",
"tò mò, phiêu lưu"
],
"act": "chống cằm"
},
{
"need": [
[
"r17"
],
[
"xanh",
"meo"
]
],
"say": [
"và đó chính là OPPO Reno17!",
"Tên của nó là OPPO Reno17!"
],
"text": [
"OPPO Reno17 ✨",
"Là OPPO Reno17!"
],
"act": "dang tay giới thiệu"
}
],
"ctas": [
{
"say": "Đặt tên cho bé mèo giúp shop nha!",
"text": "Đặt tên cho bé mèo 👇"
},
{
"say": "Bạn đoán đúng từ ngày nào? Comment nha.",
"text": "Bạn đoán đúng chưa?"
},
{
"say": "Theo dõi shop để biết ngày lên kệ nha.",
"text": "Theo dõi để biết ngày lên kệ"
}
],
"shots": [
"Quay tay lật tờ giấy ghi \"OPPO Reno17\"",
"Quay tay kéo khăn khỏi quầy, bên dưới là tờ giấy tên máy",
"Lia chậm vào quầy OPPO"
],
"captions": [
"Bé mèo xuất hiện khắp nơi mấy tuần nay là… OPPO Reno17 ✨ – {shop}",
"Cuối cùng cũng được nói tên! | {shop}",
"{shop} giới thiệu: OPPO Reno17 sắp có mặt tại Việt Nam 🐱"
],
"pins": [
"Đặt tên cho bé mèo giúp shop nha 👇",
"Bạn đoán đúng từ ngày nào?"
],
"note": "Từ hôm nay được gọi \"OPPO Reno17\" và nói \"sắp có mặt tại Việt Nam\", không nói ngày. Không nhắc bản Pro."
},
{
"id": 21,
"date": "28/12",
"dow": "T2",
"gd": "GĐ3 · HĐH & Thương hiệu",
"pillar": "Soi kỹ",
"angle": "Lướt thử giao diện mới",
"reveal": "goiten",
"cats": [
"C"
],
"music": "chill, mượt",
"hooks": [
{
"say": "{op}, lướt thử giao diện OPPO Reno17 bên Trung Quốc nè.",
"text": "Lướt thử giao diện mới 📱"
},
{
"say": "Ai ghét máy lag thì coi cái này cho đã mắt.",
"text": "Hội ghét lag vô đây"
},
{
"say": "{op}, mượt cỡ nào thì coi nha.",
"text": "Mượt cỡ nào?"
}
],
"beats": [
{
"need": [
[
"giaodien"
]
],
"say": [
"Lướt lướt nè, mượt ghê.",
"Vuốt qua vuốt lại nhẹ tênh."
],
"text": [
"Lướt mượt",
"Vuốt nhẹ tênh"
],
"act": "vuốt ngón tay trong không khí"
},
{
"need": [
[
"giaodien"
]
],
"say": [
"Màn hình chính gọn gàng, dễ nhìn.",
"Giao diện nhìn gọn, màu dịu mắt."
],
"text": [
"Gọn gàng",
"Dịu mắt"
],
"act": "gật đầu"
},
{
"need": [
[
"giaodien"
],
[
"xanh",
"camtay"
]
],
"say": [
"Mượt, gọn, nhìn là muốn xài thử.",
"Coi xong là muốn cầm lên lướt liền."
],
"text": [
"Mượt – gọn – dễ dùng",
"Muốn xài thử liền"
],
"act": "giơ ngón cái"
}
],
"ctas": [
{
"say": "Điện thoại hiện tại của bạn có hay bị lag không?",
"text": "Máy bạn có hay lag không?"
},
{
"say": "Bạn thích giao diện tối giản hay nhiều màu?",
"text": "Tối giản hay nhiều màu?"
},
{
"say": "Comment app bạn mở nhiều nhất mỗi ngày nha.",
"text": "App bạn mở nhiều nhất?"
}
],
"shots": [
"Quay tay vuốt màn hình điện thoại của bạn (che thông tin cá nhân)",
"Quay tay gõ nhẹ lên mặt quầy theo nhịp",
"Lia nhanh qua quầy"
],
"captions": [
"Lướt thử giao diện OPPO Reno17 bên Trung Quốc 📱 – {shop}",
"Hội ghét lag coi cho đã mắt | {shop}",
"{shop} hỏi: máy bạn có hay lag không?"
],
"pins": [
"Máy bạn có hay lag không? 👇",
"App bạn mở nhiều nhất là gì?"
],
"note": "Giao diện là bản Trung Quốc, chữ tiếng Trung: không phóng to, không giải thích tính năng. Bản Việt Nam có thể khác."
},
{
"id": 22,
"date": "29/12",
"dow": "T3",
"gd": "GĐ3 · HĐH & Thương hiệu",
"pillar": "Bàn tán",
"angle": "AI trên điện thoại: bạn dùng làm gì?",
"reveal": "goiten",
"cats": [
"C"
],
"music": "hiện đại, nhịp vừa",
"hooks": [
{
"say": "{op}, điện thoại giờ có AI, bạn dùng để làm gì nhất?",
"text": "AI trên điện thoại: dùng làm gì?"
},
{
"say": "Bên Trung Quốc khoe đủ trò với AI trên điện thoại nè.",
"text": "Đủ trò với AI 🤖"
},
{
"say": "{op}, hỏi thật nè: bạn có xài AI trên điện thoại không?",
"text": "Bạn có xài AI không?"
}
],
"beats": [
{
"need": [
[
"ai"
]
],
"say": [
"Quét chữ, ghi chú nhanh ghê.",
"Chụp tài liệu là ra chữ luôn."
],
"text": [
"1. Quét chữ, ghi chú",
"Ra chữ liền"
],
"act": "giơ 1 ngón tay"
},
{
"need": [
[
"truyenanh"
],
[
"giaodien"
]
],
"say": [
"Chạm hai máy là chuyển ảnh qua lại, tiện ghê.",
"Gửi ảnh cho nhau chỉ cần chạm nhẹ."
],
"text": [
"2. Gửi ảnh nhanh",
"Chuyển ảnh tiện"
],
"act": "giơ 2 ngón tay"
},
{
"need": [
[
"ai"
],
[
"giaodien"
]
],
"say": [
"Còn chỉnh ảnh, viết, dịch nữa. Bạn chọn số mấy?",
"Bạn thì dùng AI để làm gì nhất?"
],
"text": [
"3. Chỉnh ảnh, viết, dịch",
"Bạn chọn số mấy?"
],
"act": "chỉ ra camera"
}
],
"ctas": [
{
"say": "Bạn chọn số mấy? Comment nha!",
"text": "Bạn chọn 1, 2 hay 3?"
},
{
"say": "Comment một việc bạn muốn AI làm giùm nhất.",
"text": "Muốn AI làm giùm gì?"
},
{
"say": "Bạn có tin AI chưa? Comment thật lòng đi.",
"text": "Bạn tin AI chưa? 🤖"
}
],
"shots": [
"Quay tay viết chữ lên tờ giấy note rồi đặt lên quầy",
"Quay tay chuyền một món đồ từ tay này qua tay kia",
"Quay góc làm việc của shop"
],
"captions": [
"Điện thoại giờ có AI, bạn dùng để làm gì nhất? 🤖 – {shop}",
"Bên Trung Quốc khoe đủ trò AI trên OPPO Reno17 | {shop}",
"{shop} hỏi: bạn muốn AI làm giùm việc gì?"
],
"pins": [
"Bạn chọn 1, 2 hay 3? 👇",
"Muốn AI làm giùm việc gì nhất?"
],
"note": "Không hứa tính năng AI nào có ở bản Việt Nam. Không nhắc tên trợ lý ảo bản Trung Quốc. Giao diện tiếng Trung: không phóng to chữ."
},
{
"id": 23,
"date": "29/12",
"dow": "T3",
"gd": "GĐ3 · HĐH & Thương hiệu",
"pillar": "Teaser",
"angle": "Trailer: sắp có mặt tại Việt Nam",
"reveal": "goiten",
"cats": [
"D"
],
"music": "hoành tráng kiểu trailer",
"hooks": [
{
"say": "{op}, OPPO Reno17 sắp có mặt tại Việt Nam rồi nè!",
"text": "Sắp có mặt tại Việt Nam 🇻🇳"
},
{
"say": "Hóng hai tuần rồi, giờ chỉ còn chờ ngày về thôi.",
"text": "Chỉ còn chờ ngày về"
},
{
"say": "{op}, coi trailer nè, shop nổi da gà luôn.",
"text": "Trailer nè 🎬"
}
],
"beats": [
{
"need": [
[
"cgi",
"xanh"
],
[
"cgi"
]
],
"say": [
"Thiết kế mèo màu xanh,",
"Đẹp như phim vậy,"
],
"text": [
"Thiết kế mèo 💙",
"Đẹp như phim"
],
"act": "nhìn theo clip"
},
{
"need": [
[
"anhsang"
]
],
"say": [
"lấp lánh, lung linh,",
"ánh sáng hình mèo,"
],
"text": [
"Lung linh ✨",
"Ánh sáng hình mèo"
],
"act": "làm động tác lấp lánh"
},
{
"need": [
[
"r17"
],
[
"xanh",
"meo"
]
],
"say": [
"OPPO Reno17, sắp về shop rồi!",
"OPPO Reno17 – sắp có mặt tại Việt Nam!"
],
"text": [
"OPPO Reno17 – Sắp ra mắt",
"Sắp về shop!"
],
"act": "dang tay, cười"
}
],
"ctas": [
{
"say": "Bấm theo dõi để biết ngày máy lên kệ nha!",
"text": "Theo dõi để biết ngày lên kệ"
},
{
"say": "Comment \"Hóng\" nếu bạn đang chờ em này.",
"text": "Comment \"Hóng\" nha 👇"
},
{
"say": "Tag người bạn muốn rủ ra shop coi máy nha.",
"text": "Tag bạn rủ ra shop"
}
],
"shots": [
"Quay quầy đang chuẩn bị chỗ trưng bày (nếu đã có standee, bảng giới thiệu thì quay luôn)",
"Quay tay lau mặt kính quầy",
"Lia chậm từ cửa vào quầy OPPO"
],
"captions": [
"OPPO Reno17 sắp có mặt tại Việt Nam 🇻🇳 – {shop}",
"Trailer nè, hóng quá trời! | {shop}",
"{shop} đang chuẩn bị đón OPPO Reno17, theo dõi để biết ngày lên kệ nha"
],
"pins": [
"Comment \"Hóng\" nếu bạn đang chờ nha 👇",
"Theo dõi để biết ngày lên kệ!"
],
"note": "Không lộ mặt đại sứ hay người nổi tiếng. Không ghi ngày ra mắt khi chưa công bố."
},
{
"id": 24,
"date": "30/12",
"dow": "T4",
"gd": "GĐ3 · HĐH & Thương hiệu",
"pillar": "Trend & dịp lễ",
"angle": "Năm mới đổi máy mới?",
"reveal": "goiten",
"cats": [
"A",
"B",
"C"
],
"music": "vui, năm mới",
"hooks": [
{
"say": "{op}, năm 2027 bạn có định đổi điện thoại không?",
"text": "2027 đổi máy không? 📱"
},
{
"say": "Năm mới rồi, list những thứ muốn đổi có điện thoại chưa?",
"text": "List năm mới có điện thoại chưa?"
},
{
"say": "{op}, tổng kết hai tuần hóng OPPO Reno17 nè.",
"text": "Tổng kết 2 tuần hóng"
}
],
"beats": [
{
"need": [
[
"xanh",
"camtay"
]
],
"say": [
"Đẹp nè, màu xanh có bé mèo.",
"Một: đẹp."
],
"text": [
"Đẹp ✔",
"Thiết kế ✔"
],
"act": "giơ 1 ngón tay"
},
{
"need": [
[
"chupanh"
],
[
"matca"
]
],
"say": [
"Chụp vui nè, mắt cá, pha màu.",
"Hai: chụp vui."
],
"text": [
"Chụp vui ✔",
"Camera ✔"
],
"act": "giơ 2 ngón tay"
},
{
"need": [
[
"nuoc"
],
[
"giaodien"
]
],
"say": [
"Mượt, bền nữa. Năm mới đổi máy không ta?",
"Ba: mượt. Vậy năm mới có đổi máy không?"
],
"text": [
"Mượt ✔",
"Đổi máy không? 🤔"
],
"act": "giơ 3 ngón tay, nhún vai"
}
],
"ctas": [
{
"say": "Comment vote: muốn đổi ngay, còn chờ thêm hay chưa nghĩ tới?",
"text": "Đổi ngay / Chờ thêm / Chưa nghĩ tới"
},
{
"say": "Máy bạn đang xài được mấy năm rồi?",
"text": "Máy bạn xài mấy năm rồi?"
},
{
"say": "Tag người bạn nghĩ năm nay nên đổi máy.",
"text": "Tag bạn nên đổi máy"
}
],
"shots": [
"Quay tay viết \"2027\" lên tờ giấy note",
"Quay tay gạch từng dòng trong list năm mới trên giấy",
"Quay góc shop trang trí năm mới"
],
"captions": [
"2027 bạn có định đổi điện thoại không? 📱 – {shop}",
"Tổng kết 2 tuần hóng OPPO Reno17 | {shop}",
"{shop} hỏi: máy bạn đang xài được mấy năm rồi?"
],
"pins": [
"Muốn đổi ngay / Còn chờ thêm / Chưa nghĩ tới? 👇",
"Máy bạn xài mấy năm rồi?"
],
"note": "Không nói giá, khuyến mãi hay ngày bán."
},
{
"id": 25,
"date": "31/12",
"dow": "T5",
"gd": "GĐ3 · HĐH & Thương hiệu",
"pillar": "Teaser",
"angle": "Đếm ngược kép",
"reveal": "goiten",
"cats": [
"D",
"A"
],
"music": "đếm ngược năm mới",
"hooks": [
{
"say": "{op}, đếm ngược năm mới… và chuẩn bị cho một dòng Reno mới!",
"text": "Đếm ngược năm mới… và Reno mới 🎆"
},
{
"say": "Giao thừa rồi, shop đếm ngược hai thứ cùng lúc nè.",
"text": "Đếm 2 thứ cùng lúc"
},
{
"say": "{op}, tạm biệt 2026, chào 2027 với bé mèo xanh!",
"text": "Chào 2027 🐱"
}
],
"beats": [
{
"need": [
[
"r17",
"anhsang"
],
[
"anhsang"
]
],
"say": [
"Ba…",
"Ba nè…"
],
"text": [
"3️⃣",
"Ba…"
],
"act": "giơ 3 ngón tay"
},
{
"need": [
[
"anhsang"
],
[
"dethuong"
]
],
"say": [
"Hai…",
"Hai…"
],
"text": [
"2️⃣",
"Hai…"
],
"act": "giơ 2 ngón tay"
},
{
"need": [
[
"xanh",
"meo"
]
],
"say": [
"Một! Chúc mừng năm mới, chào đón dòng Reno mới nha!",
"Một! Happy New Year! Chào mừng năm 2027!"
],
"text": [
"Chào mừng năm 2027 🎆",
"Chúc mừng năm mới!"
],
"act": "vỗ tay, nhảy lên"
}
],
"ctas": [
{
"say": "Điều ước năm mới của bạn là gì?",
"text": "Điều ước năm mới của bạn?"
},
{
"say": "Chúc lại shop một câu năm mới nha!",
"text": "Chúc lại shop đi 🎉"
},
{
"say": "Tag người bạn muốn đón năm mới cùng.",
"text": "Tag người đón năm mới cùng"
}
],
"shots": [
"Quay cả team (chỉ quay tay) đếm ngược 3-2-1 bằng ngón tay",
"Quay tay bắn pháo giấy hoặc tung kim tuyến trên quầy",
"Quay đồng hồ treo tường của shop"
],
"captions": [
"Đếm ngược năm mới… và chuẩn bị cho dòng Reno mới cùng {shop} 🎆",
"Tạm biệt 2026, chào 2027 với bé mèo xanh 🐱 | {shop}",
"{shop} chúc cả nhà năm mới thật vui!"
],
"pins": [
"Điều ước năm mới của bạn là gì? 🎆",
"Chúc lại shop một câu nha!"
],
"note": "Không ghi ngày ra mắt cụ thể. Chỉ nói \"đầu năm\" nếu brand cho phép."
},
{
"id": 26,
"date": "31/12",
"dow": "T5",
"gd": "GĐ3 · HĐH & Thương hiệu",
"pillar": "Bàn tán",
"angle": "Bạn mê điểm nào nhất của dòng Reno mới?",
"reveal": "goiten",
"cats": [
"A",
"B",
"C"
],
"music": "vui, nhịp vừa",
"hooks": [
{
"say": "{op}, đâu là điểm bạn mê nhất của một chiếc điện thoại Reno?",
"text": "Bạn mê điểm nào nhất? 💙"
},
{
"say": "Bình chọn cuối năm nè: dòng Reno mới hút bạn ở điểm nào?",
"text": "Bình chọn cuối năm 🗳️"
},
{
"say": "{op}, hỏi câu cuối năm nè, trả lời thật lòng nha.",
"text": "Câu hỏi cuối năm"
}
],
"beats": [
{
"need": [
[
"meo",
"xanh"
]
],
"say": [
"Số một: thiết kế.",
"Một: thiết kế mèo màu xanh."
],
"text": [
"1. Thiết kế 🐱",
"1. Thiết kế mèo"
],
"act": "giơ 1 ngón tay"
},
{
"need": [
[
"matca"
],
[
"chupanh"
]
],
"say": [
"Số hai: chụp mắt cá, pha màu.",
"Hai: camera chụp vui."
],
"text": [
"2. Camera 📸",
"2. Chụp mắt cá"
],
"act": "giơ 2 ngón tay"
},
{
"need": [
[
"nuoc"
],
[
"giaodien"
]
],
"say": [
"Số ba: hệ điều hành mượt. Bạn chọn số mấy?",
"Ba: hệ điều hành. Bạn chọn số nào?"
],
"text": [
"3. Hệ điều hành 💪",
"Bạn chọn số mấy?"
],
"act": "giơ 3 ngón tay"
}
],
"ctas": [
{
"say": "Comment 1, 2 hay 3 nha!",
"text": "Comment 1, 2 hay 3 👇"
},
{
"say": "Số nào nhiều comment nhất, đầu năm shop làm video riêng nha.",
"text": "Số nhiều nhất có video riêng"
},
{
"say": "Tag người bạn nghĩ sẽ mê em này.",
"text": "Tag người sẽ mê em này"
}
],
"shots": [
"Quay tay giơ ba tờ giấy ghi 1, 2, 3",
"Quay tay xếp ba món đồ thành hàng trên quầy",
"Lia qua quầy shop trang trí năm mới"
],
"captions": [
"Bạn mê điểm nào nhất của dòng Reno mới? – {shop}",
"Bình chọn cuối năm: 1, 2 hay 3? 🗳️ | {shop}",
"{shop} cảm ơn cả nhà đã hóng cùng 2 tuần qua 💙"
],
"pins": [
"Comment 1, 2 hay 3 nha 👇",
"Cảm ơn cả nhà đã hóng cùng shop!"
],
"note": "Không nói giá hay ngày bán. Giao diện tiếng Trung: không phóng to chữ."
},
{
"id": 27,
"rg": ["BB", "MT"],
"date": "28/12",
"dow": "T2",
"gd": "⭐ Khuyến khích các bài đăng sau",
"pillar": "Soi kỹ",
"angle": "Mắt cá chụp boss",
"reveal": "helo",
"cats": [
"B"
],
"music": "vui nhộn, dễ thương",
"hooks": [
{
"say": "{op}, chụp mèo bằng mắt cá là mặt boss to gấp đôi luôn.",
"text": "Mặt boss to gấp đôi 😹"
},
{
"say": "Hội nuôi mèo vô đây, chế độ chụp này sinh ra cho mấy bạn.",
"text": "Hội nuôi mèo vô đây!"
},
{
"say": "{op}, bên Trung Quốc chụp mèo kiểu này đang hot lắm.",
"text": "Kiểu chụp mèo đang hot"
}
],
"beats": [
{
"need": [
[
"matca",
"meothat"
]
],
"say": [
"Coi nè, mặt boss phồng to tròn ủm.",
"Chụp mắt cá là cái mặt boss tròn vo như vầy."
],
"text": [
"Mặt tròn vo 😹",
"Boss phồng to"
],
"act": "phồng má"
},
{
"need": [
[
"matca",
"dethuong"
],
[
"matca"
]
],
"say": [
"Chụp gì cũng tròn tròn dễ thương.",
"Đồ chơi, thú bông chụp lên cũng cute xỉu."
],
"text": [
"Cái gì cũng tròn xinh",
"Cute xỉu"
],
"act": "vẽ vòng tròn bằng tay"
},
{
"need": [
[
"matca",
"chupanh"
],
[
"matca"
]
],
"say": [
"Có sẵn trong camera, khỏi tải app.",
"Bật lên là chụp liền, không cần app khác."
],
"text": [
"Có sẵn, khỏi tải app",
"Bật lên là chụp"
],
"act": "làm động tác bấm máy"
}
],
"ctas": [
{
"say": "Boss nhà bạn tên gì? Khoe đi!",
"text": "Boss nhà bạn tên gì? 👇"
},
{
"say": "Comment ảnh boss nhà bạn đi, shop coi hết á.",
"text": "Khoe ảnh boss đi!"
},
{
"say": "Team mèo hay team chó? Điểm danh nha.",
"text": "Team mèo hay chó?"
}
],
"shots": [
"Nếu bạn có ảnh thú cưng tự chụp: quay màn hình điện thoại đang mở ảnh đó",
"Quay tay vuốt thú bông mèo ở shop (nếu có)",
"Quay tay làm hình tai mèo trước camera"
],
"captions": [
"Chụp mắt cá mà mặt boss to gấp đôi 😹 – {shop}",
"Hội nuôi mèo coi cái này nè! | {shop}",
"{shop} hóng kiểu chụp mèo đang hot bên Trung Quốc"
],
"pins": [
"Boss nhà bạn tên gì? Khoe đi 👇",
"Team mèo hay team chó?"
],
"note": "",
"push": true
},
{
"id": 28,
"rg": ["MTTN"],
"date": "29/12",
"dow": "T3",
"gd": "⭐ Khuyến khích các bài đăng sau",
"pillar": "Trend & dịp lễ",
"angle": "Trend ảnh mắt cá, khỏi cần app",
"reveal": "helo",
"cats": [
"B"
],
"music": "nhạc trend đang thịnh hành",
"hooks": [
{
"say": "{op}, trend ảnh mắt cá đang hot, máy này có sẵn luôn nè.",
"text": "Trend mắt cá có sẵn 📸"
},
{
"say": "Ai đang phải tải app để chụp mắt cá thì coi cái này.",
"text": "Khỏi tải app nữa!"
},
{
"say": "{op}, Noel này chụp ảnh mắt cá đi, xinh lắm nè.",
"text": "Noel này chụp mắt cá đi"
}
],
"beats": [
{
"need": [
[
"matca",
"phongcanh"
],
[
"matca"
]
],
"say": [
"Chụp cảnh là ra cái khung tròn như nhìn qua lỗ cửa.",
"Phong cảnh chụp mắt cá nhìn lạ mắt ghê."
],
"text": [
"Cảnh tròn như ống kính",
"Lạ mắt ghê"
],
"act": "giơ tay làm khung tròn trước mắt"
},
{
"need": [
[
"matca",
"cuahang"
],
[
"matca",
"chupanh"
]
],
"say": [
"Bật lên chụp liền, không cần chỉnh gì.",
"Mở camera là có, bấm một cái xong."
],
"text": [
"Bật lên là chụp",
"Bấm một cái xong"
],
"act": "bấm máy"
},
{
"need": [
[
"matca",
"dethuong"
],
[
"matca"
]
],
"say": [
"Chụp đồ chơi, đồ ăn cũng cute.",
"Chụp gì cũng thành ảnh dễ thương."
],
"text": [
"Chụp gì cũng vui",
"Cute xỉu"
],
"act": "cười"
}
],
"ctas": [
{
"say": "Noel này bạn muốn chụp hình ở đâu?",
"text": "Noel này chụp hình ở đâu? 👇"
},
{
"say": "Tag đứa bạn hay rủ đi chụp hình nha.",
"text": "Tag bạn hay rủ chụp hình"
},
{
"say": "Bạn đã thử trend mắt cá chưa? Comment nha.",
"text": "Bạn thử trend này chưa?"
}
],
"shots": [
"Quay sát mặt bạn vào camera điện thoại hiện tại rồi lùi ra (không cần lộ cả mặt, chỉ quay mắt, mũi)",
"Quay tay khoanh tròn quanh ống kính điện thoại của bạn",
"Lia qua cây thông Noel của shop"
],
"captions": [
"Trend mắt cá đang hot, máy này có sẵn khỏi tải app 📸 – {shop}",
"Noel này chụp mắt cá đi nè | {shop}",
"{shop} hóng trend chụp đang hot bên Trung Quốc"
],
"pins": [
"Noel này bạn muốn chụp ở đâu? 👇",
"Tag đứa bạn hay rủ đi chụp nha!"
],
"note": "",
"push": true
},
{
"id": 29,
"date": "30/12",
"dow": "T4",
"gd": "⭐ Khuyến khích các bài đăng sau",
"pillar": "Soi kỹ",
"angle": "Tự pha màu ảnh ngay trong camera",
"reveal": "helo",
"cats": [
"B"
],
"music": "chill, nhẹ nhàng",
"hooks": [
{
"say": "{op}, khỏi app chỉnh màu, vặn một cái là ra tông phim.",
"text": "Vặn một cái ra tông phim 🎞️"
},
{
"say": "Ai mê chỉnh màu ảnh thì coi cái này nè.",
"text": "Hội mê chỉnh màu vô đây"
},
{
"say": "{op}, bên Trung Quốc đang khoe cách pha màu ảnh trong camera nè.",
"text": "Pha màu ngay trong camera"
}
],
"beats": [
{
"need": [
[
"chinhmau"
]
],
"say": [
"Trước khi chụp, kéo cái bảng này là đổi tông màu.",
"Có cái bảng màu ngay trong camera, kéo thử nè."
],
"text": [
"Kéo bảng màu",
"Đổi tông trước khi chụp"
],
"act": "làm động tác kéo ngón tay"
},
{
"need": [
[
"chinhmau",
"phongcanh"
],
[
"chinhmau"
]
],
"say": [
"Kéo qua là ấm, kéo lại là lạnh.",
"Muốn ảnh vàng ấm hay xanh mát đều được."
],
"text": [
"Ấm ☀️ hay lạnh ❄️",
"Tùy bạn chọn"
],
"act": "nghiêng đầu qua lại"
},
{
"need": [
[
"chinhmau"
],
[
"chupanh"
]
],
"say": [
"Chụp xong là có ảnh đúng gu, khỏi chỉnh thêm.",
"Đúng tông mình thích là bấm, xong luôn."
],
"text": [
"Chụp xong là đẹp",
"Khỏi chỉnh thêm"
],
"act": "giơ ngón cái"
}
],
"ctas": [
{
"say": "Bạn thích màu ảnh nào: rực rỡ, trong trẻo hay trầm ấm?",
"text": "Rực rỡ, trong trẻo hay trầm ấm?"
},
{
"say": "Bạn hay chỉnh ảnh bằng app gì? Comment nha.",
"text": "Bạn chỉnh ảnh bằng gì?"
},
{
"say": "Comment tông màu bạn thích nhất nha.",
"text": "Tông màu bạn thích? 👇"
}
],
"shots": [
"Quay tay xếp 3 tờ giấy màu vàng, xanh, hồng lên quầy",
"Quay tay xoay núm hoặc kéo trượt một món đồ trong shop",
"Quay góc shop có ánh đèn vàng ấm"
],
"captions": [
"Khỏi app chỉnh màu, vặn một cái là ra tông phim 🎞️ – {shop}",
"Hội mê chỉnh màu ảnh coi cái này! | {shop}",
"{shop} hỏi nè: bạn thích màu ảnh nào?"
],
"pins": [
"Rực rỡ, trong trẻo hay trầm ấm? Chọn đi 👇",
"Bạn hay chỉnh ảnh bằng app gì?"
],
"note": "Giao diện camera là tiếng Trung: không phóng to chữ, không giải thích từng nút.",
"push": true
},
{
"id": 30,
"rg": ["HCM"],
"date": "31/12",
"dow": "T5",
"gd": "⭐ Khuyến khích các bài đăng sau",
"pillar": "Bàn tán",
"angle": "Ảnh mắt cá, quá cute",
"reveal": "helo",
"cats": [
"B"
],
"music": "vui, nhịp nhanh",
"hooks": [
{
"say": "{op}, bạn đã chụp ảnh dạng mắt cá chưa? Vote liền!",
"text": "Bạn chụp ảnh mắt cá chưa? 🗳️"
},
{
"say": "Ảnh mắt cá cute quá trời, coi thử nè.",
"text": "Ảnh mắt cá, quá cute 😻"
},
{
"say": "{op}, kiểu ảnh tròn tròn này bạn thử chưa?",
"text": "Thử ảnh tròn tròn chưa?"
}
],
"beats": [
{
"need": [
[
"matca",
"meothat"
],
[
"matca"
]
],
"say": [
"Chụp thú cưng là cute khỏi bàn.",
"Chụp mèo mắt cá ai cũng phải khen."
],
"text": [
"Thú cưng: cute 😻",
"Chụp mèo: 10 điểm"
],
"act": "ôm má"
},
{
"need": [
[
"matca",
"dethuong"
],
[
"matca"
]
],
"say": [
"Chụp đồ chơi cũng tròn xinh.",
"Đồ chơi, mô hình chụp lên vui mắt ghê."
],
"text": [
"Đồ chơi: tròn xinh",
"Vui mắt ghê"
],
"act": "vẽ vòng tròn bằng tay"
},
{
"need": [
[
"matca",
"phongcanh"
],
[
"matca"
]
],
"say": [
"Phong cảnh cũng thành ảnh lạ mắt. Bạn thử chưa?",
"Chụp cảnh đi chơi cũng xinh. Bạn đã chụp kiểu này chưa?"
],
"text": [
"Phong cảnh: lạ mắt",
"Bạn thử chưa? 🗳️"
],
"act": "chỉ tay ra camera"
}
],
"ctas": [
{
"say": "Bình chọn ngay trên video: chụp rồi hay chưa?",
"text": "Vote: chụp rồi / chưa 🗳️"
},
{
"say": "Comment \"Rồi\" hoặc \"Chưa\" nha.",
"text": "Rồi hay Chưa? 👇"
},
{
"say": "Bạn muốn chụp mắt cá con gì nhất? Comment nha.",
"text": "Muốn chụp mắt cá gì nhất?"
}
],
"shots": [
"Quay tay chọn sticker bình chọn trên TikTok",
"Quay tay khoanh tròn quanh ống kính điện thoại của bạn",
"Quay góc quầy có cây thông Noel"
],
"captions": [
"Ảnh mắt cá, quá cute 😻 Bạn chụp thử chưa? – {shop}",
"Bạn đã chụp ảnh dạng mắt cá chưa? Vote đi! 🗳️ | {shop}",
"{shop} hỏi: bạn muốn chụp mắt cá cái gì nhất?"
],
"pins": [
"Chụp rồi hay chưa? Vote đi 👇",
"Bạn muốn chụp mắt cá con gì nhất?"
],
"note": "Dùng sticker bình chọn (Poll) của TikTok.",
"push": true
}
];
window.SUBMIT_SHEET="https://docs.google.com/spreadsheets/d/19MhUHmoJWULYe8p0PhE3ftc78Tw3idDsGZz-lkBJWvc/edit";
