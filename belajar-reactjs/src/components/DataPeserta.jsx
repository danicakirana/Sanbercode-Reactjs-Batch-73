import "./DataPeserta.css";

function DataPeserta({ name, email, alamat }) {
  return (
    <div className="card">
      <h2>Nama Saya Adalah {name}</h2>
      <p>{email}</p>
      <p>Beralamat di {alamat}</p>
    </div>
  );
}

export default DataPeserta;