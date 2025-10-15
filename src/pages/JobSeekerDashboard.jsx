import { useEffect, useState } from "react";

export default function JobSeekerDashboard() {
  const [skills, setSkills] = useState("");
  const [resume, setResume] = useState(null);
  const [jobs, setJobs] = useState([]);

  const updateSkills = async () => {
    await API.post("/users/skills", { skills: skills.split(",") });
    alert("Skills updated!");
  };

  const uploadResume = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("resume", resume);
    await API.post("/users/resume", formData);
    alert("Resume uploaded!");
  };

  const applyJob = async (jobId) => {
    await API.post(`/jobs/${jobId}/apply`);
    alert("Applied successfully!");
  };

  useEffect(() => {
    API.get("/jobs").then((res) => setJobs(res.data));
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Job Seeker Dashboard</h2>

      <div className="bg-white shadow-md p-6 rounded-xl mb-6">
        <h3 className="font-bold mb-2">Update Skills</h3>
        <input className="border p-2 w-full mb-3 rounded" placeholder="e.g. React, Node, MongoDB" value={skills} onChange={(e) => setSkills(e.target.value)} />
        <button onClick={updateSkills} className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 w-full">Save Skills</button>
      </div>

      <form onSubmit={uploadResume} className="bg-white shadow-md p-6 rounded-xl mb-6">
        <h3 className="font-bold mb-2">Upload Resume</h3>
        <input type="file" onChange={(e) => setResume(e.target.files[0])} className="mb-3" />
        <button className="bg-green-600 text-white p-2 rounded hover:bg-green-700 w-full">Upload</button>
      </form>

      <h3 className="text-xl font-semibold mb-3">Available Jobs</h3>
      <div className="space-y-3">
        {jobs.map((job) => (
          <div key={job._id} className="border p-3 rounded shadow-sm">
            <h4 className="font-bold">{job.title}</h4>
            <p>{job.description}</p>
            <p className="text-sm text-gray-500">{job.location}</p>
            <p className="text-sm text-gray-600">Skills: {job.skills.join(", ")}</p>
            <button onClick={() => applyJob(job._id)} className="mt-2 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
}
