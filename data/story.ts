export interface StoryChapter {
  id: string
  label: string
  index: string
}

export const storyChapters: [StoryChapter, ...StoryChapter[]] = [
  { id: 'premise', label: 'Premise', index: '00' },
  { id: 'proof', label: 'Proof', index: '01' },
  { id: 'work', label: 'Work', index: '02' },
  { id: 'engineering', label: 'Systems', index: '03' },
  { id: 'experience', label: 'Journey', index: '04' },
  { id: 'workflow', label: 'AI', index: '05' },
  { id: 'about', label: 'About', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
]
