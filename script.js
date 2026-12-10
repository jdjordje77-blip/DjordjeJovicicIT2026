let automobili = [
    "Golf 7",
    "Audi A4",
    "BMW 320d",
    "Passat B8"
];

automobili.push("Mercedes C220");
automobili.sort();

function velikaSlova(tekst) {
    return tekst.toUpperCase();
}

function proveriDuzinu(tekst) {
    return tekst.length >= 3;
}

function prikaziAkciju() {

    let container = document.getElementById("akcija");

    for (let i = 0; i < automobili.length; i++) {

        let p = document.createElement("p");

        p.innerHTML = automobili[i] + " - Akcijska cena!";

        p.style.padding = "8px";
        p.style.margin = "5px 0";
        p.style.backgroundColor = "#f2f2f2";
        p.style.borderRadius = "5px";

        container.appendChild(p);
    }
}

prikaziAkciju();

document.getElementById("kontaktForma").addEventListener("submit", function(e) {

    e.preventDefault();

    let ime = document.getElementById("ime").value;
    let email = document.getElementById("email").value;
    let poruka = document.getElementById("poruka").value;

    let rezultat = document.getElementById("rezultat");

    if (proveriDuzinu(ime)) {

        rezultat.innerHTML =
        "Hvala " + velikaSlova(ime) +
        ", vaša poruka je uspešno poslata.";

        rezultat.style.color = "green";
        rezultat.style.fontSize = "22px";
        rezultat.style.fontWeight = "bold";
        rezultat.style.marginTop = "15px";

    } else {

        rezultat.innerHTML =
        "Ime mora imati minimum 3 slova.";

        rezultat.style.color = "red";
        rezultat.style.fontSize = "20px";
        rezultat.style.fontWeight = "bold";
        rezultat.style.marginTop = "15px";
    }

});

document.getElementById("rezultat").addEventListener("mouseover", function() {

    this.style.backgroundColor = "yellow";
    this.style.padding = "10px";
});

document.getElementById("rezultat").addEventListener("mouseout", function() {

    this.style.backgroundColor = "transparent";
});