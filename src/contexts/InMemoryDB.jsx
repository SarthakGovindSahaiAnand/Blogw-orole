// src/contexts/InMemoryDB.jsx
const STORAGE_KEY = "InMemoryDB";

const InMemoryDB = {
  users: [],
  blogs: [],
  admin: [],
  disabled: [],

  // ----- INTERNAL HELPERS -----
  _save() {
    const data = {
      users: this.users,
      blogs: this.blogs,
      admin: this.admin,
      disabled: this.disabled,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  _load() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        this.users = parsed.users || [];
        this.blogs = parsed.blogs || [];
        this.admin = parsed.admin || [];
        this.disabled = parsed.disabled || [];
      } catch (e) {
        console.error("Failed to parse localStorage data:", e);
      }
    }
  },

  // ----- INIT -----
  init() {
    this._load();
  },

  // ----- USER FUNCTIONS -----
  getUserByEmail(email) {
    return this.users.find((u) => u.email === email);
  },

  getUser(uid) {
    return this.users.find((u) => u.uid === uid) || null;
  },

  createUser(email, password, role = "user") {
    const newUser = {
      uid: Date.now().toString(),
      email,
      password,
      role,
    };
    this.users.push(newUser);
    this._save(); // persist
    return { user: newUser };
  },

  // ----- BLOG FUNCTIONS -----
  addBlog(title, content, userId) {
    const blog = {
      id: Date.now().toString(),
      title,
      content,
      userId,
      createdAt: new Date(),
    };
    this.blogs.push(blog);
    this._save();
    return blog;
  },

  editBlog(id, title, content, userId) {
    const blog = this.blogs.find((b) => b.id === id && b.userId === userId);
    if (!blog) throw new Error("Blog not found or not authorized");
    blog.title = title;
    blog.content = content;
    this._save();
    return blog;
  },

  deleteBlog(id, userId, isAdmin = false) {
    const index = this.blogs.findIndex(
      (b) => b.id === id && (b.userId === userId || isAdmin)
    );
    if (index === -1) throw new Error("Blog not found or not authorized");
    this.blogs.splice(index, 1);
    this._save();
    return true;
  },

  listBlogs() {
    return this.blogs;
  },

  // ----- DEBUGGING -----
  logUsers() {
    console.log("Registered Users:", this.users);
  },
};

InMemoryDB.init(); // load from localStorage on startup

export default InMemoryDB;
