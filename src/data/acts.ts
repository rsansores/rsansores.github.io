/** Everything the site says about each project. Edit here; every page follows. */
export interface Act {
  slug: string
  kind: 'crate' | 'tool'
  /** The name people install. */
  name: string
  /** The poster's stage name. */
  trick: string
  /** Under the poster: the pain, in the words of whoever has it. */
  pain: string
  /** The page's h1: what it is for, no jargon. */
  headline: string
  lead: string
  seoTitle: string
  seoDescription: string
  keywords: string[]
  /** The story: what goes wrong today. */
  story: string[]
  usual: string
  instead: string
  gives: { title: string; text: string }[]
  /** What it still asks for. Never leave out a server or an account. */
  needs: string[]
  notFor: string
  faq: { q: string; a: string }[]
  install: { label: string; cmd: string }[]
  crates: string[]
  npm: string[]
  repo: string
  demo?: { label: string; url: string }
  docs?: string
  shot?: { file: string; alt: string; caption: string }
  /** background, rays, ink, accent, title */
  colors: { bg: string; ray: string; ink: string; accent: string; title: string }
  pairs: string[]
}

const gh = (r: string) => `https://github.com/rsansores/${r}`

export const acts: Act[] = [
  {
    slug: 'magic-sync',
    kind: 'crate',
    name: 'magic_sync',
    trick: 'In Two Places at Once',
    pain: 'When the internet drops, our shops stop working.',
    headline: 'Keep every shop, truck and laptop working without internet',
    lead: 'Each place carries its own small copy of the data it needs. The connection drops, work goes on, and everything catches up by itself when it returns.',
    seoTitle: 'Offline-first sync for PostgreSQL and SQLite in Rust',
    seoDescription: 'magic_sync keeps partial copies of your PostgreSQL data on SQLite devices, so shops, vehicles and field laptops keep working offline. A free Rust crate, no extra service.',
    keywords: ['offline-first sync', 'PostgreSQL to SQLite sync', 'Rust sync engine', 'partial replication', 'edge devices'],
    story: [
      'A till loses its connection at noon. The queue grows, the staff write sales on paper, and someone spends the evening typing them in.',
      'Most sync tools replay a long list of changes in order. Lose one and the two sides quietly disagree. Get one stuck and everything behind it waits.',
    ],
    usual: 'A hosted sync service between your database and your devices, or a home-made one that somebody repairs by hand.',
    instead: 'A library inside your own server that compares what each device has with what it should have, and sends the difference.',
    gives: [
      { title: 'Each place gets only its part', text: 'A shop receives its own products and customers, not the whole company’s.' },
      { title: 'It heals itself', text: 'A device that was away for a week catches up from how things are today.' },
      { title: 'One bad record blocks nobody', text: 'It is set aside and tried again later while the rest keeps flowing.' },
      { title: 'Progress you can believe', text: '“Register 7 has 480 of 500 products” counts only what the register confirmed.' },
      { title: 'Change settings from afar', text: 'Ask a device for a new setting and see whether it accepted it.' },
    ],
    needs: ['A Rust app with PostgreSQL 14 or later', 'SQLite on each device', 'Your own way to carry messages between them: HTTP, a queue, even a USB stick'],
    notFor: 'Several people editing the same line of the same document at the same time. Look at Automerge or Yjs for that.',
    faq: [
      { q: 'What happens to sales made while offline?', a: 'They are saved on the device and travel to the server when the connection is back, filed under the device that made them.' },
      { q: 'Do I need to run another server?', a: 'No. It is a library that runs inside the Rust server you already have.' },
      { q: 'Can the devices run something other than Rust?', a: 'Yes. The protocol is written down, so a device can be built in any language.' },
    ],
    install: [{ label: 'Rust', cmd: 'cargo add magic_sync' }, { label: 'Vue dashboard', cmd: 'npm i magic_sync_dashboard' }],
    crates: ['magic_sync'], npm: ['magic_sync_dashboard'],
    repo: gh('magic_sync'), docs: 'https://rsansores.github.io/magic_sync/',
    colors: { bg: '#1b6f8f', ray: '#2382a5', ink: '#0b2430', accent: '#ffc53d', title: '#fff4d6' },
    pairs: ['magic-events', 'magic-logs', 'ticket-editor'],
  },
  {
    slug: 'magic-automations',
    kind: 'crate',
    name: 'magic_automations',
    trick: 'The Invisible Hand',
    pain: 'Every customer wants a different reminder, and each one is a ticket for us.',
    headline: 'Let your users build their own “when this happens, do that”',
    lead: 'Give the people who use your app a friendly editor to write their own rules. They stop asking your team, and you stop hard-coding reminders.',
    seoTitle: 'Let users build automations inside your own app (Rust + Vue)',
    seoDescription: 'magic_automations adds a user-friendly rule builder to your app: when something happens, do this. Runs over your own PostgreSQL data. Free Rust engine and Vue 3 editor.',
    keywords: ['workflow automation Rust', 'rule builder Vue', 'embedded automations', 'Zapier alternative in your app', 'PostgreSQL automation'],
    story: [
      '“When an invoice is three days late, remind the customer on WhatsApp. If they still have not paid two days later, tell their account manager.” Reasonable. Then the next customer wants four days.',
      'You can write each one by hand forever, or send your data to an outside automation service and hope it understands it.',
    ],
    usual: 'An outside automation platform with its own accounts, its own bill and a copy of your data.',
    instead: 'An editor on a page of your app and an engine beside your data. Rules read as plain sentences.',
    gives: [
      { title: 'Try it on last month first', text: '“It would have fired 30 times, for these 30 invoices.” Nothing is sent while testing.' },
      { title: 'Limits built in', text: 'Quiet hours, a maximum per hour, and a switch that stops everything.' },
      { title: 'A diary of every run', text: 'What it saw, what it decided and what it did, for anyone who asks why.' },
      { title: 'AI only where words matter', text: 'A rule can ask an AI a yes-or-no question, or draft itself from a description. You choose the AI.' },
      { title: 'It sees only what you allow', text: 'Your database decides which data a rule may read.' },
    ],
    needs: ['A Rust app with PostgreSQL 14 or later', 'Vue 3.5 for the ready editor', 'Small connections you write for your own actions, and for an AI if you want one'],
    notFor: 'Connecting hundreds of outside apps with ready-made connectors. This one works on your app’s own data.',
    faq: [
      { q: 'Do my users need to know how to program?', a: 'No. They build a rule step by step, and the editor shows it back to them as a sentence.' },
      { q: 'Could a bad rule message everyone at once?', a: 'You can cap how often a rule fires, test it against the past before switching it on, and stop it with one switch.' },
      { q: 'Will it look like my app?', a: 'Yes. The editor comes without a style of its own, so it takes yours.' },
    ],
    install: [{ label: 'Rust', cmd: 'cargo add magic_automations' }, { label: 'Vue editor', cmd: 'npm i magic_automations_vue' }],
    crates: ['magic_automations'], npm: ['magic_automations_vue'],
    repo: gh('magic_automations'), demo: { label: 'Try the live editor', url: 'https://rsansores.github.io/magic_automations/' },
    colors: { bg: '#c8261d', ray: '#d8392c', ink: '#2b0806', accent: '#ffc53d', title: '#fff4d6' },
    pairs: ['magic-channels', 'magic-fields', 'magic-events'],
  },
  {
    slug: 'magic-events',
    kind: 'crate',
    name: 'magic_events',
    trick: 'The Faithful Dove',
    pain: 'The order was saved, but the warehouse never heard about it.',
    headline: 'Tell your other systems what happened, and never lose the message',
    lead: 'When something is saved, the news goes out. When the save is undone, no news was ever sent. Even if something crashes in between.',
    seoTitle: 'Transactional outbox for PostgreSQL and NATS in Rust',
    seoDescription: 'magic_events sends an event only if your PostgreSQL transaction was saved, and always if it was. A transactional outbox for Rust and NATS JetStream, behind one function.',
    keywords: ['transactional outbox Rust', 'PostgreSQL events', 'NATS JetStream outbox', 'CloudEvents Rust', 'reliable event publishing'],
    story: [
      'An order is saved and your app is about to tell the warehouse. At that moment it restarts. The order exists, the warehouse never hears, and nobody notices until the customer calls.',
      'The well-known cure is called an outbox. It is simple to explain and long to build well, so many teams skip it.',
    ],
    usual: 'A change-tracking pipeline to host and watch, or a fragile “save, then send” that fails silently.',
    instead: 'One extra line where you save. The message is stored with your data and delivered as soon as it can be.',
    gives: [
      { title: 'No false news', text: 'If the save is cancelled, the message disappears with it.' },
      { title: 'No lost news', text: 'If the message system is down, messages wait and leave when it returns.' },
      { title: 'One problem message stops nothing', text: 'It is put to one side with the reason, and the others go on.' },
      { title: 'A dashboard for your team', text: 'See what is waiting, and why, at a glance.' },
    ],
    needs: ['A Rust app with PostgreSQL 14 or later', 'A NATS server with JetStream, which carries the messages', 'Vue 3.5 if you want the dashboard'],
    notFor: 'Copying whole tables to another database. A change-data-capture tool such as Debezium does that.',
    faq: [
      { q: 'Can a message arrive twice?', a: 'Rarely, yes. It is delivered at least once, and each carries a unique number so the receiver can ignore a repeat.' },
      { q: 'Do I need NATS?', a: 'Yes. NATS JetStream is what carries the messages to your other systems. It is free and open source.' },
      { q: 'Can systems not written in Rust listen?', a: 'Yes. Messages use CloudEvents, an open format any language can read.' },
    ],
    install: [{ label: 'Rust', cmd: 'cargo add magic_events' }, { label: 'Vue dashboard', cmd: 'npm i magic_events_dashboard' }],
    crates: ['magic_events'], npm: ['magic_events_dashboard'],
    repo: gh('magic_events'),
    colors: { bg: '#f0a81c', ray: '#f7b936', ink: '#33160a', accent: '#c8261d', title: '#33160a' },
    pairs: ['magic-automations', 'magic-logs', 'magic-sync'],
  },
  {
    slug: 'magic-logs',
    kind: 'crate',
    name: 'magic_logs',
    trick: 'The Crystal Ball',
    pain: 'We have millions of records and no quick way to ask “what happened on Tuesday?”',
    headline: 'Find what happened among millions of records, in the database you have',
    lead: 'A fast history explorer for your app: a chart over time, filters with counts, a search box, and the exact rows behind every bar.',
    seoTitle: 'Log explorer on PostgreSQL and TimescaleDB for Rust apps',
    seoDescription: 'magic_logs turns one PostgreSQL + TimescaleDB table into a fast log explorer with charts, filters and search. A free Rust crate and Vue 3 package, no separate log platform.',
    keywords: ['log explorer PostgreSQL', 'TimescaleDB Rust', 'embedded log viewer', 'Elasticsearch alternative for app logs', 'histogram facets'],
    story: [
      'Your app writes down everything that happens. The day someone asks “since when has this been failing?”, the page takes a minute to load, or takes the database down with it.',
      'So a separate log platform arrives, with its own storage, its own logins and its own invoice.',
    ],
    usual: 'A dedicated search or log platform, fed with a second copy of everything.',
    instead: 'The same table, organised so that counts are ready before anyone asks for them.',
    gives: [
      { title: 'A month at a glance', text: 'Charts read ready-made counts instead of going through every row.' },
      { title: 'Drag to zoom', text: 'Brush over a spike and see just those minutes.' },
      { title: 'Filters that tell you how many', text: 'Every option shows its exact count before you click.' },
      { title: 'Takes less room', text: 'Older records are compressed, to roughly a twelfth of their size.' },
      { title: 'Late records still count', text: 'A device that reports days later is added where it belongs.' },
    ],
    needs: ['A Rust app with PostgreSQL 15 or later', 'The free TimescaleDB extension (2.21 or later, except 2.22.0) in that database', 'Vue 3 if you want the explorer'],
    notFor: 'Collecting logs from hundreds of servers, or alerts. It explores one table that your app fills.',
    faq: [
      { q: 'What is TimescaleDB?', a: 'A free add-on that lives inside PostgreSQL and makes it good at data with a date. There is no second database to look after.' },
      { q: 'Can it hide records from some users?', a: 'Yes. Everything is read through a view that you write, so your own access rules apply.' },
      { q: 'Does it come with a design?', a: 'No, on purpose. It brings the behaviour and your app brings the look.' },
    ],
    install: [{ label: 'Rust', cmd: 'cargo add magic_logs' }, { label: 'Vue explorer', cmd: 'npm i magic_logs_explorer' }],
    crates: ['magic_logs'], npm: ['magic_logs_explorer'],
    repo: gh('magic_logs'),
    colors: { bg: '#143f3a', ray: '#1b4f48', ink: '#061a18', accent: '#ff7d5c', title: '#ffe3a6' },
    pairs: ['magic-events', 'magic-sync', 'magic-automations'],
  },
  {
    slug: 'magic-fields',
    kind: 'crate',
    name: 'magic_fields',
    trick: 'The Endless Scarf',
    pain: 'Each customer asks for “just one more field” on the form.',
    headline: 'Let customers add their own fields, without a new release',
    lead: 'A plate on a truck, a birthday on a customer, a signature on an inspection. Your users add the fields they need, and they behave as if you had built them in.',
    seoTitle: 'Custom fields for PostgreSQL apps in Rust and Vue',
    seoDescription: 'magic_fields lets your users add their own typed custom fields: numbers, dates, choices, references. Checked, searchable and fast in PostgreSQL. Free Rust crate and Vue 3 package.',
    keywords: ['custom fields PostgreSQL', 'user-defined fields Rust', 'dynamic form fields Vue', 'EAV alternative', 'typed custom fields'],
    story: [
      'It starts with one extra box on a form. Then another customer wants a different one. Soon there is a column called “notes_2” and a date typed four different ways.',
      'The common shortcut keeps every value as loose text. Then sorting by date stops working, and so does trust in the reports.',
    ],
    usual: 'A form-builder product on the side, or a bag of loose text nobody can filter.',
    instead: 'Real fields inside your own database: a number is a number, a date is a date, a person is a person.',
    gives: [
      { title: 'Twelve kinds of field', text: 'Text, numbers, yes/no, dates, email, phone, choices, and links to people, files or anything else you keep.' },
      { title: 'Mistakes caught at the door', text: 'A wrong value is refused with the reason, and every mistake is shown at once.' },
      { title: 'Filter and sort like any other', text: 'Custom fields are not second-class. Lists can use them quickly.' },
      { title: 'The same rules on screen', text: 'The form checks exactly what the server checks.' },
    ],
    needs: ['A Rust app with PostgreSQL', 'Vue 3.5 for the browser part, with your own input components'],
    notFor: 'Building whole forms from nothing with drag and drop. It adds fields to records you already have.',
    faq: [
      { q: 'Do I have to change my tables?', a: 'No. Your tables stay as they are. A new one beside them holds the added values.' },
      { q: 'Does it work with many customers in one database?', a: 'Yes. Each customer’s values can be kept apart, following your own access rules.' },
      { q: 'Can automations use these fields?', a: 'Yes. magic_automations can read them, so a rule can depend on a field your customer invented.' },
    ],
    install: [{ label: 'Rust', cmd: 'cargo add magic_fields' }, { label: 'Vue', cmd: 'npm i magic_fields_vue' }],
    crates: ['magic_fields'], npm: ['magic_fields_vue'],
    repo: gh('magic_fields'), demo: { label: 'Try the live demo', url: 'https://rsansores.github.io/magic_fields/' },
    colors: { bg: '#f2a7a0', ray: '#f7b9b2', ink: '#3a0d1e', accent: '#1b6f8f', title: '#3a0d1e' },
    pairs: ['magic-automations', 'magic-map', 'validator-utoipa'],
  },
  {
    slug: 'magic-certifications',
    kind: 'crate',
    name: 'magic_certifications',
    trick: 'The Diploma in the Hat',
    pain: 'We train people on our app, but nobody can prove who learned what.',
    headline: 'Teach people to use your app, and certify the ones who can',
    lead: 'Video lessons, quizzes, a grade and a numbered certificate anyone can verify. All inside your app, with the accounts your users already have.',
    seoTitle: 'Add courses, quizzes and certificates to your app (Rust + Vue)',
    seoDescription: 'magic_certifications adds training courses to your app: video lessons, quizzes, grades and certificates anyone can verify. Kept in your PostgreSQL. Free Rust crate and Vue 3 package.',
    keywords: ['LMS Rust', 'certification courses embedded', 'quiz and certificate Vue', 'customer training in app', 'verifiable certificates'],
    story: [
      'New staff ask the same questions every month. You record videos, put them in a folder, and have no idea who watched them.',
      'A course platform would answer that, along with another login, a price per student, and a course that never knows what changed in your app.',
    ],
    usual: 'A separate course platform, with its own accounts and a fee that grows with your users.',
    instead: 'The course lives in your app and your database. Your users are already signed in.',
    gives: [
      { title: 'Certificates that can be checked', text: 'Each has a short number, and catches typing mistakes when someone looks it up.' },
      { title: 'Quizzes that change', text: 'Each attempt draws its questions at random from a larger pool.' },
      { title: 'Fair updates', text: 'Publish a new version and nobody halfway through loses their place.' },
      { title: 'Know what your videos miss', text: 'See which features of your app have no lesson yet, or an outdated one.' },
    ],
    needs: ['A Rust app with PostgreSQL 14 or later', 'Somewhere to store your videos', 'Vue 3 for the ready-made screens'],
    notFor: 'Selling courses to the public. There are no payments or storefront in it.',
    faq: [
      { q: 'Who can see that someone is certified?', a: 'Only people who agree appear in the public list, and they can leave it whenever they like.' },
      { q: 'Can a certificate be withdrawn?', a: 'Yes, with a reason. Its number is never used again.' },
      { q: 'How long does a certificate last?', a: 'You decide, course by course. It starts at 36 months.' },
    ],
    install: [{ label: 'Rust', cmd: 'cargo add magic_certifications' }, { label: 'Vue', cmd: 'npm i magic_certifications_vue' }],
    crates: ['magic_certifications'], npm: ['magic_certifications_vue'],
    repo: gh('magic_certifications'), demo: { label: 'Take the demo course', url: 'https://rsansores.github.io/magic_certifications/' },
    colors: { bg: '#4a2352', ray: '#593062', ink: '#1d0a22', accent: '#ffc53d', title: '#ffe3a6' },
    pairs: ['magic-automations', 'magic-channels', 'magic-fields'],
  },
  {
    slug: 'magic-channels',
    kind: 'crate',
    name: 'magic_channels',
    trick: 'One Voice, Three Mouths',
    pain: 'Changing email provider means rewriting half the app.',
    headline: 'Send email, WhatsApp and chat without marrying a provider',
    lead: 'Write the message once. Which company delivers it becomes a setting you can change on a Friday, not a project.',
    seoTitle: 'Send email, WhatsApp and chat from Rust with one crate',
    seoDescription: 'magic_channels sends email, WhatsApp and chat messages from Rust through interchangeable providers: Zoho, Meta and Mattermost. Swap provider by configuration, not code.',
    keywords: ['send WhatsApp from Rust', 'Rust email crate', 'notification library Rust', 'Meta WhatsApp Cloud API Rust', 'ZeptoMail Rust'],
    story: [
      'Your app sends receipts by email. Then customers want WhatsApp. Then the email company raises its price, and its name turns out to be written in forty places.',
      'Worse, nobody knows whether a message that “failed” was really sent. Try again and the customer gets it twice.',
    ],
    usual: 'A messaging middleman that charges for passing your message to the company that sends it.',
    instead: 'One small library with the same shape for every channel. You deal directly with the provider you choose.',
    gives: [
      { title: 'Swap without surgery', text: 'Change provider in configuration. The code that sends stays the same.' },
      { title: 'It knows when to retry', text: 'It tells apart “it did not go” from “it may have gone”, so you can avoid messaging someone twice.' },
      { title: 'No “Dear {{name}}”', text: 'A message with a missing detail is refused before it leaves.' },
      { title: 'Hears back', text: 'Learn whether it was delivered, and read WhatsApp replies through Meta.' },
    ],
    needs: ['A Rust app. No database needed', 'An account with a provider: Zoho or Meta, or your own Mattermost', 'A few lines of code to add another provider'],
    notFor: 'Marketing campaigns with audiences and open rates. It sends the messages your app needs to send.',
    faq: [
      { q: 'Which providers are included?', a: 'Zoho for email and WhatsApp, Meta for WhatsApp, and Mattermost for chat. You can add your own.' },
      { q: 'Is sending free?', a: 'The crate is free. Your provider charges whatever it charges.' },
      { q: 'Can I test without sending anything?', a: 'Yes. A recorder keeps the messages so your tests can read them.' },
    ],
    install: [{ label: 'Rust', cmd: 'cargo add magic_channels --features zoho,meta,mattermost' }],
    crates: ['magic_channels'], npm: [],
    repo: gh('magic_channels'),
    colors: { bg: '#0f5a48', ray: '#176a56', ink: '#04211a', accent: '#f2a7a0', title: '#ffe3a6' },
    pairs: ['magic-automations', 'magic-events', 'magic-certifications'],
  },
  {
    slug: 'magic-map',
    kind: 'crate',
    name: 'magic_map',
    trick: 'The Transformation',
    pain: 'We added a field, forgot to copy it across, and customers found out first.',
    headline: 'Move data between the parts of your app without losing any on the way',
    lead: 'The same customer has one shape in the database, another on the screen and another for partners. This one translates between them, and stops you if anything is left behind.',
    seoTitle: 'Struct mapping for Rust between types you don’t own',
    seoDescription: 'magic_map converts between Rust structs and enums you don’t own: database rows, protobuf types and API DTOs. A forgotten field is a compile error, not a silent bug.',
    keywords: ['Rust struct mapping', 'automapper Rust', 'DTO mapping Rust', 'prost mapping', 'o2o alternative'],
    story: [
      'Every app is full of code that only copies: name to name, date to date, hundreds of times. It is dull, so it gets skimmed, so mistakes hide there.',
      'Someone adds “tax number” in one place and forgets the other. Nothing complains. The invoices simply go out without it.',
    ],
    usual: 'Thousands of lines of hand-written copying, checked by tired eyes.',
    instead: 'One line that says “this becomes that”. Matching fields are filled in, and a missing one stops the build.',
    gives: [
      { title: 'Forgetting becomes impossible', text: 'A field with nowhere to go stops the build, long before a customer sees it.' },
      { title: 'It never invents', text: 'A value that cannot be converted is an error, not a quiet zero.' },
      { title: 'Works with code you don’t control', text: 'Generated code and other people’s types included.' },
      { title: 'Parts stay independent', text: 'The database side never needs to know the screen side exists.' },
    ],
    needs: ['Any Rust project. No database, no server', 'One small mark on each type you want to map'],
    notFor: 'Types you own and are happy to annotate. The excellent o2o may be all you need.',
    faq: [
      { q: 'Is this for end users?', a: 'No, this act happens backstage. Your developers use it, and your users notice only that data stops going missing.' },
      { q: 'Does it slow the app down?', a: 'The mapping code is written when the app is built, so nothing has to be worked out while it runs.' },
      { q: 'How do I keep old habits out?', a: 'Its companion, magic-map-lint, finds conversions still written by hand.' },
    ],
    install: [{ label: 'Rust', cmd: 'cargo add magic_map' }],
    crates: ['magic_map'], npm: [],
    repo: gh('magic_map'),
    colors: { bg: '#e2572b', ray: '#ea6a3c', ink: '#2e0f06', accent: '#1d7f86', title: '#fff4d6' },
    pairs: ['magic-map-lint', 'validator-utoipa', 'magic-fields'],
  },
  {
    slug: 'polygon-editor',
    kind: 'tool',
    name: 'maplibre-polygon-editor',
    trick: 'The Unbroken Border',
    pain: 'Two delivery zones overlap, and both drivers show up.',
    headline: 'Draw zones on a map that fit together perfectly',
    lead: 'Delivery areas, sales territories, school districts. Move a shared corner and both neighbours move with it, so there are never gaps or overlaps.',
    seoTitle: 'Polygon editor for MapLibre GL with shared borders',
    seoDescription: 'A precise polygon editor for MapLibre GL and Vue 3. Draw delivery zones and territories whose shared borders stay shared: no gaps, no overlaps. Free, no API key.',
    keywords: ['MapLibre polygon editor', 'draw delivery zones', 'territory map editor', 'topology polygon Vue', 'GeoJSON KML editor'],
    story: [
      'Most map tools treat each area as an island. Draw two side by side and the borders almost touch: a sliver of gap here, a sliver of overlap there.',
      'Then an address falls exactly on the line, and it belongs to both zones or to neither.',
    ],
    usual: 'A desktop mapping program for one specialist, or a drawing tool that leaves slivers.',
    instead: 'An editor on a page of your app, where a shared border is one border.',
    gives: [
      { title: 'Neighbours move together', text: 'Drag a shared corner and every area that touches it follows.' },
      { title: 'Follows the streets', text: 'Click two points and the border can trace the road between them.' },
      { title: 'Cut and join', text: 'Split an area with a line, or merge two into one.' },
      { title: 'Explains itself', text: 'A change that would break the map is refused, with the reason.' },
      { title: 'Brings your old maps', text: 'Opens and saves GeoJSON and KML, the format of Google My Maps and Google Earth.' },
    ],
    needs: ['A web page with MapLibre GL', 'Vue 3 if you want the ready component', 'A base map of your choice'],
    notFor: 'Full geographic analysis. For that, use a program such as QGIS.',
    faq: [
      { q: 'Do I need a map subscription?', a: 'Not for the editor. You bring the base map you like, including free ones.' },
      { q: 'How precise is it?', a: 'About a millimetre. Points stay exactly where you put them.' },
    ],
    install: [{ label: 'npm', cmd: 'npm i maplibre-polygon-editor' }],
    crates: [], npm: ['maplibre-polygon-editor'],
    repo: gh('maplibre-polygon-editor'), demo: { label: 'Draw on the live map', url: 'https://rsansores.github.io/maplibre-polygon-editor/' },
    shot: { file: 'polygon', alt: 'The polygon editor with an area selected and its shared corner highlighted', caption: 'One area selected, with the corner it shares with its neighbours.' },
    colors: { bg: '#2f6b4f', ray: '#39795b', ink: '#0b2318', accent: '#ffc53d', title: '#fff4d6' },
    pairs: ['ticket-editor', 'magic-fields', 'magic-sync'],
  },
  {
    slug: 'ticket-editor',
    kind: 'tool',
    name: '@ticket-editor/vue',
    trick: 'The Receipt That Never Lies',
    pain: 'It looked fine on screen, and the printer cut the total in half.',
    headline: 'Design receipts that print exactly as they look',
    lead: 'Drag your logo, prices and QR code onto the paper. The preview and the printed ticket are made by the same code, so what you see is what comes out.',
    seoTitle: 'Thermal receipt editor for Vue with exact print preview',
    seoDescription: 'A drag-and-drop receipt and ticket editor for thermal printers. The live preview is byte-for-byte identical to the print. Free Vue 3 component and Rust renderer.',
    keywords: ['receipt editor', 'thermal printer ticket designer', 'ESC/POS receipt Rust', 'receipt template Vue', 'POS ticket editor'],
    story: [
      'A shop wants its logo bigger. Someone changes a number, prints, measures, changes it again. Half a roll later it is almost right.',
      'Previews usually lie a little, because the screen and the printer are two different programs guessing at the same ticket.',
    ],
    usual: 'A programmer adjusting spaces by hand for each shop, or a printing product with its own designer.',
    instead: 'An editor your shops can use themselves, with one renderer for both the screen and the paper.',
    gives: [
      { title: 'Exact preview', text: 'Not similar. The same image, dot for dot.' },
      { title: 'Drag, drop, done', text: 'Text, prices, logos and QR codes on a simple grid.' },
      { title: 'Long orders fit', text: 'A list repeats for every product and everything below moves down.' },
      { title: 'Parts that appear when needed', text: 'Show the discount line only when there is a discount.' },
    ],
    needs: ['Vue 3 for the editor', 'Rust on your server for the printing side', 'A thermal printer'],
    notFor: 'Full-page invoices or A4 documents. It is made for ticket rolls.',
    faq: [
      { q: 'Can a price push the layout out of place?', a: 'No. Each value has a reserved width, so a long number cannot shove its neighbours.' },
      { q: 'Does the editor need a server?', a: 'No. It runs entirely in the browser. You only decide where to save the design.' },
    ],
    install: [{ label: 'Vue editor', cmd: 'npm i @ticket-editor/vue' }, { label: 'Rust renderer', cmd: 'cargo add ticket-core ticket-printable' }],
    crates: ['ticket-core', 'ticket-printable'], npm: ['@ticket-editor/vue'],
    repo: gh('ticket-editor'), demo: { label: 'Design a ticket now', url: 'https://rsansores.github.io/ticket-editor/' },
    shot: { file: 'ticket', alt: 'The ticket editor with a grid on the left and the exact printed ticket on the right', caption: 'The design on the left, the exact print on the right.' },
    colors: { bg: '#e9b9a0', ray: '#efc7b1', ink: '#2c1410', accent: '#c8261d', title: '#2c1410' },
    pairs: ['magic-sync', 'polygon-editor', 'magic-channels'],
  },
  {
    slug: 'magic-map-lint',
    kind: 'tool',
    name: 'magic-map-lint',
    trick: 'The All-Seeing Eye',
    pain: 'We agreed on one way to do it. Three months later there were five.',
    headline: 'A linter that keeps shortcuts out of your codebase',
    lead: 'A linter reads code the way an editor reads a manuscript. This one finds data conversions written by hand in projects that use magic_map, and points at the exact line.',
    seoTitle: 'magic-map-lint: find hand-written Rust conversions',
    seoDescription: 'magic-map-lint finds hand-written From, Into, TryFrom and TryInto conversions in Rust projects that use magic_map. Fast, needs no compilation, ready for CI.',
    keywords: ['Rust linter', 'From Into lint', 'magic_map lint', 'CI lint Rust conversions', 'syn linter'],
    story: [
      'A team decides that all data moves one safe way. Then a deadline comes, someone writes a small exception, and the next person copies it.',
      'Nobody is being careless. Rules that live only in people’s heads fade.',
    ],
    usual: 'A reviewer who has to remember to look for it, every time.',
    instead: 'A quick check that runs on its own with every change.',
    gives: [
      { title: 'Points at the line', text: 'It says which file, which line and what it found.' },
      { title: 'Knows the good exceptions', text: 'Error handling and screen components are left alone.' },
      { title: 'Exceptions only shrink', text: 'Your list of allowed cases must stay true: an entry no longer needed fails the check.' },
      { title: 'Nothing to compile', text: 'It reads the source directly, so it fits in any pipeline.' },
    ],
    needs: ['A Rust project that uses magic_map'],
    notFor: 'General code quality. Keep Clippy for that, and run this one beside it.',
    faq: [
      { q: 'Can I adopt it in an old project?', a: 'Yes. List the conversions you have today, and it will stop new ones while you clear the rest.' },
    ],
    install: [{ label: 'Install', cmd: 'cargo install magic_map_lint' }, { label: 'Run', cmd: 'magic-map-lint --allow .magic-map-allow src/' }],
    crates: ['magic_map_lint'], npm: [],
    repo: gh('magic_map'), docs: 'https://github.com/rsansores/magic_map#linting--magic-map-lint',
    colors: { bg: '#23405e', ray: '#2c4d6f', ink: '#0a1826', accent: '#ff7d5c', title: '#ffe3a6' },
    pairs: ['magic-map', 'validator-utoipa', 'magic-fields'],
  },
  {
    slug: 'validator-utoipa',
    kind: 'tool',
    name: 'validator-utoipa',
    trick: 'The Honest Mirror',
    pain: 'The form says it is fine. The server says it is not.',
    headline: 'Write each rule once, so the form and the server always agree',
    lead: '“A name has at most 50 letters.” Say it in one place, and both your server and the instructions you publish for other programs repeat exactly that.',
    seoTitle: 'Bridge validator and utoipa: one rule for Rust and OpenAPI',
    seoDescription: 'validator-utoipa writes your Rust validation rules into your OpenAPI document automatically. One rule for the server, the docs and generated clients.',
    keywords: ['validator utoipa', 'OpenAPI validation Rust', 'utoipa schema validation', 'generate Zod from Rust', 'axum validation OpenAPI'],
    story: [
      'The rule lives in two places. One day somebody changes the first and not the second, and people are told “invalid” by a form that promised it was valid.',
    ],
    usual: 'The same rule typed twice, and a promise to remember.',
    instead: 'One rule, read by both sides. If they could disagree, your app does not build.',
    gives: [
      { title: 'One source of truth', text: 'Lengths, ranges, emails, links and patterns, written once.' },
      { title: 'Better forms for free', text: 'Forms generated from your published rules refuse what the server refuses.' },
      { title: 'Contradictions stop early', text: 'What the two sides would read differently is refused at build time.' },
    ],
    needs: ['A Rust project using the validator and utoipa crates'],
    notFor: 'Projects that do not publish an OpenAPI document. The validator crate alone is enough there.',
    faq: [
      { q: 'Does it replace validator or utoipa?', a: 'No. It connects the two, and both keep doing their job.' },
    ],
    install: [{ label: 'Rust', cmd: 'cargo add validator-utoipa' }],
    crates: ['validator-utoipa'], npm: [],
    repo: gh('validator-utoipa'),
    colors: { bg: '#b8c9c1', ray: '#c6d5ce', ink: '#13262a', accent: '#c8261d', title: '#13262a' },
    pairs: ['magic-map', 'magic-map-lint', 'magic-fields'],
  },
]

export const crates = acts.filter((a) => a.kind === 'crate')
export const tools = acts.filter((a) => a.kind === 'tool')
export const pathOf = (a: Act) => `/${a.kind === 'crate' ? 'crates' : 'tools'}/${a.slug}/`
export const bySlug = (s: string) => {
  const a = acts.find((x) => x.slug === s)
  if (!a) throw new Error(`No act called ${s}`)
  return a
}
