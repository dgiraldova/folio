// Shared by the skill and the offline brief editor. Pick by the visitor's job, regardless of industry.
export const tasks = [
  {
    id: 'understand',
    label: 'Understand an offer',
    question: 'Can a new visitor tell what they get and see a real example before committing?',
    check:
      'Cover the brand and headline. Look for a sample result, the terms that qualify it and an action that names the next step.',
  },
  {
    id: 'compare',
    label: 'Compare options',
    question: 'Can someone spot the difference that would change their choice?',
    check:
      'Compare two similar options on the same terms. Check the units, exceptions and total when the longest option wraps on a phone.',
  },
  {
    id: 'complete',
    label: 'Complete a transaction or form',
    question: 'Can someone predict the consequence of the final action and recover from a mistake?',
    check:
      'Inspect a filled form and one invalid value. Check that labels, entered work, the failed field and a way to correct it remain together.',
  },
  {
    id: 'browse',
    label: 'Explore or read',
    question: 'Can a reader choose where to begin and find their place again?',
    check:
      'Follow one item from its preview into the detail and back. Look for a specific preview, a legible reading order and a recognizable return point.',
  },
  {
    id: 'monitor',
    label: 'Monitor a change',
    question: 'Can someone see what changed, over which period and what deserves attention?',
    check:
      'Trace one total to its underlying records. Check the units and date range, distinguish zero from missing data and try reading the comparison without color.',
  },
  {
    id: 'time',
    label: 'Plan or track time',
    question: 'Can someone tell when this starts, when it ends and which exceptions apply?',
    check:
      'Compare the proposed and active states at the same clock time. Check an overnight example for an unambiguous finish day and any change to the controls.',
  },
  {
    id: 'edit',
    label: 'Create or edit something',
    question: 'Can someone see what is selected, what their edit affects and how to reverse it?',
    check:
      'Inspect a change and its reversal. Check that the selection, visible result and saved state agree, even after a long value or an interrupted edit.',
  },
]
