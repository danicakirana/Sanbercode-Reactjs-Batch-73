import { useEffect, useState } from "react";

import Hero from "../components/Hero";
import JobList from "../components/JobList";

import { getJobs } from "../services/api";

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const result = await getJobs();

    setJobs(result);
  };

  // FILTER
  const filteredJobs = jobs.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <Hero search={search} setSearch={setSearch} />

      <JobList jobs={filteredJobs} />
    </div>
  );
};

export default Home;
