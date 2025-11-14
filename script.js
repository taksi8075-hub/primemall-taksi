document.getElementById('taksiForm').addEventListener('submit', function(e){
    e.preventDefault();
    const isim = document.getElementById('isim').value.trim();
    const telefon = document.getElementById('telefon').value.trim();
    const adres = document.getElementById('adres').value.trim();

    if(isim && telefon && adres){
        const mesaj = `Yeni taksi talebi:%0AAd: ${isim}%0ATelefon: ${telefon}%0AAdres: ${adres}`;
        window.open(`https://wa.me/905333024612?text=${mesaj}`, '_blank');
        this.reset();
    }
});