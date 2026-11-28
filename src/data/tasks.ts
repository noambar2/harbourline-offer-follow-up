// Extra mock data for the task page ("Case summary") in the Offer Follow-up area.
import { reactive } from 'vue'
import type { Role } from '@/stores/role'

export interface Field {
  label: string
  value: string
}

// Who "I" am in each role — the mockup has no login.
export const currentUser: Record<Role, { name: string; title: string }> = {
  officer: { name: 'Tom Nguyen', title: 'Admissions Officer' },
  lead: { name: 'Priya Raman', title: 'Admissions Team Lead' },
  manager: { name: 'Olivia Hart', title: 'Admissions Manager' },
}

// The person a task moves to when the current role recommends it onward.
export const nextStage: Record<Role, string> = {
  officer: 'Team Lead',
  lead: 'Manager',
  manager: '',
}

export const taskHeader = {
  office: 'Northgate',
  statusReasonDate: '18/08/2024',
}

export const timeline = [
  { label: 'Missed 3 required\nappointments', date: '12/02/22' },
  { label: 'Reminder call', date: '12/09/22 (Dialer 1)' },
  { label: 'Lapse notice\nissued' },
  { label: 'Call after\nlapse notice' },
  { label: 'Missed\nenrolment day' },
  { label: 'Reminder call' },
  { label: 'Offer\nwithdrawn' },
]

export const personal: Field[] = [
  { label: 'First name', value: '' },
  { label: 'Last name', value: '' },
  { label: 'Application no.', value: '12345678' },
  { label: 'Student ID', value: '' },
  { label: 'Country of birth', value: 'Australia' },
  { label: 'Citizenship', value: 'Australian' },
  { label: 'Campus', value: 'Northgate' },
  { label: 'Offer date', value: '13/12/2023' },
  { label: 'Date of birth', value: '29/05/05' },
  { label: 'Age', value: '18.4' },
  { label: 'Residency', value: 'Domestic' },
  { label: 'Study mode', value: 'Full-time' },
  { label: 'Arrival date', value: '-' },
  { label: 'First language', value: 'Ukrainian' },
  { label: 'Expected completion', value: '00/00/0000' },
  { label: 'Course length', value: '24 months' },
]

export const candidateStatus: Field[] = [
  { label: 'Entry pathway', value: 'Standard entry' },
  { label: 'Status', value: 'Initial assessment' },
  { label: 'Status reason', value: 'Standard' },
  { label: 'Status valid until', value: '26/06/2025' },
]

export const candidateScores: Field[] = [
  { label: 'Assessment ref.', value: '00000000' },
  { label: 'Prior credits', value: '0' },
  { label: 'Exam-day exemption', value: 'No' },
  { label: '', value: '' },
  { label: 'ATAR', value: '-' },
  { label: 'English score', value: '-' },
  { label: 'Wellbeing rating', value: '-' },
  { label: 'Access plan items', value: '-' },
]

export const address: Field[] = [
  { label: 'Postcode', value: '6543' },
  { label: 'Suburb', value: 'Wattle Grove' },
  { label: 'Street code', value: '5322' },
  { label: 'Street', value: 'Wattle Street' },
  { label: 'House no.', value: '22' },
  { label: 'Building', value: 'C' },
  { label: 'Apartment', value: '15' },
]

// Pill colours used across the printout tables.
export type Tone = 'green' | 'red' | 'yellow' | 'grey'

export interface Column {
  key: string
  label: string
  sortable?: boolean
}

export interface PrintoutTable {
  key: string
  title: string
  columns: Column[]
  rows: Record<string, string>[]
  // Status cell: the label and its tone.
  status: (row: Record<string, string>) => { label: string; tone: Tone }
}

const indicatorTone: Record<string, Tone> = {
  'Approved | access plan': 'green',
  Approved: 'green',
  'In progress': 'yellow',
  'Not approved': 'red',
}
const appointmentsTone: Record<string, Tone> = { 'Did not attend': 'red', Confirmed: 'green', Cancelled: 'grey' }
const callTone: Record<string, Tone> = { Completed: 'green', 'No answer': 'red', 'Hung up': 'grey' }

export const printoutTables: PrintoutTable[] = [
  {
    key: 'indications',
    title: 'Indications',
    columns: [
      { key: 'code', label: 'Indication no.' },
      { key: 'name', label: 'Indication' },
      { key: 'start', label: 'Start date' },
      { key: 'end', label: 'End date' },
    ],
    rows: [
      { code: '01', name: 'Special consideration', start: '03/06/2024', end: '31/12/9999', status: 'Approved | access plan' },
      { code: '30', name: 'No response to contact', start: '02/06/2024', end: '31/12/9999', status: 'In progress' },
      { code: '28', name: 'Late documents', start: '13/12/2023', end: '31/12/9999', status: 'Approved' },
      { code: '16', name: 'Special consideration', start: '02/03/2020', end: '03/06/2024', status: 'Not approved' },
    ],
    status: (r) => ({ label: r.status!, tone: indicatorTone[r.status!] ?? 'grey' }),
  },
  {
    key: 'appointments',
    title: 'Required appointments',
    columns: [
      { key: 'name', label: 'Appointment' },
      { key: 'date', label: 'Appointment date' },
      { key: 'reason', label: 'Status reason' },
      { key: 'printed', label: 'Sent on' },
      { key: 'valid', label: 'Notice days' },
      { key: 'level', label: 'Priority' },
    ],
    rows: [
      { name: 'Enrolment interview', date: '20/06/2025', reasonCode: '01', reason: 'Standard', printed: '20/04/2025', valid: '20', level: '1', status: 'Did not attend' },
      { name: 'Enrolment interview', date: '06/05/2025', reasonCode: '01', reason: 'Standard', printed: '06/03/2025', valid: '2', level: '2', status: 'Confirmed' },
      { name: 'Enrolment interview', date: '04/05/2025', reasonCode: '21', reason: 'Address check', printed: '04/03/2025', valid: '10', level: '2', status: 'Did not attend' },
      { name: 'Enrolment interview', date: '20/04/2025', reasonCode: '22', reason: 'Pre-notice warning', printed: '20/02/2025', valid: '7', level: '1', status: 'Cancelled' },
    ],
    status: (r) => ({ label: r.status!, tone: appointmentsTone[r.status!] ?? 'grey' }),
  },
  {
    key: 'calls',
    title: 'Dialer calls',
    columns: [
      { key: 'date', label: 'Call date' },
      { key: 'time', label: 'Time' },
      { key: 'phone', label: 'Phone number' },
      { key: 'kind', label: 'Number type' },
      { key: 'dialer', label: 'Dialer', sortable: true },
      { key: 'duration', label: 'Duration' },
    ],
    rows: [
      { date: '20/06/2025', time: '18:24', phone: '0412 000 000', kind: 'Own mobile', dialer: '1', duration: '00:11:33', status: 'Completed' },
      { date: '20/06/2025', time: '18:24', phone: '0412 000 000', kind: 'Home', dialer: '1', duration: '-', status: 'No answer' },
      { date: '06/05/2025', time: '17:11', phone: '0423 000 000', kind: 'Own mobile', dialer: '2', duration: '00:10:03', status: 'Completed' },
      { date: '04/05/2025', time: '16:32', phone: '0434 000 000', kind: 'Parent 1 mobile', dialer: '2', duration: '-', status: 'No answer' },
      { date: '20/04/2025', time: '16:02', phone: '0400 000 000', kind: 'Parent 2 mobile', dialer: '2', duration: '00:00:04', status: 'Hung up' },
    ],
    status: (r) => ({ label: r.status!, tone: callTone[r.status!] ?? 'grey' }),
  },
]

export const withdrawalTypes = ['In Australia', 'Overseas', 'Option 3'] as const

// A single entry in an offer lapse / withdrawal process history.
export interface ProcessEntry {
  name: string
  title: string
  date: string
  badge: { label: string; tone: Tone }
  text: string
}

function seedHistory(): ProcessEntry[] {
  return [
    {
      name: 'Tom Nguyen',
      title: 'Admissions Officer',
      date: '18/09/22 at 16:00',
      badge: { label: 'Sent to Team Lead', tone: 'green' },
      text: 'Recommend issuing a lapse notice: 3 missed appointments, emails and SMS unanswered',
    },
    {
      name: 'Priya Raman',
      title: 'Admissions Team Lead',
      date: '18/09/22 at 16:23',
      badge: { label: 'Returned for fixes', tone: 'red' },
      text: 'The following is missing:\n1. Check the postal address\n2. Log the last reminder call',
    },
  ]
}

export interface TaskProcess {
  history: ProcessEntry[]
  // Set once the current holder acted; the task then waits for someone else.
  outcome?: { label: string; tone: Tone }
}

// Per-task process state, created lazily so actions survive navigating away and back.
// The map itself isn't reactive (so creating an entry inside a computed doesn't re-trigger it);
// each entry is.
const processes = new Map<string, TaskProcess>()

export function getProcess(taskId: string): TaskProcess {
  let p = processes.get(taskId)
  if (!p) {
    p = reactive<TaskProcess>({ history: seedHistory() })
    processes.set(taskId, p)
  }
  return p
}

export function nowStamp() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${String(d.getFullYear()).slice(2)} at ${p(d.getHours())}:${p(d.getMinutes())}`
}
