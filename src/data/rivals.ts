import { siFirebase, siZapier, siN8n, siElasticsearch, siSplunk, siDatadog, siAirtable, siMoodle } from 'simple-icons'
import powersync from '../assets/marks/powersync.png'
import jazz from '../assets/marks/jazz.svg?url'
/** Well-known services, and the one job of theirs a crate can do inside the app. */
interface Rival { icon: { title: string; hex: string; path: string } | { title: string; src: string }; job: string; r: number; wide?: boolean }
export const rivals: Rival[] = [
  { icon: { title: 'PowerSync', src: powersync.src }, job: 'offline sync', r: -2 },
  { icon: siFirebase, job: 'offline sync', r: 2 },
  { icon: { title: 'Jazz', src: jazz }, job: 'local-first sync', r: -1, wide: true },
  { icon: siZapier, job: 'automations', r: 2 },
  { icon: siN8n, job: 'automations', r: -2 },
  { icon: { title: 'MuleSoft', hex: '00A0DF', path: 'M12 0C5.373 0 0 5.373 0 12c0 6.628 5.373 12 12 12 6.628 0 12-5.373 12-12S18.627 0 12 0zm0 1.055c6.045 0 10.945 4.9 10.945 10.945S18.045 22.945 12 22.945 1.055 18.045 1.055 12c0-6.044 4.9-10.945 10.945-10.945zM7.33 4.364s-2.993 1.647-3.96 5.25c-.647 2.224-.39 4.702.903 6.914a8.957 8.957 0 0 0 3.95 3.596l.802-3.062c-1.801-.85-3.11-2.571-3.11-4.79a5.647 5.647 0 0 1 .943-3.141l3.752 5.866h2.792l3.753-5.866a5.647 5.647 0 0 1 .943 3.14c0 2.22-1.308 3.94-3.109 4.791l.802 3.062a8.957 8.957 0 0 0 3.948-3.594c1.294-2.213 1.551-4.692.904-6.916l.002.003c-.966-3.603-3.96-5.251-3.96-5.251l-.336.527-4.341 6.797h-.003L7.656 4.876z' }, job: 'passing events', r: 1 },
  { icon: siMoodle, job: 'courses', r: 2 },
  { icon: siElasticsearch, job: 'log search', r: 2 },
  { icon: siSplunk, job: 'log explorer', r: -2, wide: true },
  { icon: siDatadog, job: 'log charts', r: 1 },
  { icon: { title: 'Tableau', hex: 'E97627', path: 'M11.654.174V2.377H9.682v.58h1.972V5.16h.696V2.957h1.97v-.58h-1.97V.174h-.348zm6.03 2.262l-.002 1.623v1.623h-2.957v.927h2.957v3.188H18.725l.011-1.582.02-1.576 1.465-.02 1.46-.01v-.927H18.728V2.436h-.522zm-12.407.06V5.686H2.291v.925H5.277V9.801h.985V6.61h3.013v-.925H6.262V2.496H5.77zm6.086 5.27v3.593H8.06v1.188h3.304v3.596h1.28v-3.596H15.953v-1.188H12.643V7.766h-.637zm9.721 1.55v2.221h-2.012v.811h2.012v2.261h.887v-2.261H24v-.811h-2.029V9.317h-.422zm-19.111.131V11.621H0v.621H1.973v2.194H2.64v-2.194h2v-.62H2.609V9.446h-.318zm15.709 4.516v3.254h-3.016v.927h3.016v3.217h1.072v-3.216H21.74v-.928H18.754v-3.254h-.533zm-12.463.008v3.246H2.262v.928h2.957v3.189H6.32v-3.189h2.955v-.928H6.32V13.97h-.55zm6.316 4.578l.002 1.103v1.1H9.566v.812h1.971v2.262h.928l.012-1.119.017-1.143H14.463v-.812h-2V18.549h-.465z' }, job: 'event charts', r: -2 },
  { icon: { title: 'Power BI', hex: 'D9A900', path: 'M10 12a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V13a1 1 0 0 1 1-1h6Zm-2-.5V7a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v17h-4.5V13a1.5 1.5 0 0 0-1.5-1.5H8Zm5-6V1a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v22a1 1 0 0 1-1 1h-3.5V7A1.5 1.5 0 0 0 15 5.5h-2Z' }, job: 'event counts', r: 2 },
  { icon: siAirtable, job: 'custom fields', r: -2 },
]
