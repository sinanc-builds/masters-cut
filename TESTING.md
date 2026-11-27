# Masters Cut - Manual QA Checklist

## 1. Smoke / App Load
- [ ] `index.html` loads without white screen.
- [ ] No blocking JavaScript errors in browser console.
- [ ] Bottom navigation switches all tabs correctly.
- [ ] PWA still runs as standalone when installed.

## 2. Persistence (Critical)
- [ ] Enter a full Daily Look Check for today and save.
- [ ] Refresh browser: all values remain.
- [ ] Close and reopen mobile browser/app: all values remain.
- [ ] Save another update on the same day: same date entry is updated, no duplicate day row is created.
- [ ] Start values (start weight/waist/body-fat) remain stable after later daily edits.
- [ ] Reset flow asks for confirmation before deleting.

## 3. Daily Look Check
- [ ] Inputs exist for: weight, waist, body-fat, energy, hunger, sleep, motivation, training performance, look state (neutral/flat/puffy), notes.
- [ ] Decimal values accept comma and dot formats.
- [ ] Notes persist and reload.
- [ ] Energy/Hunger/Sleep/Motivation/Training Performance persist in range 1-5.

## 4. Dashboard Calculations
- [ ] Current weight equals latest saved weight.
- [ ] Start weight equals profile start weight.
- [ ] Weight difference = current - start.
- [ ] Waist difference = current waist - start waist.
- [ ] Body fat displayed from latest entry.
- [ ] Fat mass = weight * bodyFat / 100.
- [ ] Lean mass = weight - fatMass.
- [ ] Score shows a value between 0 and 100.
- [ ] Streak increments only for consecutive days with entries.
- [ ] Weekly trend text changes when data changes.

## 5. Recommendation Logic
- [ ] Set look state `flat` and save -> recommendation includes hydration/salt/smart carbs message.
- [ ] Set look state `puffy` and save -> recommendation includes hydration/steps/consistency message.
- [ ] Keep weekly weight and waist stable -> reassurance recommendation appears.
- [ ] Simulate rapid weekly weight drop (> ~1.1 kg/week) -> muscle-loss warning appears.
- [ ] Set sleep low (1-2) -> recovery-focused recommendation appears.
- [ ] Recommendations avoid fake medical claims.

## 6. Backup / Restore
- [ ] Export JSON downloads a file.
- [ ] Export JSON also writes payload into text area.
- [ ] Import valid JSON from text area restores state.
- [ ] Import valid JSON from file picker restores state.
- [ ] Invalid JSON import fails safely with user feedback.
- [ ] Import asks for confirmation before replacing local state.

## 7. Mobile UX (Android focus)
- [ ] Inputs stay visible when keyboard opens.
- [ ] Focused input scrolls into view automatically.
- [ ] Buttons remain tappable with keyboard open.
- [ ] Bottom nav does not overlap important form actions.
- [ ] Cards and text remain readable at narrow widths (360px-412px).
- [ ] No horizontal scrolling in normal usage.

## 8. Invalid Input Tests
- [ ] Empty fields do not crash app.
- [ ] Non-numeric input in decimal fields does not crash app.
- [ ] Out-of-range values are clamped to safe limits.
- [ ] Very long notes are trimmed safely.

## 9. PWA / Offline Behavior
- [ ] Service worker installs successfully.
- [ ] Reopen app offline after first load: shell still loads.
- [ ] App updates correctly after cache version change.

## 10. Pre-Deployment Checks
- [ ] Confirm no edits were made to unrelated project folders.
- [ ] Confirm only required files are in production package.
- [ ] Confirm all interactive buttons have working handlers.
- [ ] Confirm no obvious broken UI states on dashboard/check/settings.
- [ ] Confirm localStorage key contains expected state schema (`version: 3`).
