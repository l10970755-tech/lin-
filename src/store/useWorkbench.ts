import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ProjectStatus = '进行中' | '规划中' | '已完成' | '已暂停'
export type TaskStatus = '待处理' | '进行中' | '已完成'
export type Priority = '高' | '中' | '低'
export interface Project { id: string; name: string; description: string; status: ProjectStatus; progress: number; color: string; updatedAt: string }
export interface Task { id: string; title: string; projectId: string; status: TaskStatus; priority: Priority; dueDate: string; createdAt: string }
export interface FileRecord { id: string; name: string; size: number; type: string; addedAt: string }
interface WorkbenchState {
  projects: Project[]; tasks: Task[]; files: FileRecord[]; theme: 'dark' | 'light'
  addProject: (p: Omit<Project, 'id' | 'updatedAt'>) => void
  updateProject: (id: string, patch: Partial<Project>) => void
  deleteProject: (id: string) => void
  addTask: (t: Omit<Task, 'id' | 'createdAt'>) => void
  updateTask: (id: string, patch: Partial<Task>) => void
  deleteTask: (id: string) => void
  addFile: (f: Omit<FileRecord, 'id' | 'addedAt'>) => void
  deleteFile: (id: string) => void
  setTheme: (theme: 'dark' | 'light') => void
  importData: (data: Pick<WorkbenchState, 'projects' | 'tasks' | 'files'>) => void
}
const seedProjects: Project[] = [
  { id: 'p1', name: 'NOVA 工作台', description: '个人开发与项目管理中枢', status: '进行中', progress: 42, color: '#8b7cff', updatedAt: new Date().toISOString() },
  { id: 'p2', name: 'AI 角色卡实验室', description: '角色设定、提示词与写作测试', status: '规划中', progress: 12, color: '#39b7a5', updatedAt: new Date().toISOString() },
  { id: 'p3', name: '移动端 API 研究', description: 'Android 环境与模型 API 接入', status: '已暂停', progress: 68, color: '#e4a65d', updatedAt: new Date().toISOString() },
]
const seedTasks: Task[] = [
  { id: 't1', title: '完成工作台项目骨架', projectId: 'p1', status: '进行中', priority: '高', dueDate: '', createdAt: new Date().toISOString() },
  { id: 't2', title: '设计移动端导航结构', projectId: 'p1', status: '待处理', priority: '中', dueDate: '', createdAt: new Date().toISOString() },
  { id: 't3', title: '整理角色卡规则清单', projectId: 'p2', status: '待处理', priority: '低', dueDate: '', createdAt: new Date().toISOString() },
]
export const useWorkbench = create<WorkbenchState>()(persist((set) => ({
  projects: seedProjects, tasks: seedTasks, files: [], theme: 'dark',
  addProject: (p) => set(s => ({ projects: [{ ...p, id: crypto.randomUUID(), updatedAt: new Date().toISOString() }, ...s.projects] })),
  updateProject: (id, patch) => set(s => ({ projects: s.projects.map(p => p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p) })),
  deleteProject: (id) => set(s => ({ projects: s.projects.filter(p => p.id !== id), tasks: s.tasks.filter(t => t.projectId !== id) })),
  addTask: (t) => set(s => ({ tasks: [{ ...t, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...s.tasks] })),
  updateTask: (id, patch) => set(s => ({ tasks: s.tasks.map(t => t.id === id ? { ...t, ...patch } : t) })),
  deleteTask: (id) => set(s => ({ tasks: s.tasks.filter(t => t.id !== id) })),
  addFile: (f) => set(s => ({ files: [{ ...f, id: crypto.randomUUID(), addedAt: new Date().toISOString() }, ...s.files] })),
  deleteFile: (id) => set(s => ({ files: s.files.filter(f => f.id !== id) })),
  setTheme: (theme) => set({ theme }),
  importData: (data) => set({ projects: data.projects, tasks: data.tasks, files: data.files }),
}), { name: 'nova-workbench-v1' }))
