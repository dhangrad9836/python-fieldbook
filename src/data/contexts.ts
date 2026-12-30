import type { Exercise } from './types';

export type { Exercise };

/** Standard prelude for labs that use the bundled 72-row job postings dataset. */
export const DATASET_CONTEXT = `import pandas as pd

jobs = pd.read_csv("data/jobs.csv", parse_dates=["job_posted_date"])
jobs["job_work_from_home"] = jobs["job_work_from_home"].astype(str).str.lower().eq("true")
jobs["job_health_insurance"] = jobs["job_health_insurance"].astype(str).str.lower().eq("true")
jobs["job_no_degree_mention"] = jobs["job_no_degree_mention"].astype(str).str.lower().eq("true")
`;

export const DATASET_LABEL = 'Loads data/jobs.csv (72 postings) into jobs and parses dates and booleans.';

/** A small table used in the first pandas chapter. */
export const JOBS_INTRO = `import pandas as pd

jobs = pd.DataFrame({
    "job_title": ["Data Analyst", "Data Engineer", "Data Scientist", "Analytics Engineer", "BI Developer", "Senior Data Engineer", "ML Engineer", "Cloud Engineer"],
    "job_location": ["Austin, TX", "Remote", "New York, NY", "London", "Toronto", "Remote", "Berlin", "Seattle, WA"],
    "search_location": ["United States", "United States", "United States", "United Kingdom", "Canada", "United States", "Germany", "United States"],
})
`;

export const JOBS_INTRO_LABEL = 'Loads an 8-row sample table into jobs.';

/** Full CSV without parsed dates, for the row-label selection lab. */
export const JOBS_CSV_CONTEXT = `import pandas as pd

jobs = pd.read_csv("data/jobs.csv")
`;

/** Duplicate rows added on top of the standard dataset. */
export const DUPLICATE_CONTEXT = `${DATASET_CONTEXT}
jobs = pd.concat([jobs, jobs.iloc[[0, 1, 2]]], ignore_index=True)
`;

/** Frames used by the merge chapter. */
export const MERGE_CONTEXT = `${DATASET_CONTEXT}
us_jobs = (
    jobs.loc[jobs["job_country"] == "United States"]
    .groupby("job_title_short", as_index=False)
    .size()
    .rename(columns={"size": "us_postings"})
)

monthly_postings = (
    jobs.assign(month=jobs["job_posted_date"].dt.to_period("M").astype(str))
    .groupby(["job_title_short", "month"], as_index=False)
    .size()
    .rename(columns={"size": "monthly_postings"})
)

non_remote = (
    jobs.loc[~jobs["job_work_from_home"]]
    .groupby("job_title_short", as_index=False)
    .size()
    .rename(columns={"size": "onsite_postings"})
)

salary_by_role = (
    jobs.dropna(subset=["salary_year_avg"])
    .groupby("job_title_short", as_index=False)["salary_year_avg"]
    .mean()
    .round(0)
    .rename(columns={"salary_year_avg": "avg_salary"})
)

company_salary = (
    jobs.dropna(subset=["salary_year_avg"])
    .groupby("company_name", as_index=False)["salary_year_avg"]
    .mean()
    .round(0)
    .rename(columns={"salary_year_avg": "avg_salary"})
)

company_remote = (
    jobs.pivot_table(index="company_name", columns="job_work_from_home", values="job_id", aggfunc="count", fill_value=0)
    .rename(columns={False: "onsite", True: "remote"})
    .reset_index()
)
`;

export const MERGE_LABEL = 'Loads jobs plus five helper frames: us_jobs, monthly_postings, non_remote, salary_by_role, and company_salary / company_remote.';

/** Frames used by the concat chapter. */
export const CONCAT_CONTEXT = `${DATASET_CONTEXT}
monthly_series = jobs["job_posted_date"].dt.to_period("M").astype(str).value_counts().sort_index()
monthly_postings = monthly_series.rename_axis("month").reset_index(name="postings")
monthly_a = monthly_postings.iloc[:6].copy()
monthly_b = monthly_postings.iloc[6:].copy()

jan_jobs = jobs.loc[jobs["job_posted_date"].dt.to_period("M").astype(str) == "2023-01"].copy()
feb_jobs = jobs.loc[jobs["job_posted_date"].dt.to_period("M").astype(str) == "2023-02"].copy()

full_time_jobs = jobs.loc[jobs["job_schedule_type"] == "Full-time"].copy()
contractor_jobs = jobs.loc[jobs["job_schedule_type"] == "Contractor"].copy()
part_time_jobs = jobs.loc[jobs["job_schedule_type"] == "Part-time"].copy()
`;

export const CONCAT_LABEL = 'Loads jobs plus jan_jobs, feb_jobs, monthly_a, monthly_b, full_time_jobs, contractor_jobs, and part_time_jobs.';

/** Creates a small workspace directory for the file-listing lab. */
export const WORKSPACE_CONTEXT = `import os

os.makedirs("workspace", exist_ok=True)
for name in ["jobs.csv", "skills.csv", "readme.md"]:
    with open(f"workspace/{name}", "w", encoding="utf-8") as file:
        file.write("sample")
`;

export const WORKSPACE_LABEL = 'Creates workspace/ with three sample files: jobs.csv, skills.csv, and readme.md.';

/** Offline-friendly stand-in for an HTTP response. */
export const URL_CONTEXT = `import io
import json
import urllib.request

class _FakeResponse(io.StringIO):
    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False

def _fake_urlopen(url, *args, **kwargs):
    payload = {"job_postings": 128, "top_skill": "Python"}
    return _FakeResponse(json.dumps(payload))

urllib.request.urlopen = _fake_urlopen
`;

export const URL_LABEL = 'Replaces urllib.request.urlopen with a simulated JSON response so this lab works offline.';

export const PROJECT_CONTEXT = DATASET_CONTEXT;
export const PROJECT_LABEL = 'Loads the 72-row dataset from data/jobs.csv into jobs and parses dates and booleans.';
