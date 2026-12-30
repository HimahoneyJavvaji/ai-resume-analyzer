
import ResumeUpload from '../components/ResumeUpload'

function Home() {
  return (
    <>
      {/* Main Section */}
      <div className="container mt-5 mb-5">
        <div className="text-center">
          <h1 className="fw-bold">
            AI Resume Analyzer
          </h1>

          <p className="text-muted">
            Analyze your resume and discover how well it matches your dream job.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <ResumeUpload />
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">About Our Project</h2>

          <p className="text-muted">
            AI Resume Analyzer is an intelligent application that helps
            job seekers understand how well their resumes match job
            descriptions using Artificial Intelligence.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">
            Key Features
          </h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-3">
                <h5 className="fw-bold">Resume Analysis</h5>
                <p className="text-muted">
                  Upload your PDF resume for AI-powered analysis.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-3">
                <h5 className="fw-bold">Job Matching</h5>
                <p className="text-muted">
                  Compare your resume with a job description.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-3">
                <h5 className="fw-bold">Smart Suggestions</h5>
                <p className="text-muted">
                  Discover missing skills and improvement opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
