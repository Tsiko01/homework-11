import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { planetsData } from '../data'

function PlanetDetails() {
  const { name, section } = useParams()

  const currentSection = section || 'overview'

  const planet = planetsData.find(
    (p) => p.name.toLowerCase() === name?.toLowerCase()
  )

  if (!planet) return <h1>Planet not found</h1>

  const currentInfo = planet[currentSection]

  const image =
    currentSection === 'overview'
      ? planet.images.planet
      : currentSection === 'structure'
      ? planet.images.internal
      : planet.images.planet

  return (
    <div
      className="planet-details"
      data-planet={planet.name.toLowerCase()}
    >
      <div className="details-container">

        <div className="planet-image-section">
          <div className="planet-wrapper">

            <img
              src={image}
              alt={planet.name}
              className="planet-image"
            />

            {currentSection === 'geology' && (
              <img
                src={planet.images.geology}
                alt="geology"
                className="geology-overlay"
              />
            )}

          </div>
        </div>

        <div className="planet-info">

          <h1>{planet.name}</h1>

          <div className="content">
            <p>{currentInfo.content}</p>

            <a
              href={currentInfo.source}
              target="_blank"
              rel="noreferrer"
            >
              Source : Wikipedia
            </a>
          </div>

          <div className="section-buttons">

            <Link
              to={`/planet/${planet.name}/overview`}
              className={`section-btn ${
                currentSection === 'overview' ? 'active' : ''
              }`}
            >
              <span className="section-btn__num">01</span>
              OVERVIEW
            </Link>

            <Link
              to={`/planet/${planet.name}/structure`}
              className={`section-btn ${
                currentSection === 'structure' ? 'active' : ''
              }`}
            >
              <span className="section-btn__num">02</span>
              INTERNAL STRUCTURE
            </Link>

            <Link
              to={`/planet/${planet.name}/geology`}
              className={`section-btn ${
                currentSection === 'geology' ? 'active' : ''
              }`}
            >
              <span className="section-btn__num">03</span>
              SURFACE GEOLOGY
            </Link>

          </div>
        </div>
      </div>

      <div className="planet-stats">

        <div className="stat">
          <span className="stat-label">ROTATION TIME</span>
          <span className="stat-value">{planet.rotation}</span>
        </div>

        <div className="stat">
          <span className="stat-label">REVOLUTION TIME</span>
          <span className="stat-value">{planet.revolution}</span>
        </div>

        <div className="stat">
          <span className="stat-label">RADIUS</span>
          <span className="stat-value">{planet.radius}</span>
        </div>

        <div className="stat">
          <span className="stat-label">AVERAGE TEMP.</span>
          <span className="stat-value">{planet.temperature}</span>
        </div>

      </div>
    </div>
  )
}

export default PlanetDetails