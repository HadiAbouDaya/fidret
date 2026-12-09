import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { walkthroughMoments, walkthroughSchedule, walkthroughTimeout } from '../src/lib/signal-walkthrough.ts';

test('published walkthrough snapshots match the independent Python model', () => {
  const replay = spawnSync('python3', ['-c', `
import json, sys
from experiments.sensor_freshness.model import FreshnessModel, LatestReadingBaseline, Reading
payload = json.load(sys.stdin)
model = FreshnessModel(payload['timeout'])
baseline = LatestReadingBaseline()
rows = []
for point in payload['schedule']:
    value = point['reading']
    reading = Reading(value['sourceTime'], value['value']) if value else None
    snapshot = model.step(point['now'], reading)
    reference = baseline.step(point['now'], reading)
    rows.append({
        'snapshot': {
            'state': snapshot.state,
            'currentValue': snapshot.current_value,
            'acceptedSourceTime': snapshot.accepted_source_time,
            'acceptedAge': snapshot.accepted_age,
            'recoveryCount': snapshot.recovery_count,
            'decision': snapshot.decision,
        },
        'baselineValue': reference.current_value,
    })
json.dump(rows, sys.stdout)
`], {
    cwd: new URL('..', import.meta.url),
    input: JSON.stringify({ timeout: walkthroughTimeout, schedule: walkthroughSchedule }),
    encoding: 'utf8',
  });
  assert.equal(replay.status, 0, replay.stderr);
  const rows = JSON.parse(replay.stdout) as { snapshot: WalkthroughSnapshot; baselineValue: number }[];
  assert.equal(rows.length, walkthroughSchedule.length);
  for (const [index, point] of walkthroughSchedule.entries()) {
    assert.deepEqual(rows[index]?.snapshot, point.expected, `moment ${point.key ?? 'warmup'}`);
  }
  // Show the policy difference at expiry and on a stale packet, not an invented improvement rate.
  assert.equal(rows[2]?.baselineValue, 21);
  assert.equal(rows[2]?.snapshot.currentValue, null);
  assert.equal(rows[3]?.baselineValue, 22);
  assert.equal(rows[3]?.snapshot.currentValue, null);
});

type WalkthroughSnapshot = typeof walkthroughSchedule[number]['expected'];

test('walkthrough includes the timeout boundary and withholds both recovery candidates and stale data', () => {
  const boundary = walkthroughMoments.find((moment) => moment.key === 'expired');
  assert.equal(boundary?.expected.acceptedAge, walkthroughTimeout);
  assert.equal(boundary?.expected.currentValue, null);
  for (const moment of walkthroughMoments) {
    if (moment.expected.state === 'fresh') {
      assert.ok(moment.expected.acceptedAge < walkthroughTimeout);
      assert.equal(moment.expected.recoveryCount, 2);
    } else {
      assert.equal(moment.expected.currentValue, null);
    }
  }
});

test('signal-freshness page replay summary matches experiments.sensor_freshness.replay_all()', () => {
  const summary = spawnSync('python3', ['-c', `
import json
from experiments.sensor_freshness.replay import replay_all
scenarios = replay_all()['scenarios'].values()
print(json.dumps({
    'scenarios': len(scenarios),
    'points': sum(s['summary']['observations'] for s in scenarios),
    'guarded_invalid': sum(s['summary']['guarded_age_invalid'] for s in scenarios),
    'baseline_invalid': sum(s['summary']['baseline_age_invalid'] for s in scenarios),
    'rollbacks': sum(s['summary']['baseline_timestamp_rollbacks'] for s in scenarios),
}))
`], { cwd: new URL('..', import.meta.url), encoding: 'utf8' });
  assert.equal(summary.status, 0, summary.stderr);
  const totals = JSON.parse(summary.stdout) as Record<string, number>;
  assert.deepEqual(totals, { scenarios: 5, points: 33, guarded_invalid: 0, baseline_invalid: 8, rollbacks: 2 });
  const page = readFileSync(new URL('../src/pages/explorations/signal-freshness.astro', import.meta.url), 'utf8');
  assert.match(page, /33 time points/);
  assert.match(page, /zero expired values/);
  assert.match(page, /8 expired values and 2 timestamp rollbacks/);
});
