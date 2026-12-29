/**
 * The animated story of each crate: a drawing whose parts appear and move by
 * step. `on` says at which steps a part is seen ("1-3,5"); `mv` where it is
 * from a step on ("0:40,20;2:300,20"). Drawn in 640 x 400.
 */
export interface Scene { steps: string[]; svg: string }

export const seen = (on: string, step: number) => on.split(',').some((r) => { const [a, b] = r.split('-').map(Number); return step >= a && step <= (b ?? a) })
export const place = (mv: string, step: number) => { let at = ''; for (const m of mv.split(';')) { const [s, xy] = m.split(':'); if (step >= +s) at = xy } const [x, y, k = 1] = at.split(',').map(Number); return `translate(${x}px,${y}px) scale(${k})` }

const P = '#fff4d6', K = '#1f0d12', R = '#c8261d', G = '#ffc53d', B = '#1b6f8f', V = '#1f7a5c', S = '#e9d8b4'
const g = (on: string, inner: string, mv = '') => `<g class="s${seen(on, 0) ? ' on' : ''}" data-on="${on}"${mv ? ` data-mv="${mv}" style="transform:${place(mv, 0)}"` : ''}>${inner}</g>`
const t = (x: number, y: number, s: string, o: { size?: number; fill?: string; a?: string; w?: number } = {}) => `<text x="${x}" y="${y}" font-size="${o.size ?? 20}" fill="${o.fill ?? K}" text-anchor="${o.a ?? 'start'}" font-weight="${o.w ?? 700}">${s}</text>`
const box = (x: number, y: number, w: number, h: number, fill = P, rx = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${K}" stroke-width="5"/>`
const tag = (w: number, s: string, fill = G, c = K) => box(0, 0, w, 40, fill, 6) + t(w / 2, 27, s, { a: 'middle', fill: c, size: 19 })
const line = (d: string, c = P, dash = '2 13') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${dash}"/>`
const person = (x: number, y: number, c: string) => `<g transform="translate(${x} ${y})" stroke="${K}" stroke-width="5"><path d="M-30 74Q-30 28 0 28T30 74Z" fill="${c}"/><circle r="21" cy="6" fill="#e8b48c"/><path d="M-21 3Q-20 -19 2 -18T21 3Q6 -4 -4 -8Q-10 1 -21 3Z" fill="${K}"/></g>`
const tick = (x: number, y: number, c = V) => `<circle cx="${x}" cy="${y}" r="16" fill="${c}" stroke="${K}" stroke-width="4"/><path d="M${x - 7} ${y}l5 6 9-12" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
const cross = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="16" fill="${R}" stroke="${K}" stroke-width="4"/><path d="M${x - 6} ${y - 6}l12 12m0-12l-12 12" stroke="${P}" stroke-width="5" stroke-linecap="round"/>`
const mail = `<g>${box(0, 0, 54, 38, P, 3)}<path d="M2 3L27 23L52 3" fill="none" stroke="${K}" stroke-width="4"/></g>`
const phone = (x: number, y: number) => box(x, y, 150, 250, K, 22) + `<rect x="${x + 10}" y="${y + 14}" width="130" height="222" rx="12" fill="#cfe4de"/><rect x="${x + 52}" y="${y + 20}" width="46" height="8" rx="4" fill="${K}"/>`
const robot = (x: number, y: number) => `<g transform="translate(${x} ${y})" stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M0 -44V-62"/><circle cy="-68" r="8" fill="${R}" class="blink"/><rect x="-44" y="-44" width="88" height="66" rx="14" fill="#a7c9cf"/><rect x="-32" y="-30" width="64" height="32" rx="9" fill="${K}"/><circle cx="-14" cy="-14" r="7" fill="${G}" stroke="none"/><circle cx="14" cy="-14" r="7" fill="${G}" stroke="none"/><path d="M-13 12H13"/><path d="M-30 28H30V76H-30Z" fill="#7fb0b8"/><path d="M-30 38L-52 62M30 38L52 62" stroke-width="10" stroke-linecap="round"/></g>`

const sync = `
  ${line('M236 118H404')}
  ${g('2-3', `<rect x="284" y="92" width="72" height="52" fill="#1b6f8f"/>${cross(320, 118)}${t(320, 82, 'offline', { a: 'middle', fill: P })}`)}
  <path d="M14 66H232L246 112H0Z" fill="${R}" stroke="${K}" stroke-width="5"/><path d="M50 66L40 112H82L88 66ZM126 66V112H168L162 66Z" fill="${P}"/>
  ${box(14, 112, 218, 236)}${t(123, 50, 'The till', { a: 'middle', fill: P, size: 26 })}
  ${box(28, 128, 190, 52, '#cfe4de')}${t(42, 162, 'Coffee')}
  ${g('0-3', t(206, 162, '2.50', { a: 'end' }))}${g('4-5', `<rect x="146" y="136" width="68" height="36" rx="5" fill="${G}"/>` + t(206, 162, '2.80', { a: 'end' }))}
  ${person(70, 252, B)}<path d="M20 322H226V346H20Z" fill="#a9652f" stroke="${K}" stroke-width="5"/>
  <path d="M126 322V282H206V322Z" fill="${G}" stroke="${K}" stroke-width="5"/><rect x="138" y="291" width="56" height="16" fill="${K}"/>
  ${box(408, 66, 218, 282)}${t(517, 50, 'The office', { a: 'middle', fill: P, size: 26 })}
  ${box(422, 82, 190, 52, '#cfe4de')}${t(436, 116, 'Coffee')}
  ${g('0-2', t(600, 116, '2.50', { a: 'end' }))}${g('3-5', `<rect x="540" y="90" width="68" height="36" rx="5" fill="${G}"/>` + t(600, 116, '2.80', { a: 'end' }))}
  ${t(424, 164, 'Sales received', { size: 18 })}
  ${person(560, 252, '#7a3b88')}<path d="M414 322H620V346H414Z" fill="#a9652f" stroke="${K}" stroke-width="5"/>
  ${g('0-5', tag(96, 'Sale 1'), '0:114,206;1:426,176')}
  ${g('2-5', tag(96, 'Sale 2'), '0:114,206;4:426,222')}
  ${g('3-4', tag(100, 'New price', P), '0:530,178,.9;4:112,206')}
  ${g('5', tick(236, 118) + tick(404, 118))}
  ${t(320, 384, 'PostgreSQL in the office, SQLite in the till', { a: 'middle', fill: P, size: 18, w: 500 })}`

const automations = `
  ${line('M168 96H214M390 96H444M530 200V226M448 300H398')}
  ${box(16, 34, 152, 124)}<path d="M16 42Q16 34 24 34H160Q168 34 168 42V66H16Z" fill="${R}" stroke="${K}" stroke-width="5"/>${t(92, 57, 'WHEN', { a: 'middle', fill: P, size: 18 })}
  ${t(92, 96, 'Invoice', { a: 'middle' })}${t(92, 122, '3 days late', { a: 'middle' })}
  ${box(214, 34, 176, 124)}<path d="M214 42Q214 34 222 34H382Q390 34 390 42V66H214Z" fill="${B}" stroke="${K}" stroke-width="5"/>${t(302, 57, 'ONLY IF', { a: 'middle', fill: P, size: 18 })}
  ${t(302, 96, 'They owe', { a: 'middle' })}${t(302, 122, 'over $500', { a: 'middle' })}${g('1-5', tick(388, 40))}
  ${robot(530, 112)}
  ${g('2', `<path d="M392 178H636V252H392Z" fill="${P}" stroke="${K}" stroke-width="5"/>${t(514, 208, 'Did they say when', { a: 'middle', size: 19 })}${t(514, 235, 'they will pay? No.', { a: 'middle', size: 19 })}`)}
  ${g('0-1,3-5', `<g>${box(448, 226, 164, 124)}<path d="M448 234Q448 226 456 226H604Q612 226 612 234V258H448Z" fill="${V}" stroke="${K}" stroke-width="5"/>${t(530, 249, 'DO THIS', { a: 'middle', fill: P, size: 18 })}${t(530, 290, 'WhatsApp to', { a: 'middle' })}${t(530, 316, 'the customer', { a: 'middle' })}</g>`)}
  ${g('3-5', tick(608, 232))}
  ${line('M236 300H190')}
  ${g('0-2', `<g opacity=".45">${box(236, 262, 162, 76)}</g>`)}${g('3-5', box(236, 262, 162, 76, '#bfe6c8') + t(317, 294, 'Hello Ana, your', { a: 'middle', size: 17 }) + t(317, 318, 'invoice is late', { a: 'middle', size: 17 }))}
  <g transform="translate(22 178)">${phone(0, 0)}</g>
  ${g('4-5', `<g class="ring">${box(14, 226, 166, 82, G)}${t(97, 260, 'Reminder sent', { a: 'middle', size: 19 })}${t(97, 288, 'to Ana’s Bakery', { a: 'middle', size: 17, w: 500 })}</g>`)}
  ${g('0-4', `<path d="M0 -22Q3 -3 22 0Q3 3 0 22Q-3 3 -22 0Q-3 -3 0 -22Z" fill="${G}" stroke="${K}" stroke-width="4"/>`, '0:92,158;1:302,158;2:620,178;3:530,350;4:166,226')}`

const events = `
  ${line('M226 200H270M376 200H410M410 200L446 112M410 200L446 290')}
  ${box(14, 84, 212, 236)}${t(120, 64, 'Your app', { a: 'middle', fill: K, size: 26 })}
  ${box(30, 102, 180, 58, '#cfe4de')}${g('0-3', t(48, 138, 'Order 41') + tick(186, 131))}${g('4', t(48, 138, 'Order 42') + cross(186, 131))}
  ${t(30, 190, 'News to send', { size: 18 })}<rect x="30" y="202" width="180" height="96" rx="8" fill="${S}" stroke="${K}" stroke-width="4" stroke-dasharray="9 8"/>
  <circle cx="323" cy="200" r="53" fill="${P}" stroke="${K}" stroke-width="5"/>${t(323, 126, 'Messages', { a: 'middle', fill: K, size: 19 })}
  ${g('0,2-4', t(323, 207, 'NATS', { a: 'middle' }))}${g('1', `<circle cx="323" cy="200" r="50" fill="${R}"/>` + t(323, 207, 'down', { a: 'middle', fill: P }))}
  ${[['Warehouse', 60], ['Billing', 238]].map(([n, y]) => box(446, +y, 180, 104) + t(536, +y + 36, n as string, { a: 'middle' }) + g('3-4', t(520, +y + 78, 'Order 41', { a: 'middle', size: 18, w: 500 }) + tick(590, +y + 71))).join('')}
  ${g('0-2', mail, '0:93,230;2:296,181')}${g('2-3', mail, '0:93,230;2:296,181;3:422,42')}${g('2-3', mail, '0:93,230;2:296,181;3:422,220')}
  ${g('4', `<g opacity=".4">${mail}</g><path d="M-8 44L62 -6" stroke="${R}" stroke-width="7" stroke-linecap="round"/>`, '0:93,230')}`

const hs = [40, 52, 34, 60, 46, 170, 72, 48, 58, 38, 50, 44], zs = [30, 44, 60, 118, 164, 178, 150, 96, 70, 52, 40, 28]
const logs = `
  ${box(14, 14, 612, 372)}
  ${box(30, 30, 300, 44, '#fff')}${g('0-2', t(46, 59, 'What happened?', { fill: '#8a7466', w: 500 }))}${g('3', t(46, 59, 'door open'))}
  ${g('0-1', t(610, 59, 'This month', { a: 'end' }))}${g('2-3', t(610, 59, 'Tuesday, 10:00 to 11:00', { a: 'end', size: 18 }))}
  ${g('0-1', hs.map((h, i) => `<rect x="${40 + i * 47}" y="${276 - h}" width="35" height="${h}" fill="${i === 5 ? R : V}"/>`).join(''))}
  ${g('2-3', zs.map((h, i) => `<rect x="${40 + i * 47}" y="${276 - h}" width="35" height="${h}" fill="${i > 2 && i < 8 ? R : V}"/>`).join(''))}
  <path d="M32 278H608" stroke="${K}" stroke-width="5"/>
  ${g('1', `<rect x="264" y="92" width="58" height="188" fill="${G}" opacity=".45" stroke="${K}" stroke-width="4"/>` + t(293, 301, 'Tuesday', { a: 'middle', size: 18 }))}
  ${g('0', t(320, 330, '4,812,300 records', { a: 'middle', size: 26 }))}${g('1', t(320, 340, 'Drag over the spike…', { a: 'middle', size: 22 }))}${g('2', t(320, 330, '1,204 records', { a: 'middle', size: 26 }))}
  ${g('3', ['10:32  Truck 7  door open at the harbor', '10:31  Truck 7  door open at the harbor', '10:29  Truck 4  door open at the harbor'].map((r, i) => `<rect x="32" y="${290 + i * 30}" width="576" height="26" fill="${i % 2 ? '#fff' : S}"/><circle cx="48" cy="${303 + i * 30}" r="6" fill="${R}"/>` + t(64, 309 + i * 30, r, { size: 17, w: 500 })).join(''))}`

const row = (y: number, l: string, v: string, fill = '#fff') => t(40, y + 29, l) + box(206, y, 190, 42, fill) + t(222, y + 28, v, { w: 500 })
const fields = `
  ${box(14, 14, 408, 372)}${t(40, 58, 'Truck 7', { size: 28 })}
  ${row(82, 'Plate', 'ABC-123')}${row(140, 'Driver', 'Ana Pérez')}
  ${g('0-1', `<rect x="40" y="206" width="356" height="46" rx="8" fill="${G}" stroke="${K}" stroke-width="5"/>` + t(218, 236, '+ Add a field', { a: 'middle' }))}
  ${g('2', row(198, 'Insured until', ''))}${g('3', row(198, 'Insured until', 'next week?', '#f6c4bd') + t(206, 270, 'This must be a date', { fill: R, size: 18 }))}${g('4', row(198, 'Insured until', '14 Mar 2027', '#d3efd9') + tick(396, 219))}
  ${g('1', `<g>${box(446, 100, 180, 190)}${t(536, 134, 'What kind?', { a: 'middle' })}<rect x="460" y="150" width="152" height="36" fill="${G}"/>${t(474, 175, 'A date')}${t(474, 214, 'A number', { w: 500 })}${t(474, 250, 'A person', { w: 500 })}</g>`)}
  ${g('4', `<g>${box(446, 100, 180, 190)}${t(536, 134, 'Due soonest', { a: 'middle' })}${['Truck 7', 'Truck 2', 'Truck 9'].map((n, i) => `<rect x="460" y="${150 + i * 42}" width="152" height="34" fill="${i ? S : G}"/>` + t(474, 174 + i * 42, n, { w: i ? 500 : 700 })).join('')}</g>`)}
  ${g('0', person(536, 180, B) + t(536, 292, 'Your customer', { a: 'middle' }))}`

const certifications = `
  ${line('M206 128H236M404 128H434')}
  ${box(14, 48, 192, 164, K)}<rect x="24" y="58" width="172" height="112" fill="#7d4488"/><path d="M94 88L132 114L94 140Z" fill="${G}"/><rect x="24" y="184" width="172" height="10" fill="#6b5560"/>
  ${g('0', `<rect x="24" y="184" width="70" height="10" fill="${G}"/>`)}${g('1-4', `<rect x="24" y="184" width="172" height="10" fill="${G}"/>` + tick(200, 54))}
  ${box(236, 48, 168, 164)}${t(320, 82, 'Quiz', { a: 'middle', size: 22 })}${[100, 134, 168].map((y, i) => `<circle cx="262" cy="${y + 9}" r="10" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M286 ${y + 9}H${[372, 350, 380][i]}" stroke="${S}" stroke-width="12" stroke-linecap="round"/>`).join('')}
  ${g('1-4', `<circle cx="262" cy="143" r="6" fill="${V}"/>`)}${g('2-4', tick(400, 54))}
  ${box(434, 48, 192, 164)}${t(530, 84, 'Grade', { a: 'middle', size: 22 })}${g('0-1', t(530, 158, '–', { a: 'middle', size: 54 }))}${g('2-4', t(530, 160, '92', { a: 'middle', size: 64, fill: V }) + t(530, 194, '80 needed', { a: 'middle', size: 18, w: 500 }))}
  ${g('3-4', `<g>${box(120, 238, 270, 142)}<rect x="132" y="250" width="246" height="118" fill="none" stroke="${G}" stroke-width="4"/>${t(255, 284, 'Certificate', { a: 'middle', size: 24 })}${t(255, 312, 'Ana Pérez', { a: 'middle', w: 500 })}${t(255, 348, '7KQ-2M9-XA0', { a: 'middle', size: 22 })}</g>`)}
  ${g('4', `<g>${box(420, 262, 206, 96, '#cfe4de')}${t(436, 294, '7KQ-2M9-XA0', { w: 500 })}${t(436, 334, 'It is genuine', { fill: '#145a41' })}${tick(600, 327)}</g>`)}`

const channels = `
  ${line('M206 172H246M386 172L446 72M386 172H446M386 172L446 272')}
  ${box(14, 96, 192, 152)}${t(110, 82, 'Your message', { a: 'middle', fill: P, size: 22 })}${t(32, 138, 'Hello Ana,')}${t(32, 168, 'your order', { w: 500 })}${t(32, 198, 'A-1042 is ready.', { w: 500 })}
  ${box(246, 122, 140, 100, G)}${t(316, 166, 'magic_', { a: 'middle', size: 23 })}${t(316, 194, 'channels', { a: 'middle', size: 23 })}
  ${[['Email', 32], ['WhatsApp', 132], ['Team chat', 232]].map(([n, y]) => box(446, +y, 180, 80) + t(462, +y + 47, n as string) + g(n === 'WhatsApp' ? '1,3' : '1-3', tick(598, +y + 40))).join('')}
  ${g('1', mail, '0:290,153;1:530,8')}
  ${box(14, 296, 410, 76)}${t(32, 341, 'WhatsApp goes through')}
  ${g('0-1', box(278, 312, 132, 44, B) + t(344, 341, 'Zoho', { a: 'middle', fill: P }))}${g('2-3', box(278, 312, 132, 44, R) + t(344, 341, 'Meta', { a: 'middle', fill: P }))}
  ${g('3', mail, '0:290,153;3:530,110')}`

const cell = (s: string, c = '#fff') => box(0, 0, 176, 42, c) + t(88, 28, s, { a: 'middle', w: 500 })
const map = `
  ${[[14, 'In the database'], [416, 'On the invoice']].map(([x, n]) => box(+x, 60, 210, 290) + t(+x + 105, 44, n as string, { a: 'middle', fill: P, size: 24 })).join('')}
  ${[80, 134, 188].map((y) => `<rect x="433" y="${y}" width="176" height="42" rx="8" fill="${S}" stroke="${K}" stroke-width="4" stroke-dasharray="8 8"/>`).join('')}
  ${[['Name', 80], ['Address', 134], ['Total', 188]].map(([n, y]) => g('0-4', cell(n as string), `0:31,${y}`) + g('0-4', cell(n as string, '#d3efd9'), `0:31,${y};1:433,${y}`)).join('')}
  ${line('M236 208H404')}<ellipse cx="320" cy="208" rx="32" ry="106" fill="none" stroke="${K}" stroke-width="22"/><ellipse cx="320" cy="208" rx="32" ry="106" fill="none" stroke="${G}" stroke-width="12"/>
  ${g('2-4', cell('Tax number', G), '0:31,280;2:31,242')}
  ${g('3-4', `<rect x="433" y="242" width="176" height="42" rx="8" fill="${S}" stroke="${K}" stroke-width="4" stroke-dasharray="8 8"/>`)}
  ${g('4', cell('Tax number', '#d3efd9'), '0:31,242;4:433,242')}
  ${g('2', `<g class="ring">${box(170, 156, 300, 98, R)}${t(320, 196, 'Stop!', { a: 'middle', fill: P, size: 26 })}${t(320, 230, 'Tax number has no place', { a: 'middle', fill: P })}</g>`)}
  ${g('4', tick(620, 66))}`

export const scenes: Record<string, Scene> = {
  'magic-sync': { svg: sync, steps: ['The cashier sells a coffee.', 'The sale travels to the office.', 'The internet drops. The till keeps selling.', 'Meanwhile, the office changes the price.', 'The connection returns: the waiting sale goes up, the new price comes down.', 'Both sides agree. Nobody typed anything twice.'] },
  'magic-automations': { svg: automations, steps: ['An invoice becomes three days late.', 'The rule checks: do they owe more than $500? Yes.', 'A robot reads their messages: did they say when they will pay? No.', 'The customer gets a WhatsApp reminder.', 'And you get the notification.'] },
  'magic-events': { svg: events, steps: ['An order is saved, and its news is saved with it.', 'The message system is down. The news waits, safe.', 'It comes back, and the news leaves.', 'The warehouse and billing both hear about it.', 'An order that was never saved? Its news never existed.'] },
  'magic-logs': { svg: logs, steps: ['A month of records, counted in a moment.', 'Something happened on Tuesday. Drag over it.', 'Now you see that hour, minute by minute.', 'Search, and read exactly what happened.'] },
  'magic-fields': { svg: fields, steps: ['Your customer needs one more field.', 'They choose what kind it is: a date.', 'It appears on the form. No new release.', 'A wrong value is refused, with the reason.', 'And lists can sort by it, like any other field.'] },
  'magic-certifications': { svg: certifications, steps: ['Someone watches a lesson.', 'They take the quiz.', 'They pass: 92, and 80 was enough.', 'They claim their numbered certificate.', 'Anyone can check that the number is genuine.'] },
  'magic-channels': { svg: channels, steps: ['You write the message once.', 'It goes out by email, WhatsApp and chat.', 'One day you change your WhatsApp provider. It is a setting.', 'The same message still arrives.'] },
  'magic-map': { svg: map, steps: ['A customer’s details live in the database.', 'They are copied to the invoice, each to its place.', 'Someone adds a tax number and forgets the invoice. The build stops.', 'So they make a place for it.', 'Now nothing is left behind.'] },
}
