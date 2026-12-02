
import { useEffect, useState } from 'react'
import axiosInstance from '../../axiosInstance'
import {
  FaUser, FaEnvelope, FaPhone, FaEdit,
  FaShieldAlt, FaBookOpen, FaCamera
} from 'react-icons/fa'
import '../.././assets/css/Profile.css'

const Profile = () => {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const getProfile = async () => {
    try {
      const response = await axiosInstance.get('/profile/')
      setProfile(response.data)
    } catch (error) {
      console.error('Profile error:', error.response?.data || error)
      setError('Unable to load your profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getProfile()
  }, [])

  const imageUrl = profile?.profile_image
    ? profile.profile_image.startsWith('http')
      ? profile.profile_image
      : `${import.meta.env.VITE_BACKEND_BASE_URL}${profile.profile_image}`
    : null

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="spinner-border text-primary" />
        <p>Loading your profile...</p>
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="profile-error">
        <h5>Oops!</h5>
        <p>{error || 'Profile not found.'}</p>
        <button className="profile-edit-btn" onClick={getProfile}>
          Try Again
        </button>
      </div>
    )
  }

  const fullName = `${profile.first_name || ''} ${profile.last_name || ''}`.trim() || 'BookNook Member'

  return (
    <div className="profile-page">
      <div className="profile-container">

        <div className="profile-heading">
          <div>
            <span className="profile-eyebrow">MY ACCOUNT</span>
            <h2>My Profile</h2>
            <p>Manage your personal information and account details.</p>
          </div>

          <button className="profile-edit-btn">
            <FaEdit /> Edit Profile
          </button>
        </div>

        <div className="profile-layout">

          {/* Left Profile Card */}
          <div className="profile-sidebar">
            <div className="profile-cover">
              <div className="profile-cover-decoration" />
            </div>

            <div className="profile-avatar-wrapper">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={fullName}
                  className="profile-avatar"
                />
              ) : (
                <div className="profile-avatar profile-avatar-placeholder">
                  <FaUser />
                </div>
              )}
              <span className="profile-avatar-status" />
            </div>

            <div className="profile-user-info">
              <h3>{fullName}</h3>
              <p>{profile.email}</p>
              <span className="profile-member-badge">
                <FaBookOpen /> BookNook Member
              </span>
            </div>

            <div className="profile-sidebar-divider" />

            <div className="profile-security">
              <div className="security-icon">
                <FaShieldAlt />
              </div>
              <div>
                <h6>Your account</h6>
                <p>Personal information</p>
              </div>
            </div>
          </div>

          {/* Right Details Section */}
          <div className="profile-details">
            <div className="details-heading">
              <div>
                <h4>Personal Information</h4>
                <p>Your personal details associated with BookNook.</p>
              </div>
              <FaUser className="details-heading-icon" />
            </div>

            <div className="profile-info-grid">

              <div className="profile-info-item">
                <div className="info-icon">
                  <FaUser />
                </div>
                <div>
                  <span>First Name</span>
                  <h6>{profile.first_name || 'Not provided'}</h6>
                </div>
              </div>

              <div className="profile-info-item">
                <div className="info-icon">
                  <FaUser />
                </div>
                <div>
                  <span>Last Name</span>
                  <h6>{profile.last_name || 'Not provided'}</h6>
                </div>
              </div>

              <div className="profile-info-item">
                <div className="info-icon">
                  <FaEnvelope />
                </div>
                <div>
                  <span>Email Address</span>
                  <h6>{profile.email || 'Not provided'}</h6>
                </div>
              </div>

              <div className="profile-info-item">
                <div className="info-icon">
                  <FaPhone />
                </div>
                <div>
                  <span>Phone Number</span>
                  <h6>{profile.phone || 'Not provided'}</h6>
                </div>
              </div>

            </div>

            <div className="profile-bottom-note">
              <FaShieldAlt />
              <span>Your personal information is kept secure with BookNook.</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Profile
