// Смоук-тест: рендерим все экраны через react-dom/server и проверяем ключевые элементы.
import React from 'react'
import { renderToString } from 'react-dom/server'
import Landing from '../src/components/Landing.jsx'
import SelfAssessment from '../src/components/SelfAssessment.jsx'
import Questionnaire from '../src/components/Questionnaire.jsx'
import Concepts from '../src/components/Concepts.jsx'
import Results from '../src/components/Results.jsx'
import Sandbox from '../src/components/Sandbox.jsx'
import Header from '../src/components/Header.jsx'
import CodeModal from '../src/components/CodeModal.jsx'
import App from '../src/App.jsx'
import { SELF_SPHERES } from '../src/data/axes.js'
import { CONCEPTS } from '../src/data/concepts.js'

const store = new Map()
globalThis.window = {
  localStorage: {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  },
  location: { origin: 'https://example.github.io', pathname: '/Tensor-20-Axes/', search: '', hash: '' },
  history: { replaceState() {} },
  addEventListener() {},
  removeEventListener() {},
  setTimeout: (fn) => 0,
  scrollTo() {},
}
globalThis.document = {
  createElement: () => ({ style: {}, select() {}, remove() {} }),
  body: { appendChild() {} },
  execCommand() {},
  addEventListener() {},
  removeEventListener() {},
}

const axes = [0, 100, 50, 37, 24, 89, 12, 61, 75, 33, 42, 99, 1, 19, 81, 66, 28, 70, 55, 44]
const self = Object.fromEntries(SELF_SPHERES.map((s) => [s.id, 8]))
const concepts = Object.fromEntries(CONCEPTS.map((c, i) => [c.id, { rating: (i % 10) + 1 }]))

const noop = () => {}
const cases = [
  ['Header(dark)', <Header screen="quiz" onNavigate={noop} onSandbox={noop} onOpenCode={noop} theme="dark" onToggleTheme={noop} />],
  ['Header', <Header screen="results" onNavigate={noop} onSandbox={noop} onOpenCode={noop} canReturnToResults theme="light" onToggleTheme={noop} />],
  ['Landing', <Landing testLength="express" setTestLength={noop} onStart={noop} onSandbox={noop} />],
  ['SelfAssessment', <SelfAssessment ratings={self} onChange={noop} onBack={noop} onNext={noop} />],
  ['Questionnaire', <Questionnaire testLength="express" answers={{ 1: 1, 2: 0.5 }} onAnswer={noop} onBack={noop} onFinish={noop} />],
  ['Concepts', <Concepts ratings={concepts} onChange={noop} onBack={noop} onFinish={noop} />],
  ['Results', <Results axes={axes} selfRatings={self} conceptRatings={concepts} onSandbox={noop} onRestart={noop} />],
  ['Results(guest)', <Results axes={axes} selfRatings={self} conceptRatings={concepts} onSandbox={noop} onRestart={noop} isGuest />],
  ['Sandbox', <Sandbox axes={axes} onChange={noop} onApply={noop} onOpenCode={noop} />],
  ['CodeModal', <CodeModal open axes={axes} onClose={noop} onLoadProfile={noop} />],
  ['App', <App />],
]

let failed = 0
for (const [name, element] of cases) {
  try {
    const html = renderToString(element)
    if (!html || html.length < 200) throw new Error('слишком короткий вывод: ' + html.length)
    console.log(`ok   ${name.padEnd(16)} ${String(html.length).padStart(6)} символов`)
  } catch (error) {
    failed++
    console.log(`FAIL ${name}: ${error.message}`)
  }
}

const byName = (name) => renderToString(cases.find(([caseName]) => caseName === name)[1])
const landing = byName('Landing')
const questionsRendered = byName('Questionnaire')
const results = byName('Results')
const headerLight = byName('Header')
const headerDark = byName('Header(dark)')
const app = byName('App')
const checks = [
  ['Лендинг содержит «Начать анализ»', landing.includes('Начать анализ')],
  ['Лендинг содержит «Открыть симулятор 20 осей»', landing.includes('Открыть симулятор 20 осей')],
  ['Лендинг содержит «Экспресс»', landing.includes('Экспресс')],
  ['Лендинг содержит «Полный»', landing.includes('Полный')],
  ['Опросник содержит 5 вариантов ответа', ['Полностью согласен', 'Скорее согласен', 'Нейтрально', 'Скорее не согласен', 'Полностью не согласен'].every((t) => questionsRendered.includes(t))],
  ['Результаты: «Перевод на обычный язык»', results.includes('Перевод на обычный язык')],
  ['Результаты: «Ожидание vs Реальность»', results.includes('Ожидание vs Реальность')],
  ['Результаты: «Матрица концептов»', results.includes('Матрица концептов')],
  ['Результаты: кнопка симулятора', results.includes('Открыть в симуляторе')],
  ['Результаты: код профиля', results.includes('Скопировать код профиля')],
  ['Нет видимых undefined/NaN', !/undefined|NaN/.test(landing + questionsRendered + results)],
  ['Переключатель тёмной темы', headerLight.includes('Включить тёмную тему')],
  ['Курсор-негатив отрисован', app.includes('cursor-ring')],
  ['Размытые поля фона', (app.match(/aurora__blob--/g) || []).length === 3],
  ['Зерно по всей странице', app.includes('page-grain')],
  ['Переключатель светлой темы', headerDark.includes('Включить светлую тему')],
]
for (const [label, passed] of checks) {
  if (!passed) failed++
  console.log(`${passed ? 'ok  ' : 'FAIL'} ${label}`)
}

console.log(failed ? `\n${failed} проверок не прошло` : '\nВсе проверки прошли')
process.exit(failed ? 1 : 0)
