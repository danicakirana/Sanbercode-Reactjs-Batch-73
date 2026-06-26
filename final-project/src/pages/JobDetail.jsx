import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getJobById } from "../services/api";

const JobDetail = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);

  useEffect(() => {
    fetchDetail();
  }, []);

  const fetchDetail = async () => {
    const result = await getJobById(id);

    setJob(result);
  };

  // loading
  if (!job) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      {/* CARD */}
      <div className="card bg-base-100 shadow-xl">
        {/* IMAGE */}
        <figure className="h-72 overflow-hidden">
          <img
            src={job.company_image_url}
            alt={job.company_name}
            className="w-full h-full object-cover"
          />
        </figure>

        {/* CONTENT */}
        <div className="card-body">
          {/* TITLE */}
          <h1 className="text-4xl font-bold">{job.title}</h1>

          {/* COMPANY */}
          <div className="space-y-2 mt-4">
            <p>
              <span className="font-bold">Perusahaan:</span> {job.company_name}
            </p>

            <p>
              <span className="font-bold">Kota:</span> {job.company_city}
            </p>

            <p>
              <span className="font-bold">Tipe:</span> {job.job_type}
            </p>

            <p>
              <span className="font-bold">Status:</span>{" "}
              {job.job_status === 1 ? "Dibuka" : "Ditutup"}
            </p>

            <p>
              <span className="font-bold">Tenure:</span> {job.job_tenure}
            </p>

            <p>
              <span className="font-bold">Gaji:</span> Rp{" "}
              {job.salary_min.toLocaleString()}
              {" - "}
              Rp {job.salary_max.toLocaleString()}
            </p>
          </div>

          {/* DESCRIPTION */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-3">Deskripsi Pekerjaan</h2>

            <p>{job.job_description}</p>
          </div>

          {/* QUALIFICATION */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-3">Kualifikasi</h2>

            <p>{job.job_qualification}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
