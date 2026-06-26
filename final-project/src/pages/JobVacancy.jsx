import { useEffect, useState } from "react";
import { getJobs } from "../services/api";
import { Link } from "react-router-dom";

const JobVacancy = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const result = await getJobs();

    console.log(result);

    setJobs(result);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <h1 className="text-3xl font-bold mb-10 text-center">
        Lowongan Pekerjaan
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs?.map((item) => (
          <Link to={`/job-vacancy/${item._id}`} key={item._id}>
            <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition">
              <figure className="h-48 overflow-hidden">
                <img
                  src={item.company_image_url}
                  alt={item.company_name}
                  className="w-full h-full object-cover"
                />
              </figure>

              <div className="card-body">
                <h2 className="card-title">{item.title}</h2>

                <p>{item.company_name}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default JobVacancy;
