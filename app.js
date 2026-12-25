const list = document.getElementById("jobs");
const search = document.getElementById("search");
const savedList = document.getElementById("saved-jobs");

// Get saved jobs from backend
async function getSavedJobs() {
  const response = await fetch("/api/saved");

  if (!response.ok) {
    throw new Error("Could not load saved jobs");
  }

  return await response.json();
}

// Save a job using POST API
async function saveJob(jobId) {
  const response = await fetch("/api/saved", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ jobId })
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Could not save job");
  }
}

// Remove a job using DELETE API
async function removeJob(jobId) {
  const response = await fetch(
    `/api/saved/${encodeURIComponent(jobId)}`,
    {
      method: "DELETE"
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Could not remove job");
  }
}

// Create job element
function createJob(job, isSaved = false) {
  const li = document.createElement("li");

  li.textContent =
    `${job.title} at ${job.company}, ${job.location}. Rs ${job.stipend.toLocaleString("en-IN")} a month. `;

  const button = document.createElement("button");

  button.textContent = isSaved ? "Remove" : "Save";

  button.addEventListener("click", async () => {
    button.disabled = true;

    try {
      if (isSaved) {
        await removeJob(job.id);
      } else {
        await saveJob(job.id);
      }

      await show(search.value);

    } catch (error) {
      alert(error.message);
      button.disabled = false;
    }
  });

  li.append(button);

  return li;
}

// Display jobs and saved jobs
async function show(query = "") {
  try {
    const [jobsResponse, savedJobs] = await Promise.all([
      fetch(`/api/jobs?q=${encodeURIComponent(query)}`),
      getSavedJobs()
    ]);

    if (!jobsResponse.ok) {
      throw new Error("Could not load jobs");
    }

    const jobs = await jobsResponse.json();

    list.innerHTML = "";
    savedList.innerHTML = "";

    // Display all jobs
    for (const job of jobs) {
      const isSaved = savedJobs.some(
        saved => saved.id === job.id
      );

      list.append(createJob(job, isSaved));
    }

    // Display saved jobs
    for (const job of savedJobs) {
      savedList.append(createJob(job, true));
    }

  } catch (error) {
    console.error(error);
    alert(error.message);
  }
}

// Search jobs
search.addEventListener("input", () => {
  show(search.value);
});

// Initial display
show();