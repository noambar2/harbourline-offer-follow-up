// "Smart suggestion" for the comment box on an Offer Follow-up task: drafts a recommendation (always
// worded as a recommendation, never as a decision) from the task's own data (appointments, dialer
// calls, indications) and the last step in its history.
// Like the rest of the assistant it runs on the mockup's data — no model or backend.
import type { FollowUpTask } from '@/data/followUp'
import { printoutTables, type ProcessEntry } from '@/data/tasks'
import type { Role } from '@/stores/role'

const rows = (key: string) => printoutTables.find((t) => t.key === key)?.rows ?? []

interface Context {
  task: FollowUpTask
  role: Role
  history: ProcessEntry[]
  withdrawalType?: string
}

export function suggestComment({ task, role, history, withdrawalType }: Context): string {
  const missed = rows('appointments').filter((r) => r.status === 'Did not attend')
  const lastMissed = missed[0]?.date
  const calls = rows('calls')
  const reached = calls.filter((r) => r.status === 'Completed').length
  const medical = rows('indications').some((r) => r.status?.includes('access plan'))
  const withdrawal = task.declarationType === 'Withdrawal'
  const action = withdrawal ? 'withdrawing the offer' : 'issuing a lapse notice'
  const last = history[history.length - 1]
  const wasReturned = last?.badge.label.includes('fixes')

  const facts = `missed ${missed.length} required appointments (last ${lastMissed}); ${reached}/${calls.length} calls connected`

  if (role === 'manager') {
    const type = withdrawalType ? ` (${withdrawalType})` : ''
    return `Case reviewed: the applicant ${facts}. ${medical ? 'Special consideration checked, not a blocker. ' : ''}Recommend ${action}${type}.`
  }

  if (role === 'lead') {
    return `${wasReturned ? 'The requested fixes are done. ' : ''}I support the Officer's recommendation: the applicant ${facts}. ${medical ? 'Special consideration checked, not a blocker. ' : ''}Recommend sending to the Manager for ${action}.`
  }

  // Officer
  return `${wasReturned ? `Following ${last!.name}'s comments: checks done. ` : ''}The applicant ${facts}. Status reason: ${task.statusReasonCode} ${task.statusReason}. Recommend ${action}.`
}
