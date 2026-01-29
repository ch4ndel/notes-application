import React, { useEffect, useState } from "react";

function text() {
  const [text, setText] = useState("");
  const [note, setNote] = useState([]);
  const [activeNote, setActiveNote] = useState(null);

  const saveNote = () => {
    if (!text.trim()) return;

    if (activeNote !== null) {
      const updatedNote = [...note];
      updatedNote[activeNote] = text;
      setNote(updatedNote);
      localStorage.setItem("note", JSON.stringify(updatedNote));
      setActiveNote(null);
    } else {
      const updatedNote = [...note, text];
      setNote(updatedNote);
      localStorage.setItem("note", JSON.stringify(updatedNote));
    }

    setText("");
  };
  const editNote = (index) => {
    setText(note[index]);
    setActiveNote(index);
  };

  const handleDelete = (index) => {
    const updatedNote = note.filter((_, i) => i !== index);
    setNote(updatedNote);
    localStorage.setItem("note", JSON.stringify(updatedNote));
    if (activeNote === index) {
      setText("");
      setActiveNote(null);
    }
  };

 function clearNote(){
    setText("")
  }

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("note")) || [];
    setNote(savedNotes);
  }, []);

  return (
    <>
      <div className="min-h-dvh flex flex-col items-center p-6 bg-linear-to-br from-gray-900 via-indigo-900 to-black ">
        <div className="w-full max-w-3xl bg-white/10  backdrop-blur-2xl p-8 ">
          <h1 className="text-3xl font-bold text-center text-indigo-400 mb-6">
            Real time text
          </h1>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your text here..."
            className="w-full h-32 p-4 text-white rounded-xl mb-4  border border-gray-300"
            name=""
            id=""
          ></textarea>

          <div className="flex justify-between text-white ">
            <button
              onClick={saveNote}
              className="bg-indigo-600 px-5 py-2 rounded-xl "
            >
              Save note
            </button>
            <button onClick={clearNote} className="bg-indigo-600 px-5 py-2 rounded-xl ">
              Clear
            </button>
          </div>

          <h2 className="text-xl text-indigo-300 font-bold mt-6 mb-3">
            Saved text
          </h2>
          <div className="grid gap-3">
            {note.length > 0 ? (
              note.map((text, index) => (
                <div
                  key={index}
                  className="flex justify-between text-white bg-black/40  p-3 rounded-xl"
                >
                  <p className="text-gray-200 truncate w-3/4">{text}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => editNote(index)}
                      className="bg-yellow-500 px-3 py-1 rounded-xl"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-500 px-3 py-1 rounded-xl"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-white">No text yet</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default text;
