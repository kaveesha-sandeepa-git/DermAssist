import { questions } from '../../../features/prototype/data'
import { useAppContext } from '../../../app/context'

export default function ABCDEQuestionnaire() {
  const { mobileStep, currentQuestion, answerQuestion, prevQuestion } = useAppContext()

  return (
    <div id="mob-step-2" className={mobileStep === '2' ? 'space-y-4' : 'hidden space-y-4'}>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0D7377] uppercase">Step 2 of 4 • Adaptive ABCDE Check</span>
                  <span id="q-counter" className="text-xs font-semibold text-slate-500">{`Question ${currentQuestion + 1} of ${questions.length}`}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-teal-50/60 border border-teal-200">
                  <div className="text-[11px] font-bold text-[#0D7377] uppercase mb-1" id="q-category">{questions[currentQuestion].cat}</div>
                  <h3 className="font-bold text-base text-[#0F2942] leading-snug" id="q-text">{questions[currentQuestion].q}</h3>
                  <p className="text-xs text-slate-600 mt-1.5" id="q-helper">{questions[currentQuestion].help}</p>
                </div>

                <div className="space-y-2.5">
                  <button onClick={answerQuestion} className="w-full touch-target bg-[#0284C7] hover:bg-sky-700 text-white font-semibold rounded-xl px-4 text-sm text-left flex justify-between items-center shadow-sm">
                    <span>Yes, I noticed change</span>
                    <span>→</span>
                  </button>
                  <button onClick={answerQuestion} className="w-full touch-target bg-white hover:bg-slate-100 text-[#0F2942] border border-slate-300 font-semibold rounded-xl px-4 text-sm text-left flex justify-between items-center">
                    <span>No change noticed</span>
                    <span>→</span>
                  </button>
                  <button onClick={answerQuestion} className="w-full touch-target bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 font-medium rounded-xl px-4 text-sm text-left flex justify-between items-center">
                    <span>Not sure</span>
                    <span>→</span>
                  </button>
                </div>
              </div>

              <button onClick={() => prevQuestion()} className="w-full touch-target bg-white border border-slate-300 text-slate-700 font-semibold rounded-xl py-2.5 text-xs">
                ← Previous Step
              </button>
            </div>
  )
}
