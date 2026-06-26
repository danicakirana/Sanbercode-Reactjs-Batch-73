console.log("Soal 1");

const predikatNilai = (nilai) => {
  if (nilai >= 80) {
    return "A (Sangat Baik)";
  } else if (nilai >= 70) {
    return "B (Baik)";
  } else if (nilai >= 60) {
    return "C (Cukup)";
  } else if (nilai >= 50) {
    return "D (Kurang)";
  } else {
    return "E (Error)";
  }
};

console.log(predikatNilai(94));
console.log(predikatNilai(77));
console.log(predikatNilai(63));
console.log(predikatNilai(54));
console.log(predikatNilai(30));

console.log("Soal 2");

const trafficLight = (string) => {
  switch (string) {
    case "red":
      return "berhenti";
    case "yellow":
      return "hati-hati";
    case "green":
      return "berjalan";
  }
};

console.log(trafficLight("red"));
console.log(trafficLight("yellow"));
console.log(trafficLight("green"));

console.log("Soal 3");

let angka = 2;

console.log(angka === 2 ? "angka nya 2" : "bukan angka 2");
