import { useEffect, useState, useCallback, useRef } from 'react'
import { supabase } from './supabase'
import type { Post, DailyTask, TaskCompletion } from './types'

// ─── Posts ────────────────────────────────────────────────────────────────────
export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const mountedRef = useRef(true)

  const reload = useCallback(async () => {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) { console.error('[posts] load error:', error); return }
    if (mountedRef.current) setPosts((data || []).map(deserializePost))
  }, [])

  useEffect(() => {
    mountedRef.current = true
    reload().finally(() => {
      if (mountedRef.current) setLoading(false)
    })
    return () => { mountedRef.current = false }
  }, [reload])

  const createPost = useCallback(async (post: Post) => {
    const { error } = await supabase.from('posts').insert(serializePost(post))
    if (error) { console.error('[posts] create error:', error); return }
    setPosts(prev => [post, ...prev])
  }, [])

  const updatePost = useCallback(async (id: string, patch: Partial<Post>) => {
    const existing = posts.find(p => p.id === id)
    if (!existing) return
    const merged = { ...existing, ...patch }
    const { error } = await supabase
      .from('posts')
      .update(serializePost(merged))
      .eq('id', id)
    if (error) { console.error('[posts] update error:', error); return }
    setPosts(prev => prev.map(p => p.id === id ? merged : p))
  }, [posts])

  const deletePost = useCallback(async (id: string) => {
    const { error } = await supabase.from('posts').delete().eq('id', id)
    if (error) { console.error('[posts] delete error:', error); return }
    setPosts(prev => prev.filter(p => p.id !== id))
  }, [])

  const getPost = useCallback((id: string) => posts.find(p => p.id === id), [posts])

  return { posts, loading, createPost, updatePost, deletePost, getPost }
}

// ─── Tasks ────────────────────────────────────────────────────────────────────
export function useTasks() {
  const [tasks, setTasks] = useState<DailyTask[]>([])
  const [completions, setCompletions] = useState<TaskCompletion>({})
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true

    // Load tasks
    supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (mountedRef.current && data) {
          setTasks(data.map(t => ({
            id: t.id,
            title: t.title,
            createdAt: t.created_at,
          })))
        }
      })

    // Load completions
    supabase
      .from('task_completions')
      .select('key')
      .then(({ data }) => {
        if (mountedRef.current && data) {
          const result: TaskCompletion = {}
          data.forEach(r => { result[r.key] = true })
          setCompletions(result)
        }
      })

    return () => { mountedRef.current = false }
  }, [])

  const addTask = useCallback(async (title: string) => {
    const task: DailyTask = { id: crypto.randomUUID(), title, createdAt: Date.now() }
    const { error } = await supabase.from('tasks').insert({
      id: task.id,
      title: task.title,
      created_at: task.createdAt,
    })
    if (error) { console.error('[tasks] create error:', error); return }
    setTasks(prev => [task, ...prev])
  }, [])

  const deleteTask = useCallback(async (id: string) => {
    const { error } = await supabase.from('tasks').delete().eq('id', id)
    if (error) { console.error('[tasks] delete error:', error); return }
    setTasks(prev => prev.filter(t => t.id !== id))
  }, [])

  const toggleTask = useCallback(async (id: string, dateKey: string) => {
    const key = `${id}_${dateKey}`
    const exists = Boolean(completions[key])
    if (exists) {
      await supabase.from('task_completions').delete().eq('key', key)
      setCompletions(prev => { const next = { ...prev }; delete next[key]; return next })
    } else {
      await supabase.from('task_completions').insert({ key })
      setCompletions(prev => ({ ...prev, [key]: true }))
    }
  }, [completions])

  const isComplete = useCallback(
    (id: string, dateKey: string) => Boolean(completions[`${id}_${dateKey}`]),
    [completions]
  )

  return { tasks, addTask, deleteTask, toggleTask, isComplete }
}

// ─── Serializers ──────────────────────────────────────────────────────────────
function serializePost(post: Post) {
  return {
    id: post.id,
    title: post.title,
    type: post.type,
    publish_date: post.publishDate,
    current_stage: post.currentStage,
    google_drive_link: post.googleDriveLink || '',
    notes: post.notes || '',
    platforms: post.platforms || {},
    created_at: post.createdAt,
  }
}

function deserializePost(row: any): Post {
  return {
    id: row.id,
    title: row.title,
    type: row.type,
    publishDate: row.publish_date,
    currentStage: row.current_stage,
    googleDriveLink: row.google_drive_link,
    notes: row.notes,
    platforms: row.platforms || {},
    createdAt: row.created_at,
  }
}
