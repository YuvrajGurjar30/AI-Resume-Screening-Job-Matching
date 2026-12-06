
import { useState, useEffect } from 'react'

import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  Users,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Search,
  Plus,
  Upload,
  ArrowUpRight,
  Menu,
  X,
  MoreHorizontal,
  CircleUserRound
} from 'lucide-react'

import './App.css'


function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  const [resumes, setResumes] = useState([])
  const [resumeSearch, setResumeSearch] = useState('')
  const [jobs, setJobs] = useState([])
  const [jobSearch, setJobSearch] = useState('')
  const [globalSearch, setGlobalSearch] = useState('')
  const [rankedCandidates, setRankedCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')

  const refreshDashboard = async () => {
    try {
      setApiError('')

      const [resumeResponse, jobResponse] = await Promise.all([
        fetch('http://localhost:8080/resumes'),
        fetch('http://localhost:8080/jobs')
      ])

      if (!resumeResponse.ok || !jobResponse.ok) {
        throw new Error('Unable to refresh dashboard data')
      }

      const resumeData = await resumeResponse.json()
      const jobData = await jobResponse.json()

      setResumes(resumeData)
      setJobs(jobData)

      const matchResponses = await Promise.all(
        jobData.map(job =>
          fetch(`http://localhost:8080/matching/rank/${job.id}`)
        )
      )

      if (matchResponses.some(response => !response.ok)) {
        throw new Error('Unable to refresh matching results')
      }

      const matchData = await Promise.all(
        matchResponses.map(response => response.json())
      )

      setRankedCandidates(matchData.flat())

    } catch (error) {
      setApiError(error.message)
    }
  }

const [uploading, setUploading] = useState(false)

const handleResumeUpload = async (event) => {
  const file = event.target.files[0]

  if (!file) return

  if (!file.name.toLowerCase().endsWith('.pdf')) {
    alert('Please select a PDF file.')
    event.target.value = ''
    return
  }

  const formData = new FormData()
  formData.append('file', file)

  try {
    setUploading(true)

    const response = await fetch('http://localhost:8080/upload', {
      method: 'POST',
      body: formData
    })

    const message = await response.text()

    if (!response.ok) {
      throw new Error(message)
    }

    alert(message)
    await refreshDashboard()

  } catch (error) {
    alert('Upload failed: ' + error.message)
  } finally {
    setUploading(false)
    event.target.value = ''
  }
}

const [creatingJob, setCreatingJob] = useState(false)

const handleCreateJob = async () => {
  const jobTitle = prompt('Enter Job Title:')
  if (!jobTitle?.trim()) return

  const requiredSkills = prompt('Enter Required Skills (comma separated):')
  if (!requiredSkills?.trim()) return

  const experienceRequired = prompt('Enter Required Experience (years):')
  if (experienceRequired === null) return

  const experience = Number(experienceRequired)

  if (!Number.isFinite(experience) || experience < 0) {
    alert('Please enter a valid experience value.')
    return
  }

  const jobDescription = prompt('Enter Job Description:')
  if (!jobDescription?.trim()) return

  try {
    setCreatingJob(true)

    const response = await fetch('http://localhost:8080/jobs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        jobTitle: jobTitle.trim(),
        requiredSkills: requiredSkills.trim(),
        experienceRequired: experience,
        jobDescription: jobDescription.trim()
      })
    })

    if (!response.ok) {
      throw new Error(await response.text() || 'Unable to create job')
    }

    alert('Job created successfully!')
    await refreshDashboard()

  } catch (error) {
    alert('Job creation failed: ' + error.message)
  } finally {
    setCreatingJob(false)
  }
}

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [resumeResponse, jobResponse] = await Promise.all([
          fetch('http://localhost:8080/resumes'),
          fetch('http://localhost:8080/jobs')
        ])

        if (!resumeResponse.ok || !jobResponse.ok) {
          throw new Error('Unable to fetch dashboard data')
        }

        const resumeData = await resumeResponse.json()
        const jobData = await jobResponse.json()

        setResumes(resumeData)
        setJobs(jobData)


           if (jobData.length > 0) {
              const matchResponses = await Promise.all(
                jobData.map(job =>
                  fetch(`http://localhost:8080/matching/rank/${job.id}`)
                )
              )

              if (matchResponses.some(response => !response.ok)) {
                throw new Error('Unable to fetch matching results')
              }

              const matchData = await Promise.all(
                matchResponses.map(response => response.json())
              )

              setRankedCandidates(matchData.flat())
           } else {
              setRankedCandidates([])
           }


      } catch (error) {
        console.error('Dashboard API Error:', error)
        setApiError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Resumes', icon: FileText },
    { name: 'Job Management', icon: BriefcaseBusiness },
    { name: 'Candidates', icon: Users },
    { name: 'Analytics', icon: ChartNoAxesCombined },
  ]
  const filteredResumes = resumes.filter(resume => {
    const searchText = `
      ${resume.candidateName || ''}
      ${resume.email || ''}
      ${resume.education || ''}
      ${resume.skills || ''}
      ${resume.fileName || ''}
    `.toLowerCase()

    return searchText.includes(resumeSearch.toLowerCase())
  })

  const filteredJobs = jobs.filter(job => {
    const searchText = `
      ${job.jobTitle || ''}
      ${job.requiredSkills || ''}
      ${job.jobDescription || ''}
    `.toLowerCase()

    return searchText.includes(jobSearch.toLowerCase())
  })

  const totalCandidates = new Set(
    resumes
      .map(resume => resume.email)
      .filter(Boolean)
  ).size

  const totalMatches = rankedCandidates.length

  const averageMatchScore = totalMatches > 0
    ? (
        rankedCandidates.reduce(
          (total, candidate) => total + (candidate.matchingPercentage || 0),
          0
        ) / totalMatches
      ).toFixed(1)
    : 0

  const highMatches = rankedCandidates.filter(
    candidate => candidate.matchingPercentage >= 70
  ).length

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><ChartNoAxesCombined size={23} /></div>
          <div>
            <h2>Talent<span>IQ</span></h2>
            <p>SMART RECRUITMENT</p>
          </div>
          <button className="mobile-close" onClick={() => setMenuOpen(false)}><X /></button>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="navigation">
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${activePage === name ? 'active' : ''}`}
              onClick={() => { setActivePage(name); setMenuOpen(false) }}
            >
              <Icon size={19} />
              <span>{name}</span>
              {name === 'Resumes' && (
                <span className="nav-count">{resumes.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><ChartNoAxesCombined size={20} /></div>
            <h4>Smarter hiring starts here</h4>
            <p>Use AI-powered matching to find the right talent faster.</p>
          </div>
          <button className="nav-item settings-item" onClick={() => setActivePage('Settings')}>
            <Settings size={19} /><span>Settings</span>
          </button>
          <div className="profile">
            <div className="profile-avatar">YR</div>
            <div className="profile-info">
              <strong>Recruiter</strong>
              <span>Administrator</span>
            </div>
            <MoreHorizontal size={20} />
          </div>
        </div>
      </aside>

      {menuOpen && <div className="sidebar-overlay" onClick={() => setMenuOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(true)}><Menu /></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{activePage}</strong></div>
          <div className="topbar-actions">
            <div className="search-box">
              <Search size={17} />
              <input
                placeholder="Search resumes or jobs..."
                value={globalSearch}
                onChange={event => setGlobalSearch(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter' && globalSearch.trim()) {
                    const searchTerm = globalSearch.toLowerCase()

                    const resumeFound = resumes.some(resume =>
                      [
                        resume.candidateName,
                        resume.email,
                        resume.education,
                        resume.skills,
                        resume.fileName
                      ].some(value =>
                        String(value || '').toLowerCase().includes(searchTerm)
                      )
                    )

                    const jobFound = jobs.some(job =>
                      [
                        job.jobTitle,
                        job.requiredSkills,
                        job.jobDescription
                      ].some(value =>
                        String(value || '').toLowerCase().includes(searchTerm)
                      )
                    )

                    if (resumeFound) {
                      setResumeSearch(globalSearch)
                      setActivePage('Resumes')
                    } else if (jobFound) {
                      setJobSearch(globalSearch)
                      setActivePage('Job Management')
                    } else {
                      alert('No matching resumes or jobs found.')
                    }
                  }
                }}
              />
              <kbd>⌘ K</kbd>
            </div>
            <button className="notification-btn"><Bell size={19} /><i /></button>
            <div className="top-avatar">YR</div>
          </div>
        </header>

        <div className="page-content">
            {activePage === 'Resumes' && (
              <section className="panel" style={{ padding: '24px' }}>
                <div className="panel-heading">
                  <div>
                    <h3>All Resumes</h3>
                    <p>Manage and review uploaded candidate resumes</p>
                  </div>

                  <label className="secondary-btn" style={{ cursor: 'pointer' }}>
                    <Upload size={17} />
                    {uploading ? 'Uploading...' : 'Upload Resume'}
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleResumeUpload}
                      disabled={uploading}
                      hidden
                    />
                  </label>
                </div>

                <input
                  type="text"
                  placeholder="Search by name, email, skills..."
                  value={resumeSearch}
                  onChange={event => setResumeSearch(event.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    margin: '20px 0',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />

                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Candidate</th>
                        <th>Email</th>
                        <th>Education</th>
                        <th>Skills</th>
                        <th>Experience</th>
                        <th>Resume File</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredResumes.length > 0 ? (
                        filteredResumes.map(resume => (
                          <tr key={resume.id}>
                            <td><strong>{resume.candidateName || 'N/A'}</strong></td>
                            <td>{resume.email || 'N/A'}</td>
                            <td>{resume.education || 'N/A'}</td>
                            <td>
                              <span className="skill-text">
                                {resume.skills || 'N/A'}
                              </span>
                            </td>
                            <td>{resume.experience ?? 0} years</td>
                            <td>{resume.fileName || 'N/A'}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" style={{ textAlign: 'center', padding: '30px' }}>
                            {loading
                              ? 'Loading resumes...'
                              : 'No resumes found.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="table-footer">
                  <span>Showing {filteredResumes.length} of {resumes.length} resumes</span>
                </div>
              </section>
            )}
        {activePage === 'Job Management' && (
          <section className="panel" style={{ padding: '24px' }}>
            <div className="panel-heading">
              <div>
                <h3>Job Management</h3>
                <p>Create and manage recruitment openings</p>
              </div>

              <button
                className="primary-btn"
                onClick={handleCreateJob}
                disabled={creatingJob}
              >
                <Plus size={18} />
                {creatingJob ? 'Creating Job...' : 'Create Job'}
              </button>
            </div>

            <input
              type="text"
              placeholder="Search jobs by title or skills..."
              value={jobSearch}
              onChange={event => setJobSearch(event.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                margin: '20px 0',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Required Skills</th>
                    <th>Experience</th>
                    <th>Job Description</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredJobs.length > 0 ? (
                    filteredJobs.map(job => (
                      <tr key={job.id}>
                        <td><strong>{job.jobTitle || 'N/A'}</strong></td>
                        <td>{job.requiredSkills || 'N/A'}</td>
                        <td>{job.experienceRequired ?? 0} years</td>
                        <td>{job.jobDescription || 'N/A'}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center', padding: '30px' }}>
                        {loading
                          ? 'Loading jobs...'
                          : 'No jobs found. Create a job to get started.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <span>Showing {filteredJobs.length} of {jobs.length} jobs</span>
            </div>
          </section>
        )}
    {activePage === 'Candidates' && (
      <section className="panel" style={{ padding: '24px' }}>
        <div className="panel-heading">
          <div>
            <h3>Ranked Candidates</h3>
            <p>Candidates ranked by resume-job matching percentage</p>
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Job Position</th>
                <th>Match Score</th>
                <th>Matched Skills</th>
                <th>Missing Skills</th>
              </tr>
            </thead>

            <tbody>
              {rankedCandidates.length > 0 ? (
                rankedCandidates.map((candidate, index) => (
                  <tr key={`${candidate.candidateName}-${candidate.jobTitle}-${index}`}>
                    <td><strong>{candidate.candidateName || 'N/A'}</strong></td>
                    <td>{candidate.jobTitle || 'N/A'}</td>
                    <td>
                      <strong>{candidate.matchingPercentage ?? 0}%</strong>
                    </td>
                    <td>{candidate.matchedSkills?.join(', ') || 'None'}</td>
                    <td>{candidate.missingSkills?.join(', ') || 'None'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '30px' }}>
                    {loading
                      ? 'Loading candidates...'
                      : 'No matching candidates found. Upload resumes and create jobs first.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>Showing {rankedCandidates.length} candidate matches</span>
        </div>
      </section>
    )}
{activePage === 'Analytics' && (
  <section className="panel" style={{ padding: '24px' }}>
    <div className="panel-heading">
      <div>
        <h3>Recruitment Analytics</h3>
        <p>Overview of resumes, jobs and candidate matching performance</p>
      </div>
    </div>

    <div className="stats-grid" style={{ marginTop: '24px' }}>
      <div className="stat-card">
        <div className="stat-info">
          <p>Total Resumes</p>
          <h2>{resumes.length}</h2>
        </div>
        <FileText size={24} />
      </div>

      <div className="stat-card">
        <div className="stat-info">
          <p>Unique Candidates</p>
          <h2>{totalCandidates}</h2>
        </div>
        <Users size={24} />
      </div>

      <div className="stat-card">
        <div className="stat-info">
          <p>Active Job Listings</p>
          <h2>{jobs.length}</h2>
        </div>
        <BriefcaseBusiness size={24} />
      </div>

      <div className="stat-card">
        <div className="stat-info">
          <p>Total Candidate Matches</p>
          <h2>{totalMatches}</h2>
        </div>
        <ChartNoAxesCombined size={24} />
      </div>
    </div>

    <div className="stats-grid" style={{ marginTop: '20px' }}>
      <div className="stat-card">
        <div className="stat-info">
          <p>Average Match Score</p>
          <h2>{averageMatchScore}%</h2>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-info">
          <p>High Matches (70%+)</p>
          <h2>{highMatches}</h2>
        </div>
      </div>
    </div>
  </section>
)}
{activePage === 'Settings' && (
  <section className="panel" style={{ padding: '24px' }}>
    <div className="panel-heading">
      <div>
        <h3>Settings</h3>
        <p>Application information and system configuration</p>
      </div>
    </div>

    <div style={{ marginTop: '24px' }}>
      <h4>Application Details</h4>
      <p style={{ marginTop: '12px' }}>
        <strong>Application Name:</strong> HireX
      </p>
      <p style={{ marginTop: '10px' }}>
        <strong>Project:</strong> AI-Based Resume Screening & Job Matching
      </p>
      <p style={{ marginTop: '10px' }}>
        <strong>Frontend:</strong> React.js
      </p>
      <p style={{ marginTop: '10px' }}>
        <strong>Backend:</strong> Spring Boot
      </p>
      <p style={{ marginTop: '10px' }}>
        <strong>Database:</strong> MySQL
      </p>
    </div>

    <div style={{ marginTop: '30px' }}>
      <h4>System Information</h4>
      <p style={{ marginTop: '12px' }}>
        <strong>Backend API:</strong> http://localhost:8080
      </p>
      <p style={{ marginTop: '10px' }}>
        <strong>Frontend:</strong> http://localhost:5173
      </p>
      <p style={{ marginTop: '10px' }}>
        <strong>Resume Format:</strong> PDF
      </p>
    </div>
  </section>
)}
            {apiError && (
              <div style={{
                background: '#fff1f0',
                color: '#cf3333',
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '20px',
                fontSize: '14px'
              }}>
                API Error: {apiError}
              </div>
            )}
        {activePage === 'Dashboard' && (
          <>
          <section className="welcome-section">
            <div>
              <div className="eyebrow">OVERVIEW</div>
              <h1>Good morning, Recruiter <span>✦</span></h1>
              <p>Here's what's happening with your recruitment process today.</p>
            </div>
            <div className="welcome-actions">
              <label className="secondary-btn" style={{ cursor: 'pointer' }}>
                <Upload size={17} />
                {uploading ? 'Uploading...' : 'Upload Resume'}

                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleResumeUpload}
                  disabled={uploading}
                  hidden
                />
              </label>
              <button
                className="primary-btn"
                onClick={handleCreateJob}
                disabled={creatingJob}
              >
                <Plus size={18} />
                {creatingJob ? 'Creating Job...' : 'Create Job'}
              </button>
            </div>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-top"><span>Total Resumes</span><div className="stat-icon purple"><FileText size={20} /></div></div>
              <h2>{loading ? '...' : resumes.length}</h2>
              <div className="stat-foot">
                <span>Current database records</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span>Total Jobs</span><div className="stat-icon blue"><BriefcaseBusiness size={20} /></div></div>
              <h2>{loading ? '...' : jobs.length}</h2>
              <div className="stat-foot">
                <span>Current database records</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span>Matched Candidates</span><div className="stat-icon green"><Users size={20} /></div></div>
              <h2>{loading ? '...' : rankedCandidates.length}</h2>
              <div className="stat-foot">
                <span>Current database records</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span>Average Match Score</span><div className="stat-icon orange"><ChartNoAxesCombined size={20} /></div></div>
              <h2>
                {loading
                  ? '...'
                  : rankedCandidates.length > 0
                    ? (
                        rankedCandidates.reduce(
                          (total, candidate) => total + candidate.matchingPercentage,
                          0
                        ) / rankedCandidates.length
                      ).toFixed(1)
                    : '0'}
                <span className="score-unit">%</span>
              </h2>
              <div className="stat-foot">
                <span>Current database records</span>
              </div>
            </div>
          </section>

          <section className="analytics-grid">
            <div className="panel activity-panel">
              <div className="panel-heading">
                <div><h3>Resume Activity</h3><p>Current resume records in the database</p></div>
              </div>
              <div className="chart-summary">
                <strong>{resumes.length}</strong>
                <span>Total submissions</span>
              </div>
            </div>

            <div className="panel source-panel">
              <div className="panel-heading">
                <div>
                  <h3>Candidate Overview</h3>
                  <p>Resume matching summary</p>
                </div>
              </div>

              <div className="donut-wrap">
                <div className="donut-center">
                  <strong>{rankedCandidates.length}</strong>
                  <span>Matched</span>
                </div>
              </div>

              <div className="legend">
                <div className="legend-item">
                  <span className="legend-dot" style={{ background: '#6658e8' }} />
                  <span>Matched Candidates</span>
                  <strong>{rankedCandidates.length}</strong>
                </div>

                <div className="legend-item">
                  <span className="legend-dot" style={{ background: '#27b99a' }} />
                  <span>Total Resumes</span>
                  <strong>{resumes.length}</strong>
                </div>
              </div>
            </div>
          </section>

          <section className="panel candidates-panel">
            <div className="panel-heading candidates-heading">
              <div><h3>Top Matching Candidates</h3><p>Best candidates based on job requirements</p></div>
              <button className="view-all" onClick={() => setActivePage('Candidates')}>View all candidates <ArrowUpRight size={16} /></button>
            </div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Candidate</th><th>Applied For</th><th>Matched Skills</th><th>Match Score</th><th>Status</th><th></th></tr></thead>
                <tbody>

                    {rankedCandidates.length > 0 ? (
                      rankedCandidates.map((candidate, index) => {
                        const initials = candidate.candidateName
                          ? candidate.candidateName
                              .split(' ')
                              .map(name => name[0])
                              .slice(0, 2)
                              .join('')
                              .toUpperCase()
                          : 'NA'

                        return (
                          <tr key={`${candidate.candidateName}-${index}`}>
                            <td>
                              <div className="candidate-cell">
                                <div className="candidate-avatar">{initials}</div>
                                <strong>{candidate.candidateName}</strong>
                              </div>
                            </td>
                            <td>{candidate.jobTitle}</td>
                            <td>
                              <span className="skill-text">
                                {candidate.matchedSkills?.join(', ') || 'No matched skills'}
                              </span>
                            </td>
                            <td>
                              <div className="score-cell">
                                <strong>{candidate.matchingPercentage}%</strong>
                                <div className="score-track">
                                  <div style={{ width: `${candidate.matchingPercentage}%` }} />
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="status reviewing">Ranked</span>
                            </td>
                            <td>
                              <button className="more-btn">
                                <MoreHorizontal size={19} />
                              </button>
                            </td>
                          </tr>
                        )
                      })
                    ) : (
                      <tr>
                        <td colSpan="6" style={{ textAlign: 'center', padding: '30px' }}>
                          {loading
                            ? 'Loading candidates...'
                            : 'No matching candidates found. Upload a resume to get started.'}
                        </td>
                      </tr>
                    )}

                </tbody>
              </table>
            </div>
            <div className="table-footer"><span>
                                            Showing {rankedCandidates.length} matching candidates out of {resumes.length} resumes
                                          </span><button onClick={() => setActivePage('Candidates')}>Explore candidates <ArrowUpRight size={15} /></button></div>
          </section>

          <footer className="footer">
            <span>© 2026 HireX· AI Resume Screening & Job Matching</span>
            <span><CircleUserRound size={14} /> Built for smarter hiring</span>
          </footer>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
