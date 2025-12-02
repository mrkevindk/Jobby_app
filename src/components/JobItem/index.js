import {Link} from 'react-router-dom'
import {AiTwotoneStar} from 'react-icons/ai'
import {MdLocationOn} from 'react-icons/md'
import {BsFillBriefcaseFill} from 'react-icons/bs'
import './index.css'

const JobItem = ({job}) => {
  const {
    id,
    title,
    rating,
    company_logo_url: companyLogoUrl,
    employment_type: employmentType,
    job_description: jobDescription,
    location,
    package_per_annum: packagePerAnnum,
  } = job

  return (
    <Link to={`/jobs/${id}`} className="link-component">
      <li className="job-item">
        <div className="company">
          <img
            src={companyLogoUrl}
            alt={`${title} company logo`}
            className="company-logo"
          />
          <div>
            <h1 className="company-title">{title}</h1>
            <p className="rating">
              <AiTwotoneStar className="rating-icon" /> {rating}
            </p>
          </div>
        </div>

        <div className="job-key-aspects">
          <div className="location-and-job-type">
            <p>
              <MdLocationOn className="icon" /> {location}
            </p>
            <p>
              <BsFillBriefcaseFill className="icon" /> {employmentType}
            </p>
          </div>
          <p className="package">{packagePerAnnum}</p>
        </div>

        <hr />

        <h2>Description</h2>
        <p className="description">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobItem
