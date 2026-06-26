console.log("Soal 1");

function greetings(nama) {
  let namaKapital = nama.charAt(0).toUpperCase() + nama.slice(1);
  return `Halo ${namaKapital} selamat datang di sanbercode`;
}

console.log(greetings("rezky"));
console.log(greetings("budi"));
console.log(greetings("randi"));
console.log(greetings("ahmad"));

console.log("Soal 2");

function kalikan(num1, num2) {
  return num1 * num2;
}

console.log(kalikan(2, 2));
console.log(kalikan(9, 2));
console.log(kalikan(5, 5));
console.log(kalikan(6, 8));
