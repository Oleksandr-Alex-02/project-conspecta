// "use client"
// // app/notes/page.tsx

// // 1. Імпортуємо функцію
// import { getNotes, Note } from "@/lib/api";
// import NoteList from "@/components/NoteList/NoteList";
// import { useState } from "react";

// // 2. Робимо фукнцію асинхронною
// const Notes = () => {
//     const [notes, setNotes] = useState<Note[]>([]);

//     // 3. Виконуємо запит
//     const hendleClick = async () => {
//         const respons = await getNotes();
//         if (respons.notes) {
//             setNotes(respons.notes);
//         }
//         console.log("notes", respons);
//     };


//     return (
//         <section>
//             <h1>Notes List</h1>
//             <button onClick={hendleClick}>Get my notes</button>
//             {notes.length > 0 && <NoteList notes={notes} />}
//         </section>
//     );
// }

// export default Notes;


// app/notes/page.tsx

import NoteList from "@/components/NoteList/NoteList";
import { getNotes } from "@/lib/api";

const Notes = async () => {
    const response = await getNotes();

    return (
        <section>
            <h1>Notes List</h1>
            {response?.notes?.length > 0 && <NoteList notes={response.notes} />}
        </section>
    );
}

export default Notes;
