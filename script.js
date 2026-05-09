const form = document.getElementById("formPendaftaran");
const hasil = document.getElementById("hasil");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let kode = document.getElementById("kode").value;
    let nama = document.getElementById("nama").value;
    let tempat = document.getElementById("tempat").value;
    let tanggal = document.getElementById("tanggal").value;
    let jk = document.getElementById("jk").value;
    let ortu = document.getElementById("ortu").value;

    let mat = parseInt(document.getElementById("mat").value);
    let ing = parseInt(document.getElementById("ing").value);
    let umum = parseInt(document.getElementById("umum").value);

    let rata = (mat + ing + umum) / 3;

    let keterangan = "";

    if(rata >= 70){
        keterangan = "LULUS";
    }else if(rata >= 60){
        keterangan = "CADANGAN";
    }else{
        keterangan = "TIDAK LULUS";
    }

    let tempatTes = "";

    if(kode.charAt(0).toUpperCase() == "A"){
        tempatTes = "Gedung A";
    }else if(kode.charAt(0).toUpperCase() == "B"){
        tempatTes = "Gedung B";
    }else if(kode.charAt(0).toUpperCase() == "V"){
        tempatTes = "Viktor";
    }else{
        tempatTes = "Tidak Ada";
    }

    hasil.innerHTML += `
        <tr>
            <td>${kode}</td>
            <td>${nama}</td>
            <td>${tempat}</td>
            <td>${jk}</td>
            <td>${tanggal}</td>
            <td>${ortu}</td>
            <td>${tempatTes}</td>
            <td>${mat}</td>
            <td>${ing}</td>
            <td>${umum}</td>
            <td>${rata.toFixed(2)}</td>
            <td>${keterangan}</td>
        </tr>
    `;

    form.reset();

});