import { useMemo, useState } from 'react'
import { Activity, BookOpen, CalendarDays, Check, ChevronLeft, Clock3, Command, FolderKanban, Goal, LayoutDashboard, ListTodo, Plus, Search, Settings, Sparkles, Target, Wallet, HeartPulse, Menu, X, Trash2 } from 'lucide-react'

type Task = { id: number; title: string; category: string; time: string; done: boolean; priority: 'بالا' | 'متوسط' | 'کم' }
type GoalItem = { id: number; title: string; progress: number; horizon: string }

const initialTasks: Task[] = [
  { id: 1, title: 'مرور برنامه و تعیین اولویت‌های امروز', category: 'شخصی', time: '۰۸:۰۰', done: true, priority: 'بالا' },
  { id: 2, title: 'مطالعه زیست‌شناسی', category: 'تحصیل', time: '۱۰:۰۰', done: false, priority: 'بالا' },
  { id: 3, title: 'مرور یادداشت‌ها و ثبت آموخته‌ها', category: 'یادگیری', time: '۱۵:۳۰', done: false, priority: 'متوسط' },
  { id: 4, title: 'مرور هفتگی و برنامه‌ریزی فردا', category: 'شخصی', time: '۲۰:۰۰', done: false, priority: 'متوسط' }
]
const initialGoals: GoalItem[] = [
  { id: 1, title: 'ساخت و تکمیل LIFE OS', progress: 12, horizon: 'بلندمدت' },
  { id: 2, title: 'پیشرفت تحصیلی پایدار', progress: 35, horizon: 'سالانه' },
  { id: 3, title: 'تقویت زبان انگلیسی', progress: 18, horizon: 'میان‌مدت' }
]
const nav = [
  { id: 'home', label: 'نمای کلی', icon: LayoutDashboard },
  { id: 'tasks', label: 'وظایف و برنامه‌ها', icon: ListTodo },
  { id: 'calendar', label: 'تقویم', icon: CalendarDays },
  { id: 'goals', label: 'اهداف', icon: Target },
  { id: 'projects', label: 'پروژه‌ها', icon: FolderKanban },
  { id: 'learning', label: 'دانش و یادگیری', icon: BookOpen },
  { id: 'habits', label: 'عادت‌ها', icon: Activity },
  { id: 'wellbeing', label: 'سلامت و تعادل', icon: HeartPulse },
  { id: 'finance', label: 'مالی', icon: Wallet },
  { id: 'settings', label: 'تنظیمات', icon: Settings }
]
const today = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())
const weekday = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long' }).format(new Date())

function readStored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) as T : fallback
  } catch { return fallback }
}

function App() {
  const [active, setActive] = useState('home')
  const [tasks, setTasks] = useState<Task[]>(() => readStored('lifeos-tasks', initialTasks))
  const [goals] = useState<GoalItem[]>(() => readStored('lifeos-goals', initialGoals))
  const [newTask, setNewTask] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [search, setSearch] = useState('')
  const done = tasks.filter(t => t.done).length
  const completion = tasks.length ? Math.round(done / tasks.length * 100) : 0
  const activeLabel = nav.find(n => n.id === active)?.label || 'نمای کلی'
  const filtered = useMemo(() => tasks.filter(t => t.title.includes(search)), [tasks, search])

  function saveTasks(next: Task[]) {
    setTasks(next)
    localStorage.setItem('lifeos-tasks', JSON.stringify(next))
  }
  function addTask() {
    if (!newTask.trim()) return
    saveTasks([...tasks, { id: Date.now(), title: newTask.trim(), category: 'شخصی', time: 'بدون زمان', done: false, priority: 'متوسط' }])
    setNewTask('')
    setShowAdd(false)
  }
  function toggleTask(id: number) {
    saveTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }
  function deleteTask(id: number) {
    saveTasks(tasks.filter(t => t.id !== id))
  }

  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Command size={21} /></div><div><b>LIFE OS</b><small>PERSONAL OPERATING SYSTEM</small></div><button className="mobile-close" onClick={() => setMobileMenu(false)}><X /></button></div>
      <div className="workspace"><span className="avatar">م</span><div><b>فضای شخصی</b><small>Personal workspace</small></div><span className="online" /></div>
      <div className="nav-caption">فضای کاری</div>
      <nav>{nav.map(item => { const Icon = item.icon; return <button key={item.id} className={`nav-item ${active === item.id ? 'active' : ''}`} onClick={() => { setActive(item.id); setMobileMenu(false) }}><Icon size={18} /><span>{item.label}</span>{item.id === 'tasks' && <small>{tasks.filter(t => !t.done).length}</small>}</button> })}</nav>
      <div className="sidebar-bottom"><div className="ai-card"><div className="ai-icon"><Sparkles size={17} /></div><b>دستیار هوشمند</b><p>زیرساخت دستیار در نسخه‌های آینده فعال می‌شود.</p><span>AI READY · COMING LATER</span></div><div className="sidebar-foot">LIFE OS <span>نسخه ۱.۰</span></div></div>
    </aside>
    {mobileMenu && <div className="scrim" onClick={() => setMobileMenu(false)} />}
    <main className="main">
      <header className="topbar"><div className="top-left"><button className="menu-btn" onClick={() => setMobileMenu(true)}><Menu /></button><div className="crumb">فضای شخصی <ChevronLeft size={14} /><b>{activeLabel}</b></div></div><div className="top-actions"><label className="search"><Search size={16} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="جست‌وجو در وظایف..." /></label><span className="top-avatar">م</span></div></header>
      <div className="content">
        <div className="page-heading"><div><div className="eyebrow">{weekday} · {today}</div><h1>{active === 'home' ? 'روزت را آگاهانه مدیریت کن' : activeLabel}</h1><p>{active === 'home' ? 'یک نمای روشن از زمان، اولویت‌ها و مسیر پیشرفتت.' : 'همه‌چیز را در یک فضای یکپارچه مدیریت کن.'}</p></div><button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={17} /> وظیفه جدید</button></div>
        {active === 'home' ? <>
          <section className="hero-grid">
            <div className="welcome-card"><div className="welcome-top"><span className="tag"><Sparkles size={13} /> نمای امروز</span><span className="muted">LIFE OVERVIEW</span></div><h2>هر قدم کوچک، بخشی از مسیر بزرگ‌تر است.</h2><p>امروز روی مهم‌ترین کارها تمرکز کن و برای استراحت هم جا بگذار.</p><div className="welcome-bottom"><div><small>پیشرفت وظایف امروز</small><b>{completion}٪</b></div><div className="progress-track"><i style={{ width: `${completion}%` }} /></div><span className="welcome-count">{done} از {tasks.length} وظیفه انجام شده</span></div><div className="orb orb-one" /><div className="orb orb-two" /></div>
            <div className="focus-card"><div className="card-title"><div><span className="eyebrow">DAILY FOCUS</span><h3>تمرکز امروز</h3></div><div className="round-icon purple"><Target /></div></div><div className="focus-number">{tasks.filter(t => !t.done && t.priority === 'بالا').length.toLocaleString('fa-IR')}<small>اولویت مهم</small></div><p>ابتدا سراغ کاری برو که بیشترین اهمیت را دارد.</p><div className="focus-footer"><span className="dot purple-dot" /> ظرفیت روزانه را واقع‌بینانه نگه دار</div></div>
          </section>
          <section className="stats-grid">
            <Stat icon={<ListTodo />} label="وظایف باقی‌مانده" value={String(tasks.length - done)} note="برای امروز" color="blue" />
            <Stat icon={<Check />} label="تکمیل‌شده" value={String(done)} note="تا این لحظه" color="green" />
            <Stat icon={<Goal />} label="اهداف فعال" value={String(goals.length)} note="در مسیر پیشرفت" color="purple" />
            <Stat icon={<Clock3 />} label="زمان برنامه‌ریزی‌شده" value="—" note="پس از ثبت زمان‌ها" color="orange" />
          </section>
          <section className="main-grid">
            <div className="panel"><div className="panel-head"><div><span className="eyebrow">YOUR SCHEDULE</span><h3>برنامه و وظایف امروز</h3></div><button className="text-btn" onClick={() => setActive('tasks')}>مشاهده همه <ChevronLeft size={15} /></button></div><div className="task-list">{tasks.slice(0, 5).map(task => <TaskRow key={task.id} task={task} onToggle={() => toggleTask(task.id)} />)}</div><button className="add-inline" onClick={() => setShowAdd(true)}><Plus size={16} /> افزودن وظیفه جدید</button></div>
            <div className="panel"><div className="panel-head"><div><span className="eyebrow">LONG-TERM DIRECTION</span><h3>اهداف فعال</h3></div><button className="more-btn" onClick={() => setActive('goals')}>•••</button></div><div className="goal-list">{goals.map(g => <GoalRow key={g.id} goal={g} />)}</div><button className="add-inline" onClick={() => setActive('goals')}>مدیریت اهداف</button></div>
          </section>
          <section className="bottom-grid"><div className="panel"><div className="panel-head"><div><span className="eyebrow">WEEK AT A GLANCE</span><h3>نمای هفتگی</h3></div><CalendarDays size={19} /></div><div className="week-days">{['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map((d, i) => <div className={`day ${i === new Date().getDay() ? 'today' : ''}`} key={d}><span>{d}</span><b>{(i + 1).toLocaleString('fa-IR')}</b><i /></div>)}</div><p className="hint">با ثبت رویدادها، تقویم هفتگی تو اینجا تکمیل می‌شود.</p></div><div className="panel note-panel"><div className="note-icon"><Sparkles /></div><div><b>یادآوری مهم</b><p>برنامه خوب باید برای اتفاقات پیش‌بینی‌نشده و استراحت هم ظرفیت داشته باشد.</p></div></div></section>
        </> : active === 'tasks' ? <div className="panel full-panel"><div className="panel-head"><div><span className="eyebrow">TASK MANAGER</span><h3>همه وظایف</h3></div><button className="primary-btn small" onClick={() => setShowAdd(true)}><Plus size={16} /> وظیفه جدید</button></div>{filtered.map(t => <TaskRow key={t.id} task={t} onToggle={() => toggleTask(t.id)} onDelete={() => deleteTask(t.id)} />)}</div>
        : active === 'goals' ? <div className="panel full-panel"><div className="panel-head"><div><span className="eyebrow">GOAL TRACKER</span><h3>اهداف من</h3></div><span className="tag">نسخه آغازین</span></div>{goals.map(g => <GoalRow key={g.id} goal={g} large />)}</div>
        : <div className="empty-state"><div className="empty-icon"><Sparkles /></div><h2>{activeLabel}</h2><p>این بخش در نقشه توسعه LIFE OS قرار دارد و در مرحله بعد پیاده‌سازی می‌شود.</p><span>PLANNED MODULE · V1.X</span><button className="secondary-btn" onClick={() => setActive('home')}>بازگشت به نمای کلی</button></div>}
        <footer className="footer">LIFE OS <span>ساخته‌شده برای مدیریت آگاهانه زندگی</span><span>نسخه ۱.۰ · اطلاعات این نسخه روی همین مرورگر ذخیره می‌شود.</span></footer>
      </div>
    </main>
    {showAdd && <div className="modal-backdrop" onClick={() => setShowAdd(false)}><div className="modal" onClick={e => e.stopPropagation()}><div className="modal-head"><h3>افزودن وظیفه</h3><button className="icon-btn" onClick={() => setShowAdd(false)}><X /></button></div><label className="field-label">عنوان وظیفه</label><input autoFocus className="task-input" value={newTask} onChange={e => setNewTask(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTask()} placeholder="مثلاً مطالعه فصل دوم..." /><div className="modal-actions"><button className="secondary-btn" onClick={() => setShowAdd(false)}>انصراف</button><button className="primary-btn" onClick={addTask}><Plus size={16} /> ثبت وظیفه</button></div></div></div>}
  </div>
}

function Stat({ icon, label, value, note, color }: { icon: React.ReactNode; label: string; value: string; note: string; color: string }) {
  return <div className="stat-card"><div className={`stat-icon ${color}`}>{icon}</div><div><span>{label}</span><b>{value}</b><small>{note}</small></div></div>
}
function TaskRow({ task, onToggle, onDelete }: { task: Task; onToggle: () => void; onDelete?: () => void }) {
  return <div className={`task-row ${task.done ? 'completed' : ''}`}><button className={`check ${task.done ? 'checked' : ''}`} onClick={onToggle}>{task.done && <Check size={14} />}</button><div className="task-time">{task.time}</div><div className="task-info"><b>{task.title}</b><small>{task.category}</small></div><span className={`priority ${task.priority === 'بالا' ? 'high' : task.priority === 'کم' ? 'low' : 'medium'}`}>{task.priority}</span>{onDelete && <button className="delete-btn" onClick={onDelete}><Trash2 size={15} /></button>}</div>
}
function GoalRow({ goal, large = false }: { goal: GoalItem; large?: boolean }) {
  return <div className={`goal-item ${large ? 'large' : ''}`}><div className="goal-meta"><b>{goal.title}</b><span>{goal.horizon}</span></div><div className="goal-progress"><i style={{ width: `${goal.progress}%` }} /></div><div className="goal-percent">{goal.progress.toLocaleString('fa-IR')}٪ پیشرفت</div></div>
}
export default App
