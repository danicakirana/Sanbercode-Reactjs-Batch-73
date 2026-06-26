const Hero = ({ search, setSearch }) => {
  return (
    <div className="hero min-h-[80vh] bg-base-200 px-5">
      <div className="hero-content text-center">
        <div className="max-w-2xl">
          <h1
            className="
              text-3xl
              md:text-5xl
              font-bold
              leading-tight
            "
          >
            Temukan Pekerjaan Impianmu
          </h1>

          <p className="py-6 text-sm md:text-lg">
            Cari berbagai lowongan pekerjaan terbaik dari perusahaan terpercaya
            dengan mudah dan cepat.
          </p>

          {/* SEARCH */}
          <div
            className="
              flex
              flex-col
              md:flex-row
              gap-3
              justify-center
            "
          >
            <input
              type="text"
              placeholder="Cari lowongan..."
              className="
                input
                input-bordered
                w-full
                md:w-96
              "
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button className="btn btn-primary">Cari Lowongan</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
