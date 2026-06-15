import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/authService';
import { createNote, deleteNote, fetchNotes, updateNote } from '../services/notesService';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const user = useMemo(() => getCurrentUser(), []);

  useEffect(() => {
    const loadNotes = async () => {
      setLoading(true);
      try {
        const data = await fetchNotes();
        setNotes(data);
      } catch (error) {
        setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to load notes.' });
      } finally {
        setLoading(false);
      }
    };

    loadNotes();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSaveNote = async (event) => {
    event.preventDefault();
    setMessage(null);

    if (!title.trim() || !content.trim()) {
      setMessage({ type: 'error', text: 'Title and content are required.' });
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        const updated = await updateNote(editingId, { title, content });
        setNotes((current) => current.map((note) => (note._id === editingId ? updated : note)));
        setMessage({ type: 'success', text: 'Note updated successfully.' });
      } else {
        const created = await createNote({ title, content });
        setNotes((current) => [created, ...current]);
        setMessage({ type: 'success', text: 'Note added successfully.' });
      }

      setTitle('');
      setContent('');
      setEditingId(null);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to save note.' });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (note) => {
    setEditingId(note._id);
    setTitle(note.title);
    setContent(note.content);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (noteId) => {
    if (!window.confirm('Delete this note?')) {
      return;
    }

    try {
      await deleteNote(noteId);
      setNotes((current) => current.filter((note) => note._id !== noteId));
      setMessage({ type: 'success', text: 'Note deleted.' });
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to delete note.' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-sky-600">Notes Dashboard</p>
            <h1 className="text-2xl font-semibold text-slate-900">Welcome back, {user?.username || 'User'}.</h1>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Add a note</h2>
              <p className="text-sm text-slate-500">Create or edit your personal notes here.</p>
            </div>
          </div>

          {message && (
            <div className={`mb-6 mt-4 rounded-2xl px-4 py-3 text-sm ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
              {message.text}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSaveNote}>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Note title"
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Content</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows="5"
                placeholder="Write your note here..."
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="rounded-2xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {saving ? 'Saving...' : editingId ? 'Update note' : 'Add note'}
            </button>
          </form>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Your notes</h2>
              <p className="text-sm text-slate-500">Only you can view and manage these notes.</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">{notes.length} notes</span>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {loading ? (
              <div className="col-span-full rounded-3xl border border-dashed border-slate-300 p-6 text-center text-slate-500">
                Loading notes...
              </div>
            ) : notes.length === 0 ? (
              <div className="col-span-full rounded-3xl border border-dashed border-slate-300 p-6 text-center text-slate-500">
                No notes yet. Add your first note above.
              </div>
            ) : (
              notes.map((note) => (
                <article key={note._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{note.title}</h3>
                      <p className="mt-2 text-sm text-slate-500">Created {new Date(note.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(note)}
                        className="rounded-2xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 transition hover:border-slate-400"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(note._id)}
                        className="rounded-2xl border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 transition hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p className="whitespace-pre-wrap text-slate-700">{note.content}</p>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
