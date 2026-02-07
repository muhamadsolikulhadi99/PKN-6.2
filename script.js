let suaraBenar = new Audio("audio/benar.mp3");
let suaraSalah = new Audio("audio/salah.mp3");

let statusJawaban = []; // null = belum, true = benar, false = salah


function ucapkan(teks){
    if(!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    setTimeout(()=>{
        let u = new SpeechSynthesisUtterance(teks);
        u.lang = 'id-ID';
        u.rate = 0.9;
        speechSynthesis.speak(u);
    }, 300);
}

// Daftar soal PKn
const soalPKn = [
  { t: "UUD Negara Republik Indonesia Tahun 1945 berfungsi sebagai …", p: ["Hukum dasar tertulis negara","Pedoman sekolah","Lagu kebangsaan"], k: 0 },
  { t: "UUD 1945 digunakan sebagai pedoman agar kehidupan berbangsa berjalan …", p: ["Tertib dan adil","Semena-mena","Bebas"], k: 0 },
  { t: "Salah satu hal yang diatur dalam UUD 1945 adalah …", p: ["Hak dan kewajiban warga negara","Permainan tradisional","Jadwal sekolah"], k: 0 },
  { t: "Contoh penerapan UUD 1945 di sekolah adalah …", p: ["Mengikuti aturan sekolah dengan tertib","Menyontek saat ujian","Membolos pelajaran"], k: 0 },
  { t: "UUD 1945 menjadi dasar dalam penyelenggaraan …", p: ["Kehidupan bernegara","Kegiatan olahraga","Acara keluarga"], k: 0 },
  { t: "Jika aturan dibuat berdasarkan UUD 1945, maka aturan tersebut harus bersifat …", p: ["Adil dan melindungi semua warga","Diskriminatif","Menguntungkan kelompok tertentu"], k: 0 },
  { t: "Hak dan kewajiban warga negara harus dijalankan secara …", p: ["Seimbang","Terpisah","Bebas"], k: 0 },
  { t: "Contoh kewajiban warga negara sesuai UUD 1945 adalah …", p: ["Membayar pajak","Mendapat pendidikan","Mendapat perlindungan"], k: 0 },
  { t: "Jika warga negara melaksanakan kewajiban dengan baik, maka kehidupan negara akan …", p: ["Tertib","Kacau","Bermasalah"], k: 0 },
  { t: "UUD 1945 berlaku untuk …", p: ["Seluruh rakyat Indonesia","Anak-anak saja","Orang dewasa saja"], k: 0 },
  { t: "Aturan yang dibuat negara harus sesuai dengan …", p: ["Nilai UUD 1945","Keinginan penguasa","Kebiasaan masyarakat"], k: 0 },
  { t: "Salah satu tujuan dibuatnya UUD 1945 adalah untuk menciptakan …", p: ["Ketertiban","Persaingan","Ketakutan"], k: 0 },
  { t: "UUD 1945 juga mengatur tentang …", p: ["Sistem pemerintahan","Seragam sekolah","Jadwal ujian"], k: 0 },
  { t: "Sikap taat aturan merupakan wujud …", p: ["Pengamalan UUD 1945","Pelanggaran UUD","Pengabaian hukum"], k: 0 },
  { t: "Jika setiap warga menaati UUD 1945, maka kehidupan masyarakat menjadi …", p: ["Damai dan tertib","Tidak teratur","Penuh konflik"], k: 0 },
  { t: "UUD 1945 berisi aturan yang bersifat …", p: ["Mengikat","Sementara","Opsional"], k: 0 },
  { t: "Melanggar aturan hukum berarti melanggar …", p: ["UUD 1945","Norma agama","Kebiasaan"], k: 0 },
  { t: "UUD 1945 menjadi pedoman dalam membuat …", p: ["Undang-undang","Cerita rakyat","Lagu daerah"], k: 0 },
  { t: "Peraturan sekolah yang adil mencerminkan nilai …", p: ["UUD 1945","Kebiasaan","Kesopanan"], k: 0 },
  { t: "Menghormati hak orang lain merupakan pengamalan …", p: ["UUD 1945","Pelanggaran hukum","Sikap acuh"], k: 0 },
  { t: "Norma adalah aturan yang digunakan untuk …", p: ["Menjaga ketertiban","Membatasi kebebasan","Menimbulkan konflik"], k: 0 },
  { t: "Tujuan norma dalam masyarakat adalah menciptakan kehidupan yang …", p: ["Tertib dan rukun","Bebas tanpa aturan","Kacau","Tidak terarah"], k: 0 },
  { t: "Jika tidak ada norma, kehidupan masyarakat akan …", p: ["Tidak tertib","Tertib","Teratur"], k: 0 },
  { t: "Norma dibuat agar perilaku manusia tidak …", p: ["Merugikan orang lain","Saling menghormati","Membantu sesama","Bekerja sama"], k: 0 },
  { t: "Satu peristiwa dapat berkaitan dengan …", p: ["Dua atau lebih norma","Norma hukum saja","Satu norma saja"], k: 0 },
  { t: "Norma hukum dibuat oleh …", p: ["Lembaga resmi negara","Tokoh masyarakat","Keluarga","Teman sebaya"], k: 0 },
  { t: "Norma hukum bersifat …", p: ["Memaksa","Tidak tertulis","Sukarela"], k: 0 },
  { t: "Ciri utama norma hukum adalah memiliki …", p: ["Sanksi tegas","Nasihat","Teguran ringan","Pujian"], k: 0 },
  { t: "Mematuhi rambu lalu lintas termasuk norma …", p: ["Hukum","Agama","Kesusilaan"], k: 0 },
  { t: "Orang yang melanggar norma hukum akan mendapat …", p: ["Sanksi hukum","Hadiah","Pujian","Tepuk tangan"], k: 0 },
  { t: "Membayar pajak tepat waktu merupakan contoh …", p: ["Norma hukum","Hak warga negara","Norma agama"], k: 0 },
  { t: "Norma hukum bertujuan menciptakan …", p: ["Keadilan sosial","Ketidakadilan","Ketakutan"], k: 0 },
  { t: "Jika seseorang melanggar hukum pajak, maka dapat dikenai …", p: ["Sanksi","Pujian","Hadiah","Penghargaan"], k: 0 },
  { t: "Norma hukum bersifat tertulis berarti …", p: ["Ada dalam peraturan resmi","Disampaikan lisan","Tidak jelas"], k: 0 },
  { t: "Mengurus izin usaha sebelum beroperasi termasuk norma …", p: ["Hukum","Agama","Kesusilaan","Kesopanan"], k: 0 },
  { t: "Norma hukum berlaku untuk …", p: ["Semua warga negara","Orang tertentu","Anak-anak"], k: 0 },
  { t: "Tujuan norma hukum adalah melindungi …", p: ["Kepentingan masyarakat","Kelompok tertentu","Diri sendiri","Orang kaya"], k: 0 },
  { t: "Tidak melakukan kekerasan fisik termasuk ketaatan terhadap …", p: ["Norma hukum","Norma kesopanan","Norma kebiasaan"], k: 0 },
  { t: "Jika aturan dibuat negara dan memiliki sanksi tegas, maka termasuk …", p: ["Norma hukum","Norma agama","Norma kesusilaan","Norma kesopanan"], k: 0 },
  { t: "Norma hukum harus dipatuhi karena bersifat …", p: ["Memaksa","Pilihan","Pribadi"], k: 0 },
  { t: "Norma yang bersumber dari ajaran Tuhan disebut norma …", p: ["Agama","Hukum","Kesopanan"], k: 0 },
  { t: "Sanksi norma agama bersifat …", p: ["Pahala dan dosa","Denda","Penjara"], k: 0 },
  { t: "Melaksanakan ibadah sesuai agama merupakan contoh norma …", p: ["Agama","Hukum","Kesusilaan"], k: 0 },
  { t: "Norma kesusilaan bersumber dari …", p: ["Hati nurani","Negara","Kebiasaan"], k: 0 },
  { t: "Sanksi norma kesusilaan berupa …", p: ["Rasa bersalah","Penjara","Denda"], k: 0 },
  { t: "Menepati janji termasuk norma …", p: ["Kesusilaan","Hukum","Agama","Kesopanan"], k: 0 },
  { t: "Norma kesopanan bersumber dari …", p: ["Kebiasaan masyarakat","Kitab suci","Hati nurani"], k: 0 },
  { t: "Berbicara dengan bahasa santun termasuk norma …", p: ["Kesopanan","Hukum","Agama"], k: 0 },
  { t: "Sanksi norma kesopanan biasanya berupa …", p: ["Teguran sosial","Penjara","Denda"], k: 0 },
  { t: "Norma kesopanan bersifat relatif artinya …", p: ["Berbeda tiap daerah","Sama di semua tempat","Bersifat mutlak"], k: 0 },
  { t: "Berpakaian sopan di sekolah merupakan contoh norma …", p: ["Kesopanan","Hukum","Agama","Kesusilaan"], k: 0 },
  { t: "Tidak mencuri barang orang lain termasuk norma …", p: ["Kesusilaan","Kesopanan","Kebiasaan"], k: 0 },
  { t: "Menolong sesama dapat termasuk norma …", p: ["Agama dan kesusilaan","Hukum saja","Kesopanan saja"], k: 0 },
  { t: "Membayar pajak termasuk norma …", p: ["Hukum","Agama","Kesusilaan"], k: 0 },
  { t: "Berbicara sopan kepada guru termasuk norma …", p: ["Kesopanan","Hukum","Agama"], k: 0 },
  { t: "Norma yang mengatur hubungan manusia dengan Tuhan adalah …", p: ["Agama","Hukum","Kesusilaan"], k: 0 },
  { t: "Norma kesusilaan mendorong manusia untuk berbuat …", p: ["Baik","Curang","Bebas"], k: 0 },
  { t: "Norma kesopanan bertujuan menjaga …", p: ["Pergaulan hidup","Keamanan negara","Sistem hukum"], k: 0 },
  { t: "Mengucapkan salam saat bertemu merupakan norma …", p: ["Kesopanan","Hukum","Agama"], k: 0 },
  { t: "Norma agama bersifat mutlak artinya …", p: ["Wajib bagi pemeluknya","Bisa berubah","Tidak mengikat"], k: 0 },
  { t: "Jika seseorang melanggar norma kesopanan, biasanya akan mendapat …", p: ["Teguran","Hukuman penjara","Denda besar"], k: 0 },
  { t: "Norma kesusilaan berkaitan erat dengan …", p: ["Hati nurani","Hukum negara","Peraturan tertulis"], k: 0 },
  { t: "Tidak menyakiti orang lain merupakan norma …", p: ["Kesusilaan","Kesopanan","Hukum"], k: 0 },
  { t: "Norma agama mendorong manusia untuk hidup …", p: ["Bermoral","Egois","Bebas tanpa aturan"], k: 0 },
  { t: "Norma yang sanksinya berupa rasa malu adalah …", p: ["Kesusilaan","Hukum","Agama"], k: 0 },
  { t: "Norma hukum berbeda dengan norma lain karena dibuat oleh …", p: ["Negara","Keluarga","Masyarakat"], k: 0 },
  { t: "Jika seseorang jujur karena suara hati, maka ia menaati norma …", p: ["Kesusilaan","Hukum","Agama"], k: 0 },
  { t: "Norma diperlukan agar kehidupan masyarakat menjadi …", p: ["Rukun","Bebas","Kacau"], k: 0 },
  { t: "Norma hukum, agama, kesusilaan, dan kesopanan saling …", p: ["Melengkapi","Bertentangan","Meniadakan"], k: 0 },
  { t: "Mematuhi norma menunjukkan sikap …", p: ["Tanggung jawab","Egois","Acuh"], k: 0 },
  { t: "Hak anak diatur dalam UUD 1945 Pasal …", p: ["28B ayat (2)","27","30"], k: 0 },
  { t: "Setiap anak berhak atas …", p: ["Kelangsungan hidup","Kekayaan","Kekuasaan"], k: 0 },
  { t: "Anak harus dilindungi dari …", p: ["Kekerasan dan diskriminasi","Pendidikan","Tanggung jawab"], k: 0 },
  { t: "Pihak yang wajib melindungi hak anak adalah …", p: ["Negara, keluarga, dan masyarakat","Negara saja","Keluarga saja"], k: 0 },
  { t: "Diskriminasi terhadap anak berarti …", p: ["Membeda-bedakan secara tidak adil","Memberi kasih sayang","Memberi perlindungan"], k: 0 },
  { t: "Musyawarah bertujuan untuk mencapai …", p: ["Keputusan bersama","Perdebatan","Kemenangan pribadi"], k: 0 },
  { t: "Dalam musyawarah, semua peserta memiliki kedudukan yang …", p: ["Sama","Berbeda","Bertingkat"], k: 0 },
  { t: "Sikap yang baik saat musyawarah adalah …", p: ["Menghargai pendapat","Membentak","Memaksakan kehendak"], k: 0 },
  { t: "Menerima hasil musyawarah dengan lapang dada menunjukkan sikap …", p: ["Tanggung jawab","Egois","Pemarah"], k: 0 },
  { t: "Tahap pertama dalam pengambilan keputusan adalah …", p: ["Mengidentifikasi masalah","Melaksanakan keputusan","Evaluasi"], k: 0 },
  { t: "Musyawarah dilakukan untuk menyelesaikan masalah secara …", p: ["Damai","Paksa","Sepihak"], k: 0 },
  { t: "Dalam menyampaikan pendapat, sebaiknya menggunakan …", p: ["Akal sehat dan sopan","Bahasa kasar","Emosi"], k: 0 },
  { t: "Kebebasan berpendapat harus disertai …", p: ["Tanggung jawab","Amarah","Kepentingan pribadi"], k: 0 },
  { t: "Menghormati hak orang lain dalam berpendapat merupakan sikap …", p: ["Demokratis","Egois","Acuh"], k: 0 },
  { t: "Dalam musyawarah tidak boleh …", p: ["Memaksakan kehendak","Mendengarkan","Berdiskusi"], k: 0 },
  { t: "Keputusan hasil musyawarah harus …", p: ["Dilaksanakan bersama","Diabaikan","Ditolak","Diperdebatkan terus"], k: 0 },
  { t: "Musyawarah mencerminkan nilai …", p: ["Kemanusiaan dan kerakyatan","Ketuhanan saja","Keadilan saja"], k: 0 },
  { t: "Dalam bermusyawarah, pendapat sebaiknya disampaikan berdasarkan …", p: ["Fakta dan data","Perasaan","Emosi"], k: 0 },
  { t: "Musyawarah di kelas dapat dilakukan untuk …", p: ["Memilih ketua kelas","Berkelahi","Membolos"], k: 0 },
  { t: "Menghormati keputusan bersama menunjukkan sikap …", p: ["Tanggung jawab","Egois","Malas"], k: 0 },
  { t: "Hak anak untuk tumbuh dan berkembang berarti anak berhak …", p: ["Mendapat pendidikan dan kasih sayang","Bekerja keras","Mencari uang"], k: 0 },
  { t: "Kekerasan terhadap anak merupakan pelanggaran …", p: ["Hak anak","Kebiasaan","Kesopanan"], k: 0 },
  { t: "Anak yang diperlakukan adil akan tumbuh menjadi pribadi yang …", p: ["Percaya diri","Takut","Pemarah"], k: 0 },
  { t: "Musyawarah harus dilandasi semangat …", p: ["Kekeluargaan","Persaingan","Permusuhan"], k: 0 },
  { t: "Menghargai perbedaan pendapat menunjukkan sikap …", p: ["Demokratis","Egois","Acuh"], k: 0 },
  { t: "Melaksanakan hasil keputusan merupakan tahap …", p: ["Setelah keputusan diambil","Awal","Tengah"], k: 0 },
  { t: "Evaluasi dilakukan untuk mengetahui …", p: ["Keberhasilan keputusan","Kesalahan orang lain","Siapa yang salah"], k: 0 },
  { t: "Musyawarah yang baik mengutamakan kepentingan …", p: ["Bersama","Pribadi","Kelompok kecil"], k: 0 },
  { t: "Menyampaikan pendapat di media sosial juga harus memperhatikan …", p: ["Etika dan hukum","Emosi","Kepentingan pribadi"], k: 0 },
  { t: "Melaksanakan norma dan musyawarah menunjukkan sikap sebagai warga negara yang …", p: ["Bertanggung jawab","Egois","Acuh"], k: 0 }

];
// Fungsi acak soal agar total 100
function acakSoal(daftarSoal, total=100){
    let hasil=[];
    while(hasil.length<total){
        let s=daftarSoal[Math.floor(Math.random()*daftarSoal.length)];
        if(!hasil.includes(s)) hasil.push(s);
        if(hasil.length===daftarSoal.length) break;
    }
    while(hasil.length<total){
        hasil.push(daftarSoal[Math.floor(Math.random()*daftarSoal.length)]);
    }
    return hasil;
}

let soal=[]; // nanti berisi 100 soal acak
let totalSoal=100;
let i=0, benar=0, salah=0;
let waktuMulai, namaSiswa="";
let kotakSoal=[];

// ===== Mulai Kuis =====
document.getElementById("mulaiBtn").addEventListener("click", function(){
    const input = document.getElementById("namaSiswaInput");
    if(input.value.trim()===""){ 
        alert("Masukkan nama siswa!"); 
        return; 
    }
    namaSiswa = input.value.trim();
    document.getElementById("namaSertifikat").textContent = namaSiswa;

    const teksSambutan = `Assalamualaikum ${namaSiswa}! Mari Belajar PKn Bersama Pak Solihul.Tentang UUD 1945, Norma, Hak dan Musyawarah. Semoga belajar dengan semangat dan menyenangkan!..Aamiin`;
    
    document.getElementById("kataSambutan").textContent = teksSambutan;
    ucapkan(teksSambutan);

    document.getElementById("halaman1").style.display="none";
    document.getElementById("halaman2").style.display="flex";

    i = 0; benar = 0; salah = 0;
    waktuMulai = new Date();
    soal = acakSoal(soalPKn, totalSoal);
    statusJawaban = new Array(totalSoal).fill(null);


    buatProgressTracker();
    tampilSoal();
});

// ===== Tampil Soal =====
function tampilSoal(){
    document.getElementById("soal").textContent = `${i+1}. ${soal[i].t}`;
    const tombol = document.querySelectorAll("#pilihan button");

    tombol.forEach((btn,index)=>{
        btn.textContent = soal[i].p[index];
        btn.disabled = false;
        btn.classList.remove("blink-green","blink-red"); 
    });

    document.getElementById("feedback").textContent="";
    document.getElementById("infoSkor").textContent =
        `Soal: ${i+1} / ${totalSoal} | Benar: ${benar} | Salah: ${salah}`;

    updateProgress();
}

// ===== Cek Jawaban =====
function cekJawaban(btn){
    const semuaBtn = document.querySelectorAll("#pilihan button");
    semuaBtn.forEach(b => b.disabled = true);

    let jawabanAnak = btn.textContent;
    let jawabanBenar = soal[i].p[soal[i].k];
    if(statusJawaban[i] !== null) return; // cegah jawab ulang


    btn.classList.remove("blink-green","blink-red");

    if(jawabanAnak === jawabanBenar){
        benar++;
        statusJawaban[i] = true;
        if(suaraBenar) suaraBenar.play();
        document.getElementById("feedback").textContent="Benar! 🎉";
        document.getElementById("feedback").style.color="#00c853";
        void btn.offsetWidth;
        btn.classList.add("blink-green");
        updateProgressJawaban(i,true);
    }else{
        salah++;
        statusJawaban[i] = false;
        if(suaraSalah) suaraSalah.play();
        if(navigator.vibrate) navigator.vibrate(200);
        document.getElementById("feedback").textContent =
            `Salah 😢 Jawaban benar: ${jawabanBenar}`;
        document.getElementById("feedback").style.color = "#ffab00";
        void btn.offsetWidth;
        btn.classList.add("blink-red");

        document.querySelectorAll("#pilihan button").forEach(b=>{
            if(b.textContent === jawabanBenar){
                b.classList.add("blink-green");
            }
        });

        updateProgressJawaban(i,false);
    }

    document.getElementById("infoSkor").textContent =
        `Soal: ${i+1} / ${totalSoal} | Benar: ${benar} | Salah: ${salah}`;

    let next = statusJawaban.findIndex((v, idx) => v === null && idx > i);

    if(next !== -1){
        i = next;
        setTimeout(tampilSoal,1200);
    }else{
        setTimeout(selesaiUjian,1200);
    }
} // ← INI WAJIB (penutup cekJawaban)



// ===== Selesai Ujian =====
function selesaiUjian(){
    document.getElementById("halaman2").style.display="none";
    document.getElementById("halaman3").style.display="flex";

    let waktuSelesai = new Date();
    let durasiDetik = Math.floor((waktuSelesai - waktuMulai)/1000);
    let menit = Math.floor(durasiDetik/60);
    let detik = durasiDetik%60;
    let durasiText = `${menit} menit ${detik} detik`;

    let predikat;
    if(benar>=90) predikat="A (Sangat Baik)";
    else if(benar>=75) predikat="B (Baik)";
    else if(benar>=60) predikat="C (Cukup)";
    else predikat="D (Perlu Latihan)";

    document.getElementById("sertifBenar").textContent = benar;
    document.getElementById("sertifSalah").textContent = salah;
    document.getElementById("sertifSkor").textContent = `${benar} / ${totalSoal}`;
    document.getElementById("sertifPredikat").textContent = predikat;
    document.getElementById("durasiSertifikat").textContent = durasiText;
    document.getElementById("tanggalSertifikat").textContent = "Tanggal: " + waktuSelesai.toLocaleDateString('id-ID')+' '+waktuSelesai.toLocaleTimeString('id-ID');

    document.getElementById("sambutanSertifikat").textContent =
    `Selamat ya, ${namaSiswa}! 
    Kamu telah berhasil menyelesaikan pembelajaran dan mendapatkan Sertifikat Belajar. 
    Teruslah semangat belajar, patuh kepada guru dan orang tua, serta menjadi anak yang berakhlak baik dan berprestasi.Aamiin`;
    const teksSertifikat =
    `Selamat ya, ${namaSiswa}!
    Kamu telah berhasil menyelesaikan pembelajaran dan mendapatkan Sertifikat Belajar.
    Teruslah semangat belajar, patuh kepada guru dan orang tua, serta menjadi anak yang berakhlak baik dan berprestasi.`;

    document.getElementById("sambutanSertifikat").textContent = teksSertifikat;
    ucapkan(teksSertifikat);


}

// ===== Cetak Sertifikat =====
document.getElementById("cetakBtn").addEventListener("click",function(){
    this.style.display="none";
    window.print();
    this.style.display="inline-block";
});

// ===== Progress Tracker =====
function buatProgressTracker(){
    const progressDiv = document.getElementById("progress");
    progressDiv.innerHTML = "";
    kotakSoal = [];
    for(let idx=0; idx<soal.length; idx++){
        let box = document.createElement("div");
        box.className = "kotak-soal";
        box.textContent = idx + 1;
        box.addEventListener("click", ()=>gotoSoal(idx));
        progressDiv.appendChild(box);
        kotakSoal.push(box);
    }
}

function gotoSoal(idx){
    i = idx;
    tampilSoal();
}

function updateProgress(){
    kotakSoal.forEach((b,j)=>{
        b.classList.remove("saatIni");
        if(j===i) b.classList.add("saatIni");
    });
}

function updateProgressJawaban(idx, isBenar){
    const box = kotakSoal[idx];
    if(isBenar) box.classList.add("benar");
    else box.classList.add("salah");
}

// ===== Navigasi Next / Prev =====
document.getElementById("prevBtn").addEventListener("click", ()=>{
    if(i>0){ i--; tampilSoal(); }
});
document.getElementById("nextBtn").addEventListener("click", ()=>{
    if(i<soal.length-1){ i++; tampilSoal(); }
});
