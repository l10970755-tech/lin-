import { describe, expect, it } from 'vitest'
import { useWorkbench } from './useWorkbench'

describe('workbench store', () => {
  it('adds and removes a task', () => {
    const before = useWorkbench.getState().tasks.length
    useWorkbench.getState().addTask({ title: 'test task', projectId: '', status: '待处理', priority: '中', dueDate: '' })
    expect(useWorkbench.getState().tasks).toHaveLength(before + 1)
    const task = useWorkbench.getState().tasks[0]
    useWorkbench.getState().deleteTask(task.id)
    expect(useWorkbench.getState().tasks).toHaveLength(before)
  })
  it('updates task status', () => {
    const task = useWorkbench.getState().tasks[0]
    useWorkbench.getState().updateTask(task.id, { status: '已完成' })
    expect(useWorkbench.getState().tasks.find(t => t.id === task.id)?.status).toBe('已完成')
    useWorkbench.getState().updateTask(task.id, { status: task.status })
  })
})
