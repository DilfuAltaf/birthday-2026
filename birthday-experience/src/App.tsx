import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import { unlockAudio } from './lib/sfx'
import { OpeningScene } from './scenes/OpeningScene'
import { LoadingScreen } from './scenes/intro/LoadingScreen'
import { WelcomeScene } from './scenes/welcome/WelcomeScene'
import { FindLetterScene } from './scenes/FindLetterScene'
import { LetterZoomTransition } from './scenes/find-letter/LetterZoomTransition'
import { SecretFeelingsQuizScene } from './scenes/SecretFeelingsQuizScene'
import { BirthdayMessageScene } from './scenes/BirthdayMessageScene'

// Three.js only loads when the visitor reaches the final scene.
const OneLastThingScene = lazy(() =>
  import('./scenes/OneLastThingScene').then((module) => ({ default: module.OneLastThingScene })),
)

// The letter epilogue (and its PDF generator) loads on demand too.
const LetterBackScene = lazy(() =>
  import('./scenes/letter-back/LetterBackScene').then((module) => ({
    default: module.LetterBackScene,
  })),
)

type Stage =
  | 'loading'
  | 'welcome'
  | 'opening'
  | 'find-letter'
  | 'secret-feelings-quiz'
  | 'birthday'
  | 'one-last-thing'
  | 'letter-back'

/**
 * A Little World, Just for You — scene flow:
 * loading → welcome invitation → opening → Find the Secret Letter →
 * (letter zoom) → Secret Feelings Quiz → Birthday Experience →
 * One Last Thing → A Letter Back to Me.
 */
function App() {
  const [stage, setStage] = useState<Stage>('loading')
  // Letter-to-quiz paper bridge: mounts when the opened letter hands
  // over to the quiz and dissolves once the quiz page is in place.
  const [letterZoom, setLetterZoom] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  // Browsers only allow sound after a real interaction — unlock the
  // audio context on the first pointer/key press so later scenes work.
  useEffect(() => {
    const unlock = () => unlockAudio()
    window.addEventListener('pointerdown', unlock)
    window.addEventListener('keydown', unlock)
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])

  return (
    <>
    <AnimatePresence mode="wait" initial={false}>
      {stage === 'loading' ? (
        <LoadingScreen key="loading" onDone={() => setStage('welcome')} />
      ) : stage === 'welcome' ? (
        <WelcomeScene key="welcome" onYes={() => setStage('opening')} />
      ) : stage === 'opening' ? (
        <OpeningScene key="opening" onEnter={() => setStage('find-letter')} />
      ) : stage === 'find-letter' ? (
        <FindLetterScene
          key="find-letter"
          onContinue={() => {
            setLetterZoom(true)
            setStage('secret-feelings-quiz')
          }}
        />
      ) : stage === 'secret-feelings-quiz' ? (
        <SecretFeelingsQuizScene
          key="secret-feelings-quiz"
          onContinue={() => setStage('birthday')}
        />
      ) : stage === 'birthday' ? (
        <BirthdayMessageScene
          key="birthday-message"
          onOneLastThing={() => setStage('one-last-thing')}
        />
      ) : stage === 'letter-back' ? (
        <Suspense
          fallback={
            <main className="flex min-h-dvh items-center justify-center bg-background">
              <p className="font-pixel text-pixel-xs text-soft-pink uppercase">
                a letter back to me is loading…
              </p>
            </main>
          }
        >
          <LetterBackScene key="letter-back" />
        </Suspense>
      ) : (
        <Suspense
          fallback={
            <main className="flex min-h-dvh items-center justify-center bg-background">
              <p className="font-pixel text-pixel-xs text-soft-pink uppercase">
                one last thing is loading…
              </p>
            </main>
          }
        >
          <OneLastThingScene
            key="one-last-thing"
            onLetterBack={() => setStage('letter-back')}
          />
        </Suspense>
      )}
    </AnimatePresence>
    {letterZoom ? (
      <LetterZoomTransition
        reduced={prefersReducedMotion === true}
        onDone={() => setLetterZoom(false)}
      />
    ) : null}
    </>
  )
}

export default App
