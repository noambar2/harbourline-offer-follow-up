// Mock data for the Offer Follow-up area (unresponsive offer holders and lapse notices).
import { reactive } from 'vue'

export type TaskStatus = 'new' | 'returned' | 'overdue'

export const taskStatusLabel: Record<TaskStatus, string> = {
  new: 'New',
  returned: 'Returned for fixes',
  overdue: 'Over 48 hours',
}

export interface FollowUpTask {
  id: string
  candidateId: string
  fullName: string
  idNumber: string
  gender: 'Male' | 'Female'
  subTypeCode: string
  subType: string
  statusReasonCode: string
  statusReason: string
  declarationType: 'Lapse notice' | 'Withdrawal'
  status: TaskStatus
  // Who currently holds the task, when it isn't mine.
  handler?: string
}

const base = [
  { candidateId: '167238237', fullName: 'Bella Carter', gender: 'Female', statusReasonCode: '01', statusReason: 'Standard', declarationType: 'Lapse notice' },
  { candidateId: '347280392', fullName: 'Daniel Lee', gender: 'Male', statusReasonCode: '01', statusReason: 'Standard', declarationType: 'Withdrawal' },
  { candidateId: '398438404', fullName: 'Grace Lawson', gender: 'Female', statusReasonCode: '21', statusReason: 'Address check', declarationType: 'Withdrawal' },
  { candidateId: '927372903', fullName: 'Lily Benson', gender: 'Female', statusReasonCode: '22', statusReason: 'Pre-notice warning', declarationType: 'Lapse notice' },
  { candidateId: '927372904', fullName: 'Ruby Davies', gender: 'Female', statusReasonCode: '31', statusReason: 'No reply, no notice', declarationType: 'Withdrawal' },
  { candidateId: '927372905', fullName: 'Elliot Bloom', gender: 'Male', statusReasonCode: '33', statusReason: 'Lapse notice', declarationType: 'Lapse notice' },
] as const

const myStatuses: TaskStatus[] = ['returned', 'new', 'overdue', 'new', 'new', 'new']
const handlers = ['Tom Nguyen', 'Tom Nguyen', 'Marcus Webb', 'Marcus Webb', 'Tom Nguyen', 'Tom Nguyen']

function make(prefix: string, i: number, b: (typeof base)[number]): FollowUpTask {
  return {
    ...b,
    id: `${prefix}${i + 1}`,
    idNumber: '214567890',
    subTypeCode: '02',
    subType: 'No response',
    status: myStatuses[i]!,
  }
}

export const followUpState = reactive({
  mine: base.map((b, i) => make('m', i, b)),
  others: base.map((b, i) => ({ ...make('o', i, b), handler: handlers[i] })),
})

export function findTask(id: string) {
  return followUpState.mine.find((t) => t.id === id) ?? followUpState.others.find((t) => t.id === id)
}

// Move a task from someone else's queue into mine.
export function pullTask(id: string) {
  const i = followUpState.others.findIndex((t) => t.id === id)
  if (i === -1) return
  const [task] = followUpState.others.splice(i, 1)
  followUpState.mine.unshift({ ...task!, handler: undefined, status: 'new' })
}

export const followUpKpis = {
  dialerApprovedPct: 22,
  mine: 13,
  newTasks: 10,
  returned: 3,
  withOfficer: 21,
  withLead: 17,
  declaredWithdrawals: 6,
  declaredLapseNotices: 3,
  completed: 41,
  completedOf: 54,
  completedSinceYesterday: 12,
}

// True when the task currently sits in my queue (also after pulling it from someone else).
export function isMyTask(id: string) {
  return followUpState.mine.some((t) => t.id === id)
}
