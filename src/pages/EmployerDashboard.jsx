import { useState, useEffect } from "react";

export default function EmployerDashboard() {
  const [job, setJob] = useState({ title: "", description: "", location: "", skills: "" });
  const [jobs, setJobs] = useState([]);

  const handleChange = (e) => setJob({ ...job, [e.target.name]: e.target.value });

  const createJob = async (e) => {
    e.preventDefault();
    // const payload = { ...job, skills: job.skills.split(",") };
    // const { data } = await API.post("/jobs", payload);
    // setJobs([...jobs, data]);
    // setJob({ title: "", description: "", location: "", skills: "" });
  };

  useEffect(() => {
    API.get("/jobs").then((res) => setJobs(res.data));
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Employer Dashboard</h2>
      <form onSubmit={createJob} className="bg-white shadow-md p-6 rounded-xl mb-6">
        <input className="border p-2 w-full mb-3 rounded" placeholder="Title" name="title" value={job.title} onChange={handleChange} />
        <textarea className="border p-2 w-full mb-3 rounded" placeholder="Description" name="description" value={job.description} onChange={handleChange} />
        <input className="border p-2 w-full mb-3 rounded" placeholder="Location" name="location" value={job.location} onChange={handleChange} />
        <input className="border p-2 w-full mb-3 rounded" placeholder="Skills (comma separated)" name="skills" value={job.skills} onChange={handleChange} />
        <button className="bg-blue-600 text-white p-2 rounded w-full hover:bg-blue-700">Post Job</button>
      </form>

      <h3 className="text-xl font-semibold mb-3">Your Job Posts</h3>
      <div className="space-y-3">
        {jobs.map((j) => (
          <div key={j._id} className="border p-3 rounded shadow-sm">
            <h4 className="font-bold">{j.title}</h4>
            <p>{j.description}</p>
            <p className="text-sm text-gray-500">{j.location}</p>
            <p className="text-sm text-gray-600">Skills: {j.skills.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
