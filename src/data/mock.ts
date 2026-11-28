// Mock data for the dialer. All data in the mockup is static — there is no backend.
import { reactive } from 'vue'

export type CallStatus = 'answered' | 'missed'

// A call decision: the officer recommends, the team lead approves.
export type CallDecision = 'approved' | 'rejected' | 'pending'

export interface DialerRow {
  id: string
  personalNumber: string
  idNumber: string
  fullName: string
  gender: 'Male' | 'Female'
  age: number
  birthDate: string
  stage: string
  stageGroup: 'beforeNotice' | 'afterNotice' | 'withdrawn'
  track: string
  office: string
  /** The officer's recommendation (edited in the officer view). */
  recommendation: CallDecision
  /** The team lead's approval (edited in the team lead view). */
  approval: CallDecision
}

export const lastUpdated = '10:17'
export const editLockTime = '16:00'

// Live state of the dialer page; reactive so edits survive navigating away and back.
export const dialerState = reactive({
  lastUpdated,
  editLockTime,
  editClosed: false,
})

type Seed = [string, string, DialerRow['gender'], number, string, DialerRow['stageGroup'], string, string, CallDecision, CallDecision]
const stageLabels: Record<DialerRow['stageGroup'], string> = {
  beforeNotice: '1 - Before lapse notice',
  afterNotice: '2 - After lapse notice',
  withdrawn: '3 - Withdrawn',
}
const seeds: Seed[] = [
  ['12345678', 'Jack Harding', 'Male', 17.7, '23/05/2005', 'beforeNotice', 'Standard entry', 'Lakeside', 'rejected', 'pending'],
  ['22345671', 'Samuel Malik', 'Male', 17.8, '05/05/2005', 'afterNotice', 'Standard entry', 'Wattle Park', 'approved', 'approved'],
  ['32345672', 'Bella Carter', 'Female', 18.7, '20/08/2005', 'beforeNotice', 'Overseas, no deferral', 'Northgate', 'rejected', 'rejected'],
  ['42345673', 'Daniel Lee', 'Male', 17.7, '18/03/2005', 'afterNotice', 'Standard entry', 'Northgate', 'approved', 'approved'],
  ['52345674', 'Sienna Price', 'Female', 19.4, '29/11/2005', 'withdrawn', 'Standard entry', 'Southbank', 'rejected', 'approved'],
  ['62345675', 'Adam Collins', 'Male', 20.8, '02/01/2005', 'beforeNotice', 'Standard entry', 'Northgate', 'approved', 'pending'],
  ['72345676', 'Danny Daniels', 'Male', 17.7, '15/09/2005', 'beforeNotice', 'Standard entry', 'Northgate', 'pending', 'pending'],
  ['82345677', 'Joseph Adair', 'Male', 17.7, '10/12/2005', 'withdrawn', 'Standard entry', 'Northgate', 'pending', 'pending'],
  ['92345678', 'Maya Gibson', 'Female', 17.8, '11/12/2005', 'beforeNotice', 'Standard entry', 'Lakeside', 'approved', 'pending'],
  ['10234567', 'Oliver Sterling', 'Male', 17.4, '04/07/2005', 'beforeNotice', 'Standard entry', 'Highfield', 'rejected', 'pending'],
  ['11234567', 'Nora Abrams', 'Female', 17.4, '14/02/2005', 'beforeNotice', 'Standard entry', 'Highfield', 'rejected', 'pending'],
  ['12234567', 'Ethan Barker', 'Male', 17.5, '27/10/2005', 'afterNotice', 'Standard entry', 'Northgate', 'approved', 'pending'],
]

export const dialerRows: DialerRow[] = reactive(
  seeds.map(([personalNumber, fullName, gender, age, birthDate, stageGroup, track, office, recommendation, approval], i) => ({
    id: String(i + 1),
    personalNumber,
    idNumber: String(209842881 + i * 7919).slice(0, 9),
    fullName,
    gender,
    age,
    birthDate,
    stage: stageLabels[stageGroup],
    stageGroup,
    track,
    office,
    recommendation,
    approval,
  })),
)
