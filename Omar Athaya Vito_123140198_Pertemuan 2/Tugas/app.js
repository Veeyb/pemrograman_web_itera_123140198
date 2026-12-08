// Model data untuk setiap item tugas atau catatan mahasiswa
class TaskItem {
  constructor({ id = Date.now(), title, category = 'Tugas', due = '', completed = false }) {
    this.id = id;
    this.title = title;
    this.category = category;
    this.due = due;
    this.completed = completed;
  }
}

// Model data untuk jadwal kuliah
class ScheduleItem {
  constructor({ id = Date.now(), course, day = 'Senin', time }) {
    this.id = id;
    this.course = course;
    this.day = day;
    this.time = time;
  }
}

// Pengelola utama state aplikasi, localStorage, dan integrasi API publik
class DashboardApp {
  constructor() {
    this.STORAGE_TASKS = 'studentdash_tasks_v1';
    this.STORAGE_SCHEDULE = 'studentdash_schedule_v1';
    this.STORAGE_THEME = 'studentdash_theme_v1';

    this.tasks = this.loadFromStorage(this.STORAGE_TASKS, []);
    this.schedules = this.loadFromStorage(this.STORAGE_SCHEDULE, [
      new ScheduleItem({ id: 1, course: 'Pengembangan Aplikasi Web', day: 'Senin', time: '08:00 - 10:00 • GK2-301' }),
      new ScheduleItem({ id: 2, course: 'Basis Data Lanjut', day: 'Rabu', time: '13:00 - 15:00 • Labtek 3' })
    ]);

    this.activeFilter = 'all';
    this.searchQuery = '';

    this.cacheElements();
    this.bindEvents();
    this.initTheme();
    this.startClock();
    this.init();
  }

  cacheElements() {
    this.taskForm = document.getElementById('taskForm');
    this.taskTitleInput = document.getElementById('taskTitle');
    this.taskCategoryInput = document.getElementById('taskCategory');
    this.taskDueInput = document.getElementById('taskDue');
    this.taskListEl = document.getElementById('taskList');
    this.searchInput = document.getElementById('searchInput');
    this.syncSampleBtn = document.getElementById('syncSampleBtn');

    this.statTotalEl = document.getElementById('statTotal');
    this.statDoneEl = document.getElementById('statDone');
    this.statPendingEl = document.getElementById('statPending');
    this.statClassesEl = document.getElementById('statClasses');

    this.quoteTextEl = document.getElementById('quoteText');
    this.quoteAuthorEl = document.getElementById('quoteAuthor');
    this.refreshQuoteBtn = document.getElementById('refreshQuoteBtn');

    this.weatherTempEl = document.getElementById('weatherTemp');
    this.weatherDescEl = document.getElementById('weatherDesc');
    this.weatherWindEl = document.getElementById('weatherWind');
    this.weatherDateEl = document.getElementById('weatherDate');
    this.liveClockEl = document.getElementById('liveClock');

    this.scheduleListEl = document.getElementById('scheduleList');
    this.openScheduleModalBtn = document.getElementById('openScheduleModalBtn');
    this.scheduleModal = document.getElementById('scheduleModal');
    this.scheduleForm = document.getElementById('scheduleForm');
    this.scheduleIdInput = document.getElementById('scheduleId');
    this.scheduleCourseInput = document.getElementById('scheduleCourse');
    this.scheduleDayInput = document.getElementById('scheduleDay');
    this.scheduleTimeInput = document.getElementById('scheduleTime');

    this.editModal = document.getElementById('editModal');
    this.editTaskForm = document.getElementById('editTaskForm');
    this.editTaskIdInput = document.getElementById('editTaskId');
    this.editTaskTitleInput = document.getElementById('editTaskTitle');
    this.editTaskCategoryInput = document.getElementById('editTaskCategory');
    this.editTaskDueInput = document.getElementById('editTaskDue');

    this.themeToggleBtn = document.getElementById('themeToggle');
    this.navButtons = document.querySelectorAll('.nav-btn[data-filter]');
  }

  bindEvents() {
    this.taskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = this.taskTitleInput.value.trim();
      if (!title) return;
      this.addTask({
        title,
        category: this.taskCategoryInput.value,
        due: this.taskDueInput.value
      });
      this.taskForm.reset();
    });

    this.searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.toLowerCase();
      this.renderTasks();
    });

    this.navButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.navButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeFilter = btn.dataset.filter;
        this.renderTasks();
      });
    });

    this.syncSampleBtn.addEventListener('click', () => this.fetchSampleTasks());
    this.refreshQuoteBtn.addEventListener('click', () => this.fetchQuote());
    this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());

    // Modal Edit Tugas
    document.getElementById('closeEditModal').addEventListener('click', () => this.editModal.classList.add('hidden'));
    document.getElementById('cancelEditBtn').addEventListener('click', () => this.editModal.classList.add('hidden'));
    this.editTaskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.updateTask({
        id: Number(this.editTaskIdInput.value),
        title: this.editTaskTitleInput.value.trim(),
        category: this.editTaskCategoryInput.value,
        due: this.editTaskDueInput.value
      });
      this.editModal.classList.add('hidden');
    });

    // Modal Jadwal Kuliah
    this.openScheduleModalBtn.addEventListener('click', () => {
      this.scheduleForm.reset();
      this.scheduleIdInput.value = '';
      document.getElementById('scheduleModalTitle').textContent = 'Tambah Jadwal Kuliah';
      this.scheduleModal.classList.remove('hidden');
    });
    document.getElementById('closeScheduleModal').addEventListener('click', () => this.scheduleModal.classList.add('hidden'));
    document.getElementById('cancelScheduleBtn').addEventListener('click', () => this.scheduleModal.classList.add('hidden'));
    this.scheduleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const idVal = this.scheduleIdInput.value;
      const payload = {
        course: this.scheduleCourseInput.value.trim(),
        day: this.scheduleDayInput.value,
        time: this.scheduleTimeInput.value.trim()
      };
      if (idVal) {
        this.updateSchedule({ id: Number(idVal), ...payload });
      } else {
        this.addSchedule(payload);
      }
      this.scheduleModal.classList.add('hidden');
    });
  }

  async init() {
    if (this.tasks.length === 0) {
      await this.fetchSampleTasks();
    } else {
      this.renderTasks();
    }
    this.renderSchedules();
    this.fetchWeather();
    this.fetchQuote();
  }

  loadFromStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Operasi CRUD Tugas (Immutable dengan Spread Operator)
  addTask({ title, category, due }) {
    const newItem = new TaskItem({ title, category, due });
    this.tasks = [newItem, ...this.tasks];
    this.saveToStorage(this.STORAGE_TASKS, this.tasks);
    this.renderTasks();
  }

  toggleTask(id) {
    this.tasks = this.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    this.saveToStorage(this.STORAGE_TASKS, this.tasks);
    this.renderTasks();
  }

  updateTask({ id, title, category, due }) {
    this.tasks = this.tasks.map((t) => (t.id === id ? { ...t, title, category, due } : t));
    this.saveToStorage(this.STORAGE_TASKS, this.tasks);
    this.renderTasks();
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
    this.saveToStorage(this.STORAGE_TASKS, this.tasks);
    this.renderTasks();
  }

  // Operasi CRUD Jadwal Kuliah
  addSchedule({ course, day, time }) {
    const newSchedule = new ScheduleItem({ course, day, time });
    this.schedules = [...this.schedules, newSchedule];
    this.saveToStorage(this.STORAGE_SCHEDULE, this.schedules);
    this.renderSchedules();
  }

  updateSchedule({ id, course, day, time }) {
    this.schedules = this.schedules.map((s) => (s.id === id ? { ...s, course, day, time } : s));
    this.saveToStorage(this.STORAGE_SCHEDULE, this.schedules);
    this.renderSchedules();
  }

  deleteSchedule(id) {
    this.schedules = this.schedules.filter((s) => s.id !== id);
    this.saveToStorage(this.STORAGE_SCHEDULE, this.schedules);
    this.renderSchedules();
  }

  openEditTaskModal(id) {
    const item = this.tasks.find((t) => t.id === id);
    if (!item) return;
    this.editTaskIdInput.value = item.id;
    this.editTaskTitleInput.value = item.title;
    this.editTaskCategoryInput.value = item.category;
    this.editTaskDueInput.value = item.due || '';
    this.editModal.classList.remove('hidden');
  }

  openEditScheduleModal(id) {
    const item = this.schedules.find((s) => s.id === id);
    if (!item) return;
    this.scheduleIdInput.value = item.id;
    this.scheduleCourseInput.value = item.course;
    this.scheduleDayInput.value = item.day;
    this.scheduleTimeInput.value = item.time;
    document.getElementById('scheduleModalTitle').textContent = 'Edit Jadwal Kuliah';
    this.scheduleModal.classList.remove('hidden');
  }

  renderTasks() {
    const filtered = this.tasks.filter((t) => {
      const matchFilter = this.activeFilter === 'all' || t.category === this.activeFilter;
      const matchSearch = t.title.toLowerCase().includes(this.searchQuery);
      return matchFilter && matchSearch;
    });

    if (filtered.length === 0) {
      this.taskListEl.innerHTML = `<li class="empty-state">Belum ada tugas atau catatan yang cocok.</li>`;
    } else {
      this.taskListEl.innerHTML = filtered
        .map(
          ({ id, title, category, due, completed }) => `
        <li class="task-item ${completed ? 'completed' : ''}">
          <div class="task-left">
            <input type="checkbox" class="task-checkbox" ${completed ? 'checked' : ''} onchange="app.toggleTask(${id})" />
            <div class="task-info">
              <span class="task-title">${this.escapeHtml(title)}</span>
              <div class="task-meta">
                <span class="tag">${category}</span>
                ${due ? `<span class="muted-label">Tenggat: ${due}</span>` : ''}
              </div>
            </div>
          </div>
          <div class="item-actions">
            <button class="btn-icon" onclick="app.openEditTaskModal(${id})" title="Edit">✎</button>
            <button class="btn-icon delete" onclick="app.deleteTask(${id})" title="Hapus">🗑</button>
          </div>
        </li>`
        )
        .join('');
    }

    const doneCount = this.tasks.filter((t) => t.completed).length;
    this.statTotalEl.textContent = this.tasks.length;
    this.statDoneEl.textContent = doneCount;
    this.statPendingEl.textContent = this.tasks.length - doneCount;
  }

  renderSchedules() {
    this.statClassesEl.textContent = this.schedules.length;
    if (this.schedules.length === 0) {
      this.scheduleListEl.innerHTML = `<li class="empty-state">Belum ada jadwal kuliah.</li>`;
      return;
    }

    this.scheduleListEl.innerHTML = this.schedules
      .map(
        ({ id, course, day, time }) => `
      <li class="schedule-item">
        <div>
          <div class="schedule-day">${day}</div>
          <div class="schedule-course">${this.escapeHtml(course)}</div>
          <div class="muted-label">${this.escapeHtml(time)}</div>
        </div>
        <div class="item-actions">
          <button class="btn-icon" onclick="app.openEditScheduleModal(${id})" title="Edit">✎</button>
          <button class="btn-icon delete" onclick="app.deleteSchedule(${id})" title="Hapus">🗑</button>
        </div>
      </li>`
      )
      .join('');
  }

  // Fetch Asinkron (Async/Await) dari 3 API Publik
  async fetchWeather() {
    try {
      const res = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=-5.36&longitude=105.31&current_weather=true'
      );
      const data = await res.json();
      const { temperature, windspeed, weathercode } = data.current_weather;
      this.weatherTempEl.textContent = `${Math.round(temperature)}°C`;
      this.weatherWindEl.textContent = `Angin: ${windspeed} km/h`;
      this.weatherDescEl.textContent = weathercode <= 3 ? 'Cerah / Berawan' : 'Hujan / Mendung';
    } catch {
      this.weatherDescEl.textContent = 'Gagal memuat cuaca';
    }
  }

  async fetchQuote() {
    try {
      const res = await fetch('https://dummyjson.com/quotes/random');
      const { quote, author } = await res.json();
      this.quoteTextEl.textContent = `"${quote}"`;
      this.quoteAuthorEl.textContent = `— ${author}`;
    } catch {
      this.quoteTextEl.textContent = '"Tetap konsisten, selangkah demi selangkah menuju targetmu."';
      this.quoteAuthorEl.textContent = '— StudentDash';
    }
  }

  async fetchSampleTasks() {
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
      const todos = await res.json();
      const mapped = todos.map(
        ({ id, title, completed }) =>
          new TaskItem({ id: Date.now() + id, title, category: 'Tugas', completed })
      );
      this.tasks = [...mapped, ...this.tasks];
      this.saveToStorage(this.STORAGE_TASKS, this.tasks);
      this.renderTasks();
    } catch {
      alert('Gagal mengambil data simulasi dari API.');
    }
  }

  initTheme() {
    const saved = localStorage.getItem(this.STORAGE_THEME) || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(this.STORAGE_THEME, next);
  }

  startClock() {
    const update = () => {
      const now = new Date();
      this.liveClockEl.textContent = now.toLocaleTimeString('id-ID');
      this.weatherDateEl.textContent = now.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'short'
      });
    };
    update();
    setInterval(update, 1000);
  }

  escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }
}

const app = new DashboardApp();
