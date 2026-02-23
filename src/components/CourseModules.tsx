import './CourseModules.css'

const modules = [
  {
    title: 'Base Module',
    emoji: '💝',
    content: (
      <>
        <p>First you receive your workbook with the Baby Sleep Plan, and then we start the lessons!</p>
        <p>Here I show you:</p>
        <ul>
          <li>Platform overview and how the lessons work;</li>
          <li>What to expect from this method;</li>
          <li>The benefits of sleep;</li>
          <li>The downsides of sleep deprivation;</li>
        </ul>
        <p>
          You'll finish this initial module knowing for sure that not only your baby,
          but the parents too need to sleep!
        </p>
      </>
    ),
  },
  {
    title: 'Step 1 – Biological Factors of Sleep',
    emoji: '⏰',
    content: (
      <>
        <p>Here you'll learn how to get your baby sleeping around 12 hours per night!</p>
        <ul>
          <li>I'll teach you how to organize your baby's circadian rhythm;</li>
          <li>Explain how many hours of sleep they need;</li>
          <li>The best time to start nighttime sleep, according to each family;</li>
          <li>How to change your baby's bedtime if you want to;</li>
          <li>You'll find out if formula keeps baby full longer than breastmilk and whether you need to wake baby at night to feed.</li>
        </ul>
        <p>
          You'll finish this module with your baby sleeping about 12 hours of sleep—what they need!
          <br /><br />
          "But will it be straight through, Karlinha? No nursing?" 😱
          <br />
          NOT yet! 😉
        </p>
      </>
    ),
  },
  {
    title: 'Step 2 – Naps and baby wake windows',
    emoji: '😴',
    content: (
      <>
        <p>We'll understand and organize your baby's daily routine.</p>
        <ul>
          <li>You'll learn about nap schedules;</li>
          <li>Your baby's sleep cues;</li>
          <li>How late in the day baby can nap without affecting nighttime sleep;</li>
          <li>What to do during baby's wake time;</li>
          <li>And how they need predictability and order to stay calm.</li>
        </ul>
        <p>You'll finish this module with your baby's whole day organized. A routine for the entire day!</p>
      </>
    ),
  },
  {
    title: 'Step 3 - The perfect environment for quality sleep',
    emoji: '🛏️',
    content: (
      <>
        <p>Here we cover the complete step-by-step for a safe, suitable sleep environment for your baby.</p>
        <ul>
          <li>You'll learn about the ideal room temperature;</li>
          <li>Noise and environment;</li>
          <li>How to keep the crib safe for sleep;</li>
          <li>And how to do bedtime routines.</li>
        </ul>
        <p>
          Here, your baby will benefit from having a perfect environment for quality sleep.
          Believe it: the physical place they sleep in makes a big difference!
        </p>
      </>
    ),
  },
  {
    title: 'Step 4 – Emotional Side',
    emoji: '💕',
    content: (
      <>
        <p>I'll guide you through the emotional side of your baby's sleep!</p>
        <p><strong>Night weaning—is it necessary?</strong></p>
        <ul>
          <li>You'll understand the role of cortisol and oxytocin in sleep;</li>
          <li>How parents' emotional absence can affect baby's sleep;</li>
          <li>A great technique to drop one night feeding without crying and without weaning.</li>
        </ul>
        <p>
          "Wow, that's amazing, Karlinha! So by now will my baby be sleeping through the night?" 🙏🏻
          <br /><br />
          Maybe! It's very possible—YES! ♥️
          <br /><br />
          By this step, once we've organized bedtime, nap schedule, sleep environment and emotions: many babies are already sleeping the WHOLE night! 🎉
          Or they're sleeping much better with just ONE feeding, for example 😉
        </p>
      </>
    ),
  },
  {
    title: 'Step 5 - Physiology of Sleep',
    emoji: '🧠',
    content: (
      <>
        <p>Now you'll understand EVERYTHING about the physiology of sleep and each stage of sleep will be clear to you.</p>
        <ul>
          <li>You'll learn about REM and NREM sleep;</li>
          <li>Sleep cycles;</li>
          <li>Why babies wake so often;</li>
        </ul>
        <p>
          You'll finish this phase understanding brain synapses and how certain factors
          can negatively affect your baby's sleep.
        </p>
      </>
    ),
  },
  {
    title: 'Steps 6, 7 and 8 - Final adjustments',
    emoji: '✅',
    content: (
      <>
        <p>
          Here we work on the final, super important adjustments for the method to work
          effectively over time.
        </p>
        <p>We cover more specific topics, such as:</p>
        <ul>
          <li>Moving baby out of the family bed, for parents who want that;</li>
          <li>Night weaning in the rare cases when it's needed;</li>
          <li>And other techniques so your baby finally sleeps well all night.</li>
        </ul>
        <p>
          So: by the end of Step 8, your baby will be sleeping through the night
          if you've been applying everything taught so far.
          <br /><br />
          Believe it—it's real: YOU WILL SLEEP!
        </p>
      </>
    ),
  },
  {
    title: 'Future Module',
    emoji: '🚀',
    content: (
      <>
        <p>
          At the end of the method, we have this module to prepare you for situations
          that will eventually come up:
        </p>
        <ul>
          <li>When you're off routine for some reason;</li>
          <li>When you travel;</li>
          <li>When your baby is under the weather, gets vaccines, or cuts a tooth;</li>
          <li>Or when they go through a developmental leap.</li>
        </ul>
        <p>
          I won't leave you on your own—no way!
          <br /><br />
          I'll guide you on how to handle each of these situations so your little one
          keeps sleeping well all night! 😉
          <br /><br />
          <strong>REMEMBER:</strong> You can and should ask for our help at any
          point in the method!
          <br /><br />
          Send your questions, because we're here to hold your hand and walk through
          every step with you!
          <br /><br />
          Okay?
        </p>
      </>
    ),
  },
]

export default function CourseModules() {
  return (
    <section className="course-modules">
      <div className="container">
        <h2 className="modules-title">
          See step-by-step the method that will save your sleep!
        </h2>
        <div className="modules-list">
          {modules.map((mod, i) => (
            <div key={i} className="module-card">
              <div className="module-card-inner">
                <div className="module-text">
                  <h3 className="module-title">{mod.title}</h3>
                  <div className="module-content">{mod.content}</div>
                </div>
                <div className="module-emoji-wrap">
                  <span className="module-emoji" aria-hidden>{mod.emoji}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
