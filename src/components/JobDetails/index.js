import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {AiTwotoneStar} from 'react-icons/ai'
import {MdLocationOn, MdOpenInNew} from 'react-icons/md'
import {BsFillBriefcaseFill} from 'react-icons/bs'

import Header from '../Header'
import SimilarJobItem from '../SimilarJobItem'
import SkillItem from '../SkillItem'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'INPROGRESS',
}

class JobDetails extends Component {
  state = {
    jobDetails: {},
    similarJobs: [],
    apiStatus: apiStatusConstants.inProgress,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  onRetry = () => {
    this.setState(
      {apiStatus: apiStatusConstants.inProgress},
      this.getJobDetails,
    )
  }

  getJobDetails = async () => {
    const {match} = this.props
    const {id} = match.params

    this.setState({apiStatus: apiStatusConstants.inProgress})

    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)
      if (!response.ok) throw new Error('Failed to fetch job details')

      const data = await response.json()

      const jobDetails = {
        companyLogoUrl: data.job_details?.company_logo_url,
        companyWebsiteUrl: data.job_details?.company_website_url,
        employmentType: data.job_details?.employment_type,
        id: data.job_details?.id,
        jobDescription: data.job_details?.job_description,
        lifeAtCompany: data.job_details?.life_at_company,
        location: data.job_details?.location,
        packagePerAnnum: data.job_details?.package_per_annum,
        rating: data.job_details?.rating,
        skills: data.job_details?.skills || [],
        title: data.job_details?.title,
      }

      this.setState({
        apiStatus: apiStatusConstants.success,
        jobDetails,
        similarJobs: data.similar_jobs || [],
      })
    } catch {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderJobDetails = () => {
    const {jobDetails} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      skills,
      title,
      lifeAtCompany,
    } = jobDetails

    return (
      <div className="job-details-container">
        <div className="company-logo-headers">
          <img
            src={companyLogoUrl}
            alt="job details company logo"
            className="logo"
          />
          <div className="title-rating">
            <h1 className="company-title">{title}</h1>
            <p className="rating">
              <AiTwotoneStar className="star-icon" /> {rating}
            </p>
          </div>
        </div>

        <div className="key-aspects">
          <div className="location-employment-type">
            <p>
              <MdLocationOn className="location-icon" /> {location}
            </p>
            <p>
              <BsFillBriefcaseFill className="briefcase-icon" />{' '}
              {employmentType}
            </p>
          </div>
          <p className="package">{packagePerAnnum}</p>
        </div>

        <hr />

        <div className="description-section">
          <div className="description">
            <h1>Description</h1>
            <a href={companyWebsiteUrl} className="visit-page">
              Visit <MdOpenInNew />
            </a>
          </div>
          <p className="description-content">{jobDescription}</p>
        </div>

        <div className="req-skills">
          <h1>Skills</h1>
          <ul className="skills-list">
            {skills.map(skill => (
              <SkillItem key={skill.id} skill={skill} />
            ))}
          </ul>
        </div>

        {lifeAtCompany && (
          <div className="life-at-company">
            <h1>Life at Company</h1>
            <div className="company-life-description">
              <p className="description-content">{lifeAtCompany.description}</p>
              <img
                className="lifeatcompany-img"
                src={lifeAtCompany.image_url}
                alt="life at company"
              />
            </div>
          </div>
        )}
      </div>
    )
  }

  renderSimilarJobs = () => {
    const {similarJobs} = this.state
    return (
      <div className="similarJobs-container">
        <h1>Similar Jobs</h1>
        <ul className="similarJobs-list">
          {similarJobs.map(job => (
            <SimilarJobItem key={job.id} similarJob={job} />
          ))}
        </ul>
      </div>
    )
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-context">
        We cannot seem to find the page you are looking for
      </p>
      <button className="failure-btn" type="button" onClick={this.onRetry}>
        Retry
      </button>
    </div>
  )

  renderContent = () => {
    const {apiStatus, similarJobs} = this.state

    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.success:
        return (
          <>
            {this.renderJobDetails()}
            <div className="similarJobs-container">
              <h1>Similar Jobs</h1>
              <ul className="similarJobs-list">
                {similarJobs.map(job => (
                  <SimilarJobItem key={job.id} similarJob={job} />
                ))}
              </ul>
            </div>
          </>
        )
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="jd-bg-container">{this.renderContent()}</div>
      </>
    )
  }
}

export default JobDetails
