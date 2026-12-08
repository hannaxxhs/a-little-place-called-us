
import { useState } from 'react'
import './LoveLetter.css'

function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="letter-section" id="letter">
      <div className="letter-heading">
        <p className="eyebrow">A LITTLE SOMETHING FROM MY HEART</p>
        <h2>A letter for <em>you.</em></h2>
        <p>Because some feelings deserve more than just words.</p>
      </div>

      <div className={`envelope-container ${isOpen ? 'opened' : ''}`}>
        <div className="envelope">
          <div className="envelope-back"></div>

          <div className="letter-paper">
            <div className="letter-content">
              <p className="letter-date">December 9, 2026</p>

              <h3>To my favorite person, ♡</h3>

              <p>
                Happy monthsary, my love!
              </p>

              <p>
                Hello my love! we're so close to our 2nd anniversary, wow
                can't believe, my wish para sa ating relationship is i hope
                we grow stronger and sana lagi mong isipin na kahit nag aaway 
                tayo ay mahal na mahal pa din kitaaa, ikaw at ikaw lang palagi.
                TANDAAN MO YAN BOI. HEHEHEHEHEH I LOVE YOUUU BABYYY!!
              </p>

              <p>
                Gusto ko din mag thankyou kase never mo ko pinabayaan nandyan
                ka palagi para sakin, sana hindi ka magbago at sana hindi ka din
                magsawa sakinn hehehe alam ko minsan sumosobra na akooo pero kahit 
                ganon mahal na mahal kitaa baby kooo, walang magbabago hehe i love 
                you so much, thayou sa lahat lahat baby sa walang sawang pagmamahal
                sakin, kahit malayo ka you never fail to mame me feel loved and enough
                dun palang panalong panalo na ko, than god i found you!! i found the 
                woman I want to spend forever with, and it's you baby!
              </p>

              <p>
                And also i want to say sorry for all the things i've done that 
                hurt you without me realizing it. Sorry for being so stubborn, baby. 
                Please know that im genuinely working on chnagings my ways for you so
                I never give a reason to overthinl again hehehe. i love you so much babyy!!
                I MISS YOU SO MUCH BABYYY (SAD FACE) (MAG LIVE IN NA NGA TAYO) HAHAHHAA JOKEE
                HAPPY MONTHSARY AGAINN BABYYY KONG LOVEEE!! MWAAAA
                
              </p>

              <p className="letter-ending">
                Always and forever yours,
                <br />
                <span>your baby ♡</span>
              </p>
            </div>
          </div>

          <div className="envelope-flap"></div>
          <div className="envelope-front"></div>
          <div className="envelope-heart">♡</div>
        </div>

        <button
          className="letter-button"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Close my letter ♡' : 'Open my letter ♡'}
        </button>
      </div>

      <p className="letter-footer">
        a thousand words, all for you.
      </p>
    </section>
  )
}

export default LoveLetter
