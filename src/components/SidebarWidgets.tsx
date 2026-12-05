import React, { useState } from 'react';
import { Edit2, Plus, Save, Trash2 } from 'lucide-react';
import { BlogWidgetsState } from '../types/store';
import {
  PixelCassette,
  PixelHeart,
  PixelSafetyPin,
  PixelSpool,
} from './PixelAccents';
import { RetroSynthPlayer } from './RetroSynthPlayer';

interface SidebarWidgetsProps {
  widgets: BlogWidgetsState;
  visitorCount: number;
  sellerMode: boolean;
  onUpdateWidgets: (next: BlogWidgetsState) => void;
}

const MOOD_PRESETS = ['⚡', '🧵', '✂️', '💿', '🧷', '🔧'];

export const SidebarWidgets: React.FC<SidebarWidgetsProps> = ({
  widgets,
  visitorCount,
  sellerMode,
  onUpdateWidgets,
}) => {
  const [editingStatus, setEditingStatus] = useState(false);
  const [moodDraft, setMoodDraft] = useState(widgets.mood);
  const [moodEmojiDraft, setMoodEmojiDraft] = useState(widgets.moodEmoji);
  const [listeningDraft, setListeningDraft] = useState(widgets.listeningTo);

  const [newTaskLabel, setNewTaskLabel] = useState('');

  const [gbName, setGbName] = useState('');
  const [gbHandle, setGbHandle] = useState('');
  const [gbMessage, setGbMessage] = useState('');

  const handleSaveStatus = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateWidgets({
      ...widgets,
      mood: moodDraft.trim() || widgets.mood,
      moodEmoji: moodEmojiDraft,
      listeningTo: listeningDraft.trim() || widgets.listeningTo,
    });
    setEditingStatus(false);
  };

  const handleStartEditStatus = () => {
    setMoodDraft(widgets.mood);
    setMoodEmojiDraft(widgets.moodEmoji);
    setListeningDraft(widgets.listeningTo);
    setEditingStatus(true);
  };

  const handleToggleTask = (taskId: string) => {
    onUpdateWidgets({
      ...widgets,
      workbench: widgets.workbench.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
      ),
    });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newTaskLabel.trim();
    if (!label) return;
    onUpdateWidgets({
      ...widgets,
      workbench: [
        ...widgets.workbench,
        { id: `wb-${Date.now()}`, label, done: false },
      ],
    });
    setNewTaskLabel('');
  };

  const handleDeleteTask = (taskId: string) => {
    onUpdateWidgets({
      ...widgets,
      workbench: widgets.workbench.filter((t) => t.id !== taskId),
    });
  };

  const handlePostGuestbook = (e: React.FormEvent) => {
    e.preventDefault();
    const name = gbName.trim();
    const message = gbMessage.trim();
    if (!name || !message) return;
    const today = new Date().toISOString().slice(0, 10);
    onUpdateWidgets({
      ...widgets,
      guestbook: [
        {
          id: `gb-${Date.now()}`,
          name,
          handle: gbHandle.trim(),
          message,
          createdAt: today,
        },
        ...widgets.guestbook,
      ],
    });
    setGbName('');
    setGbHandle('');
    setGbMessage('');
  };

  const paddedCounter = String(visitorCount).padStart(6, '0');

  return (
    <aside className="space-y-5" aria-label="Forum Sidebar">
      {/* Workshop Info + Retro Hit Counter */}
      <section className="forum-panel p-4">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#2b3852]">
          <div className="flex items-center gap-2">
            <PixelSpool className="w-5 h-5" />
            <h2 className="font-display text-base font-bold text-[#f1f5f9]">
              Workshop Node
            </h2>
          </div>
          <span className="font-mono-retro text-[11px] text-[#38bdf8]">est. 2003</span>
        </div>

        <p className="mt-2.5 text-xs text-[#cbd5e1] leading-relaxed">
          Hand-cut salvaged denim, surplus ripstop cargo pockets &amp; hardware upgrades stitched on industrial machines by Ethan.
        </p>

        {/* Retro Hit Counter */}
        <div className="mt-3 bg-[#090c12] border border-[#2b3852] rounded p-2.5 flex items-center justify-between gap-2">
          <span className="font-mono-retro text-[11px] font-bold text-[#9fb0c7]">
            Hit Counter
          </span>
          <div
            className="bg-[#0c1410] text-[#b8ff3c] font-mono-retro text-sm font-bold tracking-[0.18em] px-2.5 py-1 rounded border border-[#4d7c0f]"
            aria-label={`Visitor number ${visitorCount}`}
          >
            {paddedCounter}
          </div>
        </div>
      </section>

      {/* Built-in 80s Retro Synth Background Music Player */}
      <RetroSynthPlayer />

      {/* Editable System Status / Mood & Audio Feed */}
      <section className="forum-panel-denim p-4">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#354769]">
          <div className="flex items-center gap-2">
            <PixelCassette className="w-5 h-5" />
            <h2 className="font-display text-base font-bold text-[#f1f5f9]">
              Bench Telemetry
            </h2>
          </div>
          {sellerMode && !editingStatus && (
            <button
              type="button"
              onClick={handleStartEditStatus}
              className="inline-flex items-center gap-1 text-[11px] font-mono-retro font-bold text-[#38bdf8] hover:underline cursor-pointer"
              title="Edit System Status and Audio Feed"
            >
              <Edit2 className="w-3 h-3" />
              <span>Edit</span>
            </button>
          )}
        </div>

        {!editingStatus ? (
          <div className="mt-3 space-y-2.5">
            <div className="bg-[#0c111b] rounded p-2.5 border border-[#2b3852]">
              <span className="font-mono-retro text-[10px] uppercase tracking-wider text-[#b8ff3c] font-bold block">
                System Status / Mood
              </span>
              <p className="text-xs font-semibold text-[#eef2f9] mt-0.5">
                <span className="mr-1.5" aria-hidden="true">
                  {widgets.moodEmoji}
                </span>
                {widgets.mood}
              </p>
            </div>

            <div className="bg-[#0c111b] rounded p-2.5 border border-[#2b3852]">
              <span className="font-mono-retro text-[10px] uppercase tracking-wider text-[#38bdf8] font-bold block">
                Audio Feed
              </span>
              <p className="text-xs font-semibold text-[#eef2f9] mt-0.5">
                {widgets.listeningTo}
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSaveStatus} className="mt-3 space-y-2.5">
            <div>
              <label className="text-[11px] font-bold text-[#e2e8f0] block mb-1">
                System Status / Mood
              </label>
              <div className="flex gap-1 mb-1.5">
                {MOOD_PRESETS.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setMoodEmojiDraft(em)}
                    className={`w-7 h-7 rounded border text-sm cursor-pointer ${
                      moodEmojiDraft === em
                        ? 'bg-[#1c2a1a] border-[#b8ff3c]'
                        : 'bg-[#0c111b] border-[#354769]'
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={moodDraft}
                onChange={(e) => setMoodDraft(e.target.value)}
                maxLength={100}
                className="w-full px-2.5 py-1.5 text-xs rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9]"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-[#e2e8f0] block mb-1">
                Audio Feed
              </label>
              <input
                type="text"
                value={listeningDraft}
                onChange={(e) => setListeningDraft(e.target.value)}
                maxLength={100}
                className="w-full px-2.5 py-1.5 text-xs rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9]"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded bg-[#b8ff3c] text-[#090c12] text-xs font-bold cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={() => setEditingStatus(false)}
                className="py-1.5 px-2.5 rounded bg-[#161f30] border border-[#354769] text-xs font-bold text-[#e2e8f0] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Interactive Salvage Queue & Builds Checklist */}
      <section className="forum-panel p-4">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#2b3852]">
          <div className="flex items-center gap-2">
            <PixelSafetyPin className="w-5 h-5" />
            <h2 className="font-display text-base font-bold text-[#f1f5f9]">
              Salvage Queue &amp; Builds
            </h2>
          </div>
          <span className="font-mono-retro text-[11px] text-[#b8ff3c]">
            {widgets.workbench.filter((t) => t.done).length}/{widgets.workbench.length}
          </span>
        </div>

        <ul className="mt-3 space-y-2">
          {widgets.workbench.map((task) => (
            <li key={task.id} className="flex items-start gap-2 text-xs">
              <input
                id={`task-${task.id}`}
                type="checkbox"
                checked={task.done}
                onChange={() => handleToggleTask(task.id)}
                className="mt-0.5 h-4 w-4 accent-[#b8ff3c] rounded cursor-pointer shrink-0"
              />
              <label
                htmlFor={`task-${task.id}`}
                className={`flex-1 leading-snug cursor-pointer ${
                  task.done ? 'line-through text-[#64748b]' : 'text-[#e2e8f0]'
                }`}
              >
                {task.label}
              </label>
              {sellerMode && (
                <button
                  type="button"
                  onClick={() => handleDeleteTask(task.id)}
                  aria-label="Remove queue item"
                  className="text-[#fda4af] hover:text-[#fb7185] p-0.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </li>
          ))}
        </ul>

        <form onSubmit={handleAddTask} className="mt-3 flex gap-1.5">
          <input
            type="text"
            value={newTaskLabel}
            onChange={(e) => setNewTaskLabel(e.target.value)}
            placeholder="Queue build task..."
            aria-label="New salvage queue item"
            className="flex-1 min-w-0 px-2.5 py-1.5 text-xs rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#b8ff3c]"
          />
          <button
            type="submit"
            aria-label="Add task"
            className="px-2.5 py-1.5 rounded bg-[#b8ff3c] text-[#090c12] text-xs font-bold inline-flex items-center gap-1 hover:bg-[#a3e635] cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </form>
      </section>

      {/* Local Shoutbox / Guestbook */}
      <section id="shoutbox" className="forum-panel-denim p-4 scroll-mt-6">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#354769]">
          <div className="flex items-center gap-2">
            <PixelHeart className="w-4 h-4" />
            <h2 className="font-display text-base font-bold text-[#f1f5f9]">
              Shoutbox / Guestbook
            </h2>
          </div>
          <span className="font-mono-retro text-[11px] text-[#38bdf8]">
            {widgets.guestbook.length} posts
          </span>
        </div>

        <form onSubmit={handlePostGuestbook} className="mt-3 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              value={gbName}
              onChange={(e) => setGbName(e.target.value)}
              placeholder="Handle / Name*"
              maxLength={32}
              aria-label="Shoutbox name"
              className="w-full px-2.5 py-1.5 text-xs rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
            <input
              type="text"
              value={gbHandle}
              onChange={(e) => setGbHandle(e.target.value)}
              placeholder="Site / City"
              maxLength={36}
              aria-label="Shoutbox site or city"
              className="w-full px-2.5 py-1.5 text-xs rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
          </div>
          <textarea
            required
            rows={2}
            value={gbMessage}
            onChange={(e) => setGbMessage(e.target.value)}
            placeholder="Drop a note in the shoutbox..."
            maxLength={220}
            aria-label="Shoutbox message"
            className="w-full px-2.5 py-1.5 text-xs rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
          />
          <button
            type="submit"
            className="w-full py-2 px-3 rounded bg-[#38bdf8] text-[#090c12] text-xs font-bold hover:bg-[#7dd3fc] transition-colors cursor-pointer"
          >
            Post to Shoutbox
          </button>
        </form>

        <div className="mt-3 max-h-60 overflow-y-auto zine-scroll space-y-2 pr-1">
          {widgets.guestbook.map((entry) => (
            <div
              key={entry.id}
              className="bg-[#0c111b] rounded p-2.5 border border-[#2b3852] text-xs"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-bold text-[#ff70a6]">
                  {entry.name}
                  {entry.handle && (
                    <span className="font-normal text-[#9fb0c7]"> · {entry.handle}</span>
                  )}
                </span>
                <span className="font-mono-retro text-[10px] text-[#64748b] shrink-0">
                  {entry.createdAt}
                </span>
              </div>
              <p className="mt-1 text-[#cbd5e1] leading-relaxed">{entry.message}</p>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
};
