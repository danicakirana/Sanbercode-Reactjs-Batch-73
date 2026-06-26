import { Link } from "react-router-dom";

const JobList = ({ jobs }) => {
  return (
    <div className="max-w-7xl mx-auto px-5 py-16">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold">Lowongan Terbaru</h2>
      </div>

      {/* kalau data kosong */}
      {jobs.length === 0 && (
        <div className="text-center text-gray-500">
          Lowongan tidak ditemukan
        </div>
      )}

      {/* GRID */}
      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
      >
        {jobs?.map((item) => (
          <Link to={`/job-vacancy/${item._id}`} key={item._id}>
            <div
              className="
                card
                bg-base-100
                shadow-xl
                hover:shadow-2xl
                transition
                duration-300
                h-full
              "
            >
              <figure className="h-48 overflow-hidden">
                <img
                  src={item.company_image_url}
                  alt={item.company_name}
                  className="w-full h-full object-cover"
                />
              </figure>

              <div className="card-body">
                <h2 className="card-title">{item.title}</h2>

                <p className="font-semibold">{item.company_name}</p>

                <p>{item.company_city}</p>

                <div className="flex gap-2 flex-wrap">
                  <div className="badge badge-primary">{item.job_type}</div>

                  <div className="badge badge-secondary">{item.job_tenure}</div>
                </div>

                <p className="text-sm line-clamp-3 mt-3">
                  {item.job_description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default JobList;
