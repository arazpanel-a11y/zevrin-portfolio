# Content Model

Content is independent from page components and validated at the boundary with Zod.

| Collection | Source file | Purpose |
|---|---|---|
| Profile | `profile.json` | Display name, localized headline, summary and biography |
| Experience | `experience.json` | Verified roles, dates, responsibilities and related project slugs |
| Education | `education.json` | Institution, qualification, field and dates |
| Skills | `skills.json` | Skills with evidence and project references; no invented percentages |
| Projects | `projects.json` | Public project index, technologies, links and publication state |
| Case studies | `case-studies.json` | Problem, goal, role, solution, architecture, process and outcomes |
| Social links | `social-links.json` | Approved public profile links |
| Resumes | `resumes.json` | Actual file path and locale |
| Blog | `blog/fa/*.mdx`, `blog/en/*.mdx` | Localized article frontmatter and body |

An empty collection is not an error. It means verified owner content has not yet been supplied. All outcomes and metrics must be backed by evidence.
