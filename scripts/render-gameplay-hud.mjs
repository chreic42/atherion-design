// Run from the repository root. Pass --check to verify checked-in previews.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const tokens = read('tokens/aetherion.tokens.json');
function token(key) {
  const entry = key.split('.').reduce((value, part) => value?.[part], tokens);
  assert(entry && '$value' in entry, `Unknown design token: ${key}`);
  const value = entry.$value;
  return typeof value === 'string' && /^\{.+\}$/.test(value)
    ? token(value.slice(1, -1))
    : value.hex ?? value.value ?? value;
}

function resolve(value) {
  if (typeof value === 'string' && /^\{.+\}$/.test(value)) return token(value.slice(1, -1));
  if (Array.isArray(value)) return value.map(resolve);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolve(item)]));
  }
  return value;
}

const layout = file => resolve(read(file));
const sibling = (file, ref) => path.join(path.dirname(file), ref);
const overallFile = 'gameplay/hud-layout.layout.yaml';
const overall = layout(overallFile);
const files = Object.fromEntries(Object.entries(overall.views).map(([key, ref]) => [key, sibling(overallFile, ref)]));
const { bottom, minimap, quest, group, encounter, conversation } =
  Object.fromEntries(Object.entries(files).map(([key, file]) => [key, layout(file)]));
const segmentedFile = sibling(files.group, group.battery);
const segmented = layout(segmentedFile);
const [batteryFile, key] = segmented.geometryFrom.split('#');
const battery = layout(sibling(segmentedFile, batteryFile))[key];
const avatarFile = sibling(files.conversation, 'aetherion-avatar.layout.yaml');
const avatar = layout(avatarFile);

const color = name => token(`color.${name}`);
const font = name => token(`font.${name}`);
const number = value => Number(value.toFixed(4));
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const size = (width, height, markup) => ({ width, height, markup });
const gradients = `<defs>
  <linearGradient id="hud-surface" x1="0" x2="1" y1="0" y2="1">
    <stop stop-color="${token('surface.gradientStart')}"/>
    <stop offset="1" stop-color="${token('surface.gradientEnd')}"/>
  </linearGradient>
  <linearGradient id="hud-border" x1="0" x2="1" y1="0" y2="1">
    <stop stop-color="${token('surface.borderStart')}"/>
    <stop offset="1" stop-color="${token('surface.borderEnd')}"/>
  </linearGradient>
</defs>`;

function cutPath(x, y, width, height, cut) {
  const r = x + width, b = y + height;
  return `M${x + cut} ${y}H${r - cut}L${r} ${y + cut}V${b - cut}L${r - cut} ${b}H${x + cut}L${x} ${b - cut}V${y + cut}Z`;
}

function frame(x, y, width, height, cut, stroke = token('border.standard')) {
  const inset = stroke / 2;
  return `<path d="${cutPath(x + inset, y + inset, width - stroke, height - stroke, cut)}" fill="url(#hud-surface)" fill-opacity="${token('surface.opacity')}" stroke="url(#hud-border)" stroke-width="${stroke}"/>`;
}

function text(x, y, value, px, { family = font('body'), weight = font('regular'), fill = color('text'),
  anchor = 'start', shadow = false } = {}) {
  return `<text x="${x}" y="${y}" dominant-baseline="central" text-anchor="${anchor}" font-family="${family}, sans-serif" font-weight="${weight}" font-size="${px}" fill="${fill}"${shadow ? ` style="text-shadow: 0 1px 2px ${color('surfaceLowest')}"` : ''}>${escape(value)}</text>`;
}

const heading = { family: font('heading'), weight: font('semibold') };
function batteryView(horizontal, fraction, id = 'battery') {
  const length = battery.count * battery.segmentHeight + (battery.count - 1) * battery.gap;
  const w = horizontal ? battery.segmentHeight : battery.width;
  const h = horizontal ? battery.width : battery.segmentHeight;
  const fill = fraction > token('health.warningThreshold') ? battery.health
    : fraction > token('health.criticalThreshold') ? color('health.warning') : color('health.critical');
  const markup = Array.from({ length: battery.count }, (_, i) => {
    const offset = i * (battery.segmentHeight + battery.gap);
    const x = horizontal ? offset : 0;
    const y = horizontal ? 0 : length - offset - h;
    const shape = cutPath(x, y, w, h, battery.cut);
    const amount = number(Math.max(0, Math.min(1, fraction * battery.count - i)));
    if (amount === 1) return `<path d="${shape}" fill="${fill}"/>`;
    const base = `<path d="${shape}" fill="${battery.empty}"/>`;
    if (!amount) return base;
    const edge = horizontal ? number(x + w * amount) : number(y + h * (1 - amount));
    const clip = `${id}-partial-segment`;
    return `${base}<clipPath id="${clip}"><rect x="${x}" y="${horizontal ? y : edge}" width="${horizontal ? number(w * amount) : w}" height="${horizontal ? h : number(h * amount)}"/></clipPath><path d="${shape}" fill="${fill}" clip-path="url(#${clip})"/>`;
  }).join('\n');
  return size(horizontal ? length : w, horizontal ? h : length, markup);
}

const place = (id, x, y, markup) => `<g id="${id}" transform="translate(${x} ${y})">${markup}</g>`;

function groupView() {
  const rows = [['Hannes', 0.8], ['Mara with an …', 0.34], ['Theo', 0]];
  assert(rows.length === group.players);
  const health = rows.map(([, hp], i) => batteryView(true, hp, `ally-${i + 1}`));
  const { width, height } = health[0];
  const rowHeight = group.nameLineHeight + group.gap + height;
  const markup = rows.map(([name, hp], i) => {
    const y = i * (rowHeight + group.rowGap);
    const barY = y + group.nameLineHeight + group.gap;
    const failure = hp === 0 ? text(width / 2, barY + height / 2, 'SYSTEM FAILURE',
      token('font.size.labelSmall'), { anchor: 'middle' }) : '';
    return text(0, y + group.nameLineHeight / 2, name, group.nameSize, heading)
      + place(`ally-hp-${i + 1}`, 0, barY, health[i].markup) + failure;
  }).join('\n');
  return size(width, rows.length * rowHeight + (rows.length - 1) * group.rowGap, markup);
}

function minimapView() {
  const { size: w, cut, border } = minimap;
  assert.equal(minimap.fit, 'cover');
  const [aspectX, aspectY] = minimap.renderAspect;
  const sampleWidth = 120;
  const sampleHeight = number(sampleWidth * aspectY / aspectX);
  const outline = cutPath(border / 2, border / 2, w - border, w - border, cut);
  return size(w, w, `<clipPath id="map-clip"><path d="${cutPath(0, 0, w, w, cut)}"/></clipPath>
<g clip-path="url(#map-clip)">
  <svg width="${w}" height="${w}" viewBox="0 0 ${sampleWidth} ${sampleHeight}" preserveAspectRatio="xMidYMid slice">
    <rect width="${sampleWidth}" height="${sampleHeight}" fill="${color('surfaceHigh')}"/>
    <path d="M12 80H47V34H100 M47 80V92H82" fill="none" stroke="${color('outlineMuted')}" stroke-width="${token('spacing.8')}"/>
    <path d="M92 0H120V100H110L85 79V51L92 39Z" fill="${color('surfaceLowest')}"/>
    <path d="M60 41l9 9-9 9-9-9Z" fill="none" stroke="${color('shield')}" stroke-width="2"/>
    <path d="M38 68l5 5-5 5-5-5Z" fill="${color('outline')}"/>
    <path d="M105 71l5 5-5 5-5-5Zm-3 2 6 6m0-6-6 6" fill="none" stroke="${color('health.critical')}" stroke-width="1.5"/>
    <path d="M77 18l5 5-5 5-5-5Z" fill="${color('questObjective')}"/>
  </svg>
</g>
<path d="${outline}" fill="none" stroke="${color('outline')}" stroke-width="${border}"/>`);
}

function questView() {
  const { textWidth, paddingX: px, paddingY: py, titleLineHeight, textLineHeight, gap } = quest;
  const description = ['Restore the facility systems', 'and locate the control room.'];
  const objective = '◆ Reach the control room';
  const width = textWidth + 2 * px;
  const descY = py + titleLineHeight + gap;
  const objectiveY = descY + description.length * textLineHeight + gap;
  const height = objectiveY + textLineHeight + py;
  const outline = cutPath(quest.border / 2, quest.border / 2, width - quest.border, height - quest.border, quest.cut);
  const markup = `<path d="${outline}" fill="url(#hud-surface)" fill-opacity="${token('surface.opacity')}" stroke="${color('outline')}" stroke-width="${quest.border}"/>`
    + text(px, py + titleLineHeight / 2, 'Transfer Facility', quest.titleSize, heading)
    + description.map((line, i) => text(px, descY + (i + 0.5) * textLineHeight, line, quest.textSize)).join('')
    + text(px, objectiveY + textLineHeight / 2, objective, quest.textSize, { fill: color('questObjective') });
  return size(width, height, markup);
}

function avatarView() {
  const center = avatar.size / 2;
  const ring = (radius, count, stroke) => {
    assert(radius + stroke / 2 <= center, 'Avatar ring overflows its view');
    const pitch = 2 * Math.PI * radius / count;
    const segment = pitch * avatar.preview.segmentFill;
    return `<circle r="${radius}" stroke-width="${stroke}" stroke-dasharray="${number(segment)} ${number(pitch - segment)}"/>`;
  };
  const markup = `<g transform="translate(${center} ${center})" fill="none" stroke="${color('primary')}">
    ${ring(avatar.outerRadius, avatar.outerCount, avatar.preview.outerStroke)}
    ${ring(avatar.innerRadius, avatar.innerCount, avatar.preview.innerStroke)}
    <circle r="${avatar.coreRadius}" fill="${color('primary')}"/>
  </g>`;
  return size(avatar.size, avatar.size, markup);
}

function conversationView(interactive = false) {
  const d = conversation;
  const variant = interactive ? d.variants.modal : d.variants.transmission;
  const { lines, responses, speaker } = d.preview;
  const width = variant.width;
  const bodyBottom = d.paddingY + d.titleLineHeight + d.gap + lines.length * d.textLineHeight;
  const responseHeight = interactive ? d.gap + responses.length * variant.responseHeight
    + (responses.length - 1) * variant.responseGap : 0;
  const h = bodyBottom + responseHeight + d.paddingY;
  const inset = d.border / 2;
  let markup = `<path d="${cutPath(inset, inset, width - d.border, h - d.border, d.cut)}" fill="url(#hud-surface)" fill-opacity="${d.surfaceOpacity}" stroke="${d.borderColor}" stroke-width="${d.border}"/>`
    + text(d.paddingX, d.paddingY + d.titleLineHeight / 2, speaker, d.titleSize,
      { family: d.titleFont, weight: d.titleWeight, fill: d.textColor })
    + lines.map((line, i) => text(d.paddingX, d.paddingY + d.titleLineHeight + d.gap + (i + 0.5) * d.textLineHeight,
      line, d.textSize, { family: d.textFont, weight: d.textWeight, fill: d.textColor })).join('');
  if (d.preview.signal) {
    const s = d.signal;
    const w = s.heights.length * s.barWidth + (s.heights.length - 1) * s.gap;
    markup += s.heights.map((height, i) => `<rect x="${width - d.paddingX - w + i * (s.barWidth + s.gap)}" y="${d.paddingY + (d.titleLineHeight + Math.max(...s.heights)) / 2 - height}" width="${s.barWidth}" height="${height}" fill="${s.color}"/>`).join('');
  }
  if (interactive) markup += responses.map((response, i) => {
    const y = bodyBottom + d.gap + i * (variant.responseHeight + variant.responseGap);
    return frame(d.paddingX, y, width - 2 * d.paddingX, variant.responseHeight, variant.responseCut)
      + text(width / 2, y + variant.responseHeight / 2, response, variant.responseSize,
        { family: variant.responseFont, weight: variant.responseWeight, anchor: 'middle' });
  }).join('');
  return size(width, h, markup);
}

function encounterView(viewWidth = encounter.maxWidth + 2 * encounter.widthInset, left = encounter.widthInset, right = viewWidth - encounter.widthInset) {
  const d = encounter;
  const w = Math.min(d.maxWidth, 2 * Math.min(viewWidth / 2 - left, right - viewWidth / 2));
  assert(w > 0, 'No horizontal space for a legible Encounter HUD; report to PO');
  const { headerHeight, statusLineHeight, phaseThresholds } = d.preview;
  const h = Math.max(d.minHeight, 2 * d.paddingY + headerHeight + d.healthBarHeight + statusLineHeight + 2 * d.rowGap);
  const y = d.paddingY + headerHeight + d.rowGap;
  const barWidth = w - 2 * d.paddingX;
  const statusY = y + d.healthBarHeight + d.rowGap;
  // Keep the existing continuous Factory Walker bar and markers; the restyle is frame-only.
  const bar = `<path d="${cutPath(d.paddingX, y, barWidth, d.healthBarHeight, 3)}" fill="#121c22" stroke="#617078"/>
    <path d="${cutPath(d.paddingX + 1, y + 1, (barWidth - 2) * 0.75, d.healthBarHeight - 2, 2)}" fill="#ce716b"/>`;
  const markers = phaseThresholds.map(threshold => {
    const x = number(d.paddingX + threshold * barWidth);
    return `<path d="M${x - 4} ${y - 5}h8l-4 5Z" fill="#ffe6ac"/><path d="M${x} ${y}v${d.healthBarHeight}" stroke="#ffe6ac" stroke-width="3"/>`;
  }).join('');
  const legacyText = { family: 'sans-serif', fill: '#e1e3df' };
  const legacyValue = { ...legacyText, fill: '#9aa7ac' };
  const markup = frame(0, 0, w, h, d.cut, d.border)
    + text(d.paddingX, d.paddingY + headerHeight / 2, 'FACTORY WALKER', d.nameSize, legacyText)
    + text(w - d.paddingX, d.paddingY + headerHeight / 2, '2250 / 3000 HP', d.valueSize, { ...legacyValue, anchor: 'end' })
    + bar + markers
    + text(d.paddingX, statusY + statusLineHeight / 2, 'PHASE 1 | ARMORED', d.statusSize, legacyValue);
  return size(w, h, markup);
}

function bottomView() {
  // Use the accepted contour, not its separate hardware-matrix concept artwork.
  const svg = fs.readFileSync('gameplay/bottom-hud.svg', 'utf8').replaceAll('\r\n', '\n');
  const gradient = svg.match(/<linearGradient id="surface"[^]*?<\/linearGradient>/)?.[0];
  const contour = svg.match(/<g fill-opacity="[^"]+">\s*<path d="[^"]+" fill="url\(#surface\)"[^>]*\/>\s*<\/g>/)?.[0];
  const { width, height } = bottom.surface;
  assert(gradient && contour && svg.includes(`viewBox="0 0 ${width} ${height}"`), 'Accepted Bottom HUD preview is missing or stale');
  return size(width, height, `<defs>${gradient}</defs>${contour}`);
}

function compose(resolution, scale, talking = false) {
  const factor = Math.min(...resolution.map((value, i) => value / overall.reference[i])) * scale / 100;
  const [w, h] = resolution.map(value => Math.round(value / factor));
  const b = bottomView();
  const left = bottom.surface.leftShoulder + bottom.surface.topRise;
  const right = b.width - bottom.surface.rightShoulder - bottom.surface.topRise;
  const center = (left + right) / 2;
  const bx = w / 2 - center, by = h - bottom.anchor.margin - b.height;
  const m = minimapView(), mx = w - minimap.margin - m.width, my = minimap.margin;
  const q = questView(), qx = w - quest.margin - q.width;
  const qy = qx >= bx + b.width + quest.minGap ? h - quest.margin - q.height : my + m.height + quest.minGap;
  assert(overall.conversationAnchor === 'replace-group');
  const widgets = [['bottom', bx, by, b], ['minimap', mx, my, m], ['quest', qx, qy, q],
    [talking ? 'conversation' : 'group', talking ? conversation.variants.transmission.margin : group.margin,
      talking ? conversation.variants.transmission.margin : group.margin, talking ? conversationView() : groupView()]];
  if (!talking) {
    const e = encounterView(w, group.margin + groupView().width + encounter.neighborClearance, mx - encounter.neighborClearance);
    widgets.push(['encounter', (w - e.width) / 2, encounter.top, e]);
  }

  const collisions = [];
  for (const [i, [id, x, y, view]] of widgets.entries()) {
    assert(x >= 0 && y >= 0 && x + view.width <= w && y + view.height <= h, `${id} exceeds ${w}x${h}`);
    for (const [other, ox, oy, box] of widgets.slice(i + 1)) {
      const overlapX = Math.max(x, ox), overlapY = Math.max(y, oy);
      const width = Math.min(x + view.width, ox + box.width) - overlapX;
      const height = Math.min(y + view.height, oy + box.height) - overlapY;
      if (width > 0 && height > 0) collisions.push({ pair: `${id}/${other}`, x: overlapX, y: overlapY, width, height });
    }
  }
  const overlay = collisions.map(({ pair, x, y, width, height }) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color('feedback.error')}" fill-opacity="0.2" stroke="${color('feedback.error')}" stroke-dasharray="4 4"><title>${pair}: ${width} by ${height} logical px overlap</title></rect>`).join('\n');
  const markup = `<rect width="${w}" height="${h}" fill="${color('surfaceLowest')}"/>\n`
    + widgets.map(([id, x, y, view]) => place(id, x, y, view.markup)).join('\n') + '\n' + overlay;
  return { ...size(w, h, markup), collisions };
}

const check = process.argv.includes('--check');
function write(file, title, view, bleed = 0) {
  const width = view.width + 2 * bleed, height = view.height + 2 * bleed;
  const output = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${-bleed} ${-bleed} ${width} ${height}">\n<title>${escape(title)}</title>\n${gradients}\n${view.markup}\n</svg>\n`;
  if (check) {
    assert(fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n') === output, `${file} needs regeneration`);
  } else {
    fs.writeFileSync(file, output);
  }
}

if (process.argv.includes('--conversation-only')) {
  write('components/conversation-console.svg', 'Conversation Console: transmission, no response area', conversationView());
  write('components/conversation-console-dialogue.svg', 'Conversation Console: modal response presentation, placeholder content', conversationView(true));
  write('gameplay/hud-layout-conversation.svg', 'Gameplay HUD: transmission replaces group and hides encounter',
    compose(overall.reference, overall.referenceScale, true));
  console.log('Generated communication previews only; responsive validation deferred.');
} else {
const reference = compose(overall.reference, overall.referenceScale);
const transmission = compose(overall.reference, overall.referenceScale, true);
const maximum = compose(overall.reference, Math.max(...overall.scales));
assert.equal(reference.collisions.length, 0, 'Reference HUD has a collision');
assert.equal(transmission.collisions.length, 0, 'Reference conversation HUD has a collision');
write('gameplay/hud-layout.svg', 'Gameplay HUD: group, active encounter and quest; Bottom HUD contour only', reference);
write('gameplay/hud-layout-conversation.svg', 'Gameplay HUD: transmission replaces group and hides encounter', transmission);
write('gameplay/hud-layout-200.svg', 'Gameplay HUD at 200%: centered Encounter HUD with symmetric neighbor clearance', maximum);
write('gameplay/minimap.svg', 'Minimap: schematic terrain and placeholder marker art', minimapView());
// Standalone text previews leave room for glyph overhang and shadows, outside the layout bounds.
write('gameplay/quest-tracker.svg', 'Quest Tracker: wrapped example on the production petrol panel', questView(), 4);
write('gameplay/group-hud.svg', 'Group HUD: downed label treatment is illustrative', groupView(), 4);
write('components/segmented-progress-bar.svg', 'Horizontal HP battery: partial fill', batteryView(segmented.previewOrientation === 'horizontal', 0.72));
write('components/segmented-progress-bar-vertical.svg', 'Vertical HP battery: critical state, reduced motion', batteryView(false, 0.17));
write('components/aetherion-avatar.svg', 'Aetherion Avatar: still frame', avatarView());
write('components/conversation-console.svg', 'Conversation Console: transmission, no response area', conversationView());
write('components/conversation-console-dialogue.svg', 'Conversation Console: modal response presentation, placeholder content', conversationView(true));
write('gameplay/encounter-hud.svg', 'Encounter HUD: Factory Walker, measured frame and bar; sample HP', encounterView());

const resolutions = [overall.reference, ...overall.additionalResolutions];
let cases = 0, conflicts = 0;
for (const resolution of resolutions) {
  for (const scale of overall.scales) {
    for (const talking of [false, true]) {
      cases++;
      const view = compose(resolution, scale, talking);
      assert.equal(view.collisions.length, 0, `HUD overlap at ${resolution.join('x')} @ ${scale}%`);
      if (!view.collisions.length) continue;
      conflicts++;
      console.log(`${resolution.join('x')} @ ${scale}% (${view.width}x${view.height} logical): `
        + view.collisions.map(({ pair, width, height }) => `${pair} overlaps ${width}x${height}`).join(', '));
    }
  }
}
console.log(`${check ? 'Verified' : 'Generated'} 12 previews; checked ${cases} HUD cases (${conflicts} diagnosed with overlaps).`);
}
