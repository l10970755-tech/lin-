import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Activity, FolderKanban, CheckSquare, Files, Github, Settings, Sparkles, Sun, Moon, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useWorkbench } from '../store/useWorkbench'

const links = [
  { to: '/', label: '总览', icon: Activity, end: true },
  { to: '/projects', label: '项目', icon: FolderKanban },
  { to: '/tasks', label: '任务', icon: CheckSquare },
  { to: '/files', label: '文件', icon: Files },
  { to: '/github', label: 'GitHub', icon: Github },
  { to: '/settings', label: '设置', icon: Settings },
]
const titles: Record<string, string> = { '/': '工作总览', '/projects': '项目空间', '/tasks': '任务中心', '/files': '文件资料库', '/github': 'GitHub 连接', '/settings': '偏好设置' }
export default function Layout() {
  const [open, setOpen] = useState(false)
  const theme = useWorkbench(s => s.theme)
  const setTheme = useWorkbench(s => s.setTheme)
  const location = useLocation()
  const title = titles[location.pathname] ?? 'NOVA'
  return <div className={`app-shell ${theme}`}>
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><div><b>NOVA</b><small>PERSONAL WORKBENCH</small></div><button className="icon-btn mobile-close" onClick={() => setOpen(false)} aria-label="关闭菜单"><X size={18}/></button></div>
      <div className="nav-caption">WORKSPACE</div>
      <nav>{links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={18}/><span>{label}</span>{to === '/tasks' && <em>{useWorkbench.getState().tasks.filter(t => t.status !== '已完成').length}</em>}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="storage-card"><div className="storage-top"><span>本地空间</span><span className="live-dot"/></div><div className="storage-bar"><i style={{ width: '18%' }}/></div><small>数据保存在当前浏览器</small></div><div className="profile"><div className="avatar">N</div><div><b>Workspace</b><small>Personal edition</small></div><button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="切换主题">{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button></div></div>
    </aside>
    {open && <button className="scrim" onClick={() => setOpen(false)} aria-label="关闭菜单"/>}
    <main className="main-area"><header className="topbar"><button className="icon-btn mobile-menu" onClick={() => setOpen(true)} aria-label="打开菜单"><Menu size={20}/></button><div className="breadcrumb"><span>Workspace</span><i>/</i><b>{title}</b></div><div className="top-actions"><span className="status-pill"><i/> 系统正常</span><button className="icon-btn desktop-theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="切换主题">{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button></div></header><div className="page-content"><Outlet/></div><footer> N O V A <span>·</span> Built for ideas that deserve a place to grow.</footer></main>
  </div>
}
