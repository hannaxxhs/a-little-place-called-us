
import { useEffect, useState } from 'react'
import './OurDay.css'

function OurDay() {
  const targetDate = new Date(2026, 11, 9, 0, 0, 0)

  const calculateTime = () => {
    const now = new Date()
    const difference = targetDate.getTime() - now.getTime()

    if (difference <= 0) {
      return null
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    }
  }

  const [timeLeft, setTimeLeft] = useState(calculateTime)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="our-day-section" id="our-day">
      <div className="our-day-content">

        <p className="eyebrow">A DATE WORTH CELEBRATING</p>

        <h2>
          Our little <em>forever</em> day.
        </h2>

        <p className="our-day-description">
          Another chapter, another month, and another reason
          to be thankful that I have you.
        </p>

        <div className="calendar-heart">
          <span className="calendar-month">DECEMBER</span>
          <span className="calendar-date">09</span>
          <span className="calendar-year">2026</span>
          <span className="calendar-heart-icon">♡</span>
        </div>

        <p className="countdown-label">
          {timeLeft ? 'COUNTING DOWN TO OUR SPECIAL DAY' : 'OUR SPECIAL DAY IS HERE'}
        </p>

        {timeLeft ? (
          <div className="countdown-container">
            <div className="countdown-box">
              <strong>{String(timeLeft.days).padStart(2, '0')}</strong>
              <span>days</span>
            </div>

            <div className="countdown-box">
              <strong>{String(timeLeft.hours).padStart(2, '0')}</strong>
              <span>hours</span>
            </div>

            <div className="countdown-box">
              <strong>{String(timeLeft.minutes).padStart(2, '0')}</strong>
              <span>minutes</span>
            </div>

            <div className="countdown-box">
              <strong>{String(timeLeft.seconds).padStart(2, '0')}</strong>
              <span>seconds</span>
            </div>
          </div>
        ) : (
          <div className="our-day-message">
            <h3>Happy Monthsary, my love! ♡</h3>
            <p>
              Today is another beautiful reminder that
              choosing you will always be my favorite thing.
            </p>
          </div>
        )}

        <div className="our-day-bottom">
          <span>♡</span>
          <p>one more month, a million more reasons to love you.</p>
        </div>

      </div>
    </section>
  )
}

export default OurDay
