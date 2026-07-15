// Runtime smoke test: server-render every view with real data and assert
// key content appears. Catches runtime errors a successful build can't.
// Run: npx esbuild scripts/smoke.jsx --bundle --format=esm --jsx=automatic --outfile=scripts/smoke.mjs && node scripts/smoke.mjs
import { renderToString } from 'react-dom/server'
import Home from '../src/views/Home.jsx'
import Learn from '../src/views/Learn.jsx'
import Ask from '../src/views/Ask.jsx'
import Build from '../src/views/Build.jsx'
import App from '../src/App.jsx'
import { buildFounderRoadmap } from '../src/logic/matchPathway.js'

const noop = () => {}
let failures = 0

function check(name, element, ...expected) {
  try {
    const html = renderToString(element)
    const missing = expected.filter((s) => !html.includes(s))
    if (missing.length) {
      failures++
      console.log(`FAIL ${name}: missing ${JSON.stringify(missing)}`)
    } else {
      console.log(`PASS ${name}`)
    }
  } catch (err) {
    failures++
    console.log(`FAIL ${name}: threw ${err.message}\n${err.stack}`)
  }
}

check('App shell (home)', <App />, 'Flare Knowledge Hub', 'فلير')
check('Home', <Home navigate={noop} />, 'Google Maps', '#73', 'Startup Qatar', 'Ask Flare')
check('Learn legal grid', <Learn params={null} navigate={noop} />, 'PATH-001', 'PATH-002', 'PATH-003', 'Knowledge Hub Library')
check(
  'Learn legal detail (deep link)',
  <Learn params={{ pathwayId: 'PATH-001' }} navigate={noop} />,
  'MOCI Mainland Company',
  'Reserve trade name',
  'Last reviewed:',
  '2026-07-01',
)
check('Ask', <Ask navigate={noop} />, 'Flare Spark', 'Marhaba', 'Scripted preview')
check(
  'Build default (local-public / idea)',
  <Build params={null} navigate={noop} />,
  'MOCI Mainland Company',
  'PATH-001',
  'Sell physical goods',
  'Validate',
)
check(
  'Build deep link (intl-services / established)',
  <Build params={{ customerTypeId: 'intl-services', stageId: 'established' }} navigate={noop} />,
  'QFC (Qatar Financial Centre) Company',
  'PATH-002',
  'common law',
)

// Exercise the matcher directly for all three pathways, both stages —
// this is the actual "AI" for tonight, so it gets its own coverage.
for (const customerTypeId of ['local-public', 'intl-services', 'industrial-trade']) {
  for (const stageId of ['idea', 'established']) {
    try {
      const result = buildFounderRoadmap({ customerTypeId, stageId })
      if (!result.pathway || !result.stages || result.stages.length !== 5) {
        throw new Error('malformed roadmap result')
      }
      console.log(`PASS matcher(${customerTypeId}, ${stageId}) -> ${result.pathway.id}`)
    } catch (err) {
      failures++
      console.log(`FAIL matcher(${customerTypeId}, ${stageId}): ${err.message}`)
    }
  }
}

console.log(failures ? `\n${failures} check(s) failed` : '\nAll smoke checks passed')
process.exit(failures ? 1 : 0)
