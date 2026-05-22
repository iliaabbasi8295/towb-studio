import { toast } from 'sonner'
import { supabase } from './supabase'

export async function exportAll() {
  const today = new Date().toISOString().slice(0, 10)
  try {
    const [{ data: posts }, { data: tasks }, { data: completions }] = await Promise.all([
      supabase.from('posts').select('*'),
      supabase.from('tasks').select('*'),
      supabase.from('task_completions').select('key'),
    ])

    const completionMap: Record<string, boolean> = {}
    ;(completions || []).forEach((r: any) => { completionMap[r.key] = true })

    const payload = {
      app: 'towb-content-studio',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        'towb.posts.v1': posts || [],
        'towb.tasks.v1': tasks || [],
        'towb.task_completions.v1': completionMap,
      },
    }

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `towb-backup-${today}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('Backup downloaded', { description: `towb-backup-${today}.json` })
  } catch (err) {
    toast.error('Export failed', { description: String(err) })
  }
}

export async function importAll(file: File): Promise<void> {
  const text = await file.text()
  let parsed: any
  try { parsed = JSON.parse(text) } catch {
    toast.error('Invalid backup file'); throw new Error('Invalid JSON')
  }
  if (parsed?.app !== 'towb-content-studio' || !parsed.data) {
    toast.error('Invalid backup file'); throw new Error('Invalid shape')
  }

  // Clear and re-insert
  await Promise.all([
    supabase.from('posts').delete().neq('id', ''),
    supabase.from('tasks').delete().neq('id', ''),
    supabase.from('task_completions').delete().neq('key', ''),
  ])

  const posts = parsed.data['towb.posts.v1'] || []
  const tasks = parsed.data['towb.tasks.v1'] || []
  const completions = Object.keys(parsed.data['towb.task_completions.v1'] || {})

  await Promise.all([
    posts.length && supabase.from('posts').insert(posts),
    tasks.length && supabase.from('tasks').insert(tasks),
    completions.length && supabase.from('task_completions').insert(completions.map((k: string) => ({ key: k }))),
  ])

  toast.success('Backup restored')
  window.location.reload()
}
