
import { useState } from 'react'

function ResumeUpload() {
  const [resume, setResume] = useState(null)
  const [jobDescription, setJobDescription] = useState('')

  const handleFileChange = (event) => {
    const file = event.target.files[0]

    if (file && file.type !== 'application/pdf') {
      alert('Please upload a PDF file.')
      event.target.value = ''
      return
    }

    setResume(file)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!resume) {
      alert('Please upload your resume.')
      return
    }

    if (!jobDescription.trim()) {
      alert('Please enter a job description.')
      return
    }

    alert('Your resume and job description are ready for analysis!')
  }

  return (
    <div className="card shadow-sm p-4 mt-4">
      <h3 className="mb-3">Upload Your Resume</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="form-label fw-semibold">
            Resume (PDF only)
          </label>

          <input
            type="file"
            className="form-control"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
          />

          {resume && (
            <small className="text-success mt-2 d-block">
              Selected: {resume.name}
            </small>
          )}
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">
            Job Description
          </label>

          <textarea
            className="form-control"
            rows="6"
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(event) =>
              setJobDescription(event.target.value)
            }
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Analyze Resume
        </button>
      </form>
    </div>
  )
}

export default ResumeUpload
