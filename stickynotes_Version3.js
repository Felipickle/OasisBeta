window.initStickyNotes = function() {
  const container = document.getElementById('sticky-container');
  const addBtn = document.getElementById('add-note-btn');
  const STORAGE_KEY = 'oasis-sticky-notes-v1';

  // Helpers for date
  function niceDate(ms) {
    if (!ms) return '';
    return new Date(ms).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' });
  }

  // Load notes from localStorage
  function getNotes() {
    let notes = [];
    try {
      notes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch(err) {}
    return notes;
  }
  function saveNotes(notes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }

  function renderNotes() {
    while (container.firstChild) container.removeChild(container.firstChild);
    let notes = getNotes();
    notes.forEach((note, i) => {
      let el = document.createElement('div');
      el.className = 'sticky-note';
      el.innerHTML = `
        <div class="note-content"></div>
        <div class="note-timestamp">${niceDate(note.updated)}</div>
        <div class="note-controls">
          <button title="Edit" class="edit-btn">✏️</button>
          <button title="Delete" class="delete-btn">🗑️</button>
        </div>`;
      el.querySelector('.note-content').textContent = note.text;
      el.querySelector('.edit-btn').onclick = () => editNote(i, el, note);
      el.querySelector('.delete-btn').onclick = () => { deleteNote(i); };
      container.appendChild(el);
    });
    if (notes.length === 0) {
      let none = document.createElement('div');
      none.style.color = "#a3932a";
      none.style.fontSize = "1.11rem";
      none.style.opacity = "0.74";
      none.textContent = "No notes yet. Start by adding one!";
      container.appendChild(none);
    }
  }

  function editNote(idx, el, noteObj) {
    if (!el || el.hasAttribute("editing")) return;
    el.setAttribute("editing","");
    let ta = document.createElement('textarea');
    ta.value = noteObj.text;
    let okBtn = document.createElement('button');
    okBtn.textContent = "💾";
    okBtn.title = "Save";
    let cancelBtn = document.createElement('button');
    cancelBtn.textContent = "⨉";
    cancelBtn.title = "Cancel";
    // replace note-content with textarea
    let content = el.querySelector('.note-content');
    content.textContent = '';
    content.appendChild(ta);
    let controls = el.querySelector('.note-controls');
    controls.innerHTML = '';
    controls.appendChild(okBtn);
    controls.appendChild(cancelBtn);

    okBtn.onclick = () => {
      let newtxt = ta.value.trim();
      if (!newtxt) return;
      let notes = getNotes();
      notes[idx].text = newtxt;
      notes[idx].updated = Date.now();
      saveNotes(notes);
      renderNotes();
    };
    cancelBtn.onclick = () => renderNotes();
  }

  function deleteNote(idx) {
    let notes = getNotes();
    notes.splice(idx,1);
    saveNotes(notes);
    renderNotes();
  }

  function addNote() {
    let notes = getNotes();
    notes.push({
      text: "New note...",
      updated: Date.now()
    });
    saveNotes(notes);
    renderNotes();
  }

  addBtn.onclick = addNote;
  renderNotes();
};