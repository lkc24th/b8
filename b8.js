//1
const thuVien = {
    danhSachSach: [],

    //2
    themSach: function(tieuDe, tacGia, namXuatBan) {
        const sachMoi = {
            tieuDe: tieuDe,
            tacGia: tacGia,
            namXuatBan: namXuatBan,
            daMuon: false
        };
        this.danhSachSach.push(sachMoi);
        console.log(`Sách đã thêm: ${tieuDe}`);
        console.log("");
    },

    //3
    timSach: function(tieuDe) {
        for (let sach of this.danhSachSach) {
            if (sach.tieuDe === tieuDe) {
                return sach;
            }
        }
        return null;
        console.log("");
    },

    //4
    muonSach: function(tieuDe) {
        const sach = this.timSach(tieuDe);
        if (sach) {
            if (!sach.daMuon) {
                sach.daMuon = true;
                console.log(`Đã mượn được: "${sach.tieuDe}"`);
            } else {
                console.log(`Sách "${sach.tieuDe}" đã được mượn trước đó.`);
            }
        } else {
            console.log(`không tìm thấy sách có tiêu đề "${tieuDe}".`);
        }
        console.log("");
    }
};

thuVien.themSach("aaaaaa", "AAAAAAA", 1122);
thuVien.themSach("bdsc", "sds", 2122);
thuVien.themSach("cccccc", "CCCCC", 6246);
console.log("Danh sách sách:", thuVien.danhSachSach);
thuVien.muonSach("aaaaaa");
thuVien.muonSach("aaaaaa");
thuVien.muonSach("my hâm hấp");