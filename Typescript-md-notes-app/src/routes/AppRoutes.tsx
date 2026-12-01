import {
  createBrowserRouter,
  redirect,
  RouterProvider,
  useNavigate,
} from "react-router";
import HomePage from "../shared/HomePage";
import ViewNote from "../features/notes/ui/pages/ViewNote";
import CreateNote from "../features/notes/ui/pages/CreateNote";
import useLocalStorage from "../features/notes/hooks/useLocalStorage";
import { useMemo, useState } from "react";
import { v4 as uuidV4 } from "uuid";
import NotesLayout from "../features/notes/ui/components/NotesLayout";
import EditNote from "../features/notes/ui/pages/EditNote";

export type Note = {
  id: string;
} & NoteData;

export type NoteData = {
  title: string;
  markdown: string;
  tags: Tag[];
};

export type Tag = {
  id: string;
  label: string;
};

export type RawNote = {
  id: string;
} & RawNoteData;

export type RawNoteData = {
  title: string;
  markdown: string;
  tagIds: string[];
};

const AppRoutes = () => {
  const [notes, setNotes] = useLocalStorage<RawNote[]>("NOTES", []);
  const [tags, setTags] = useLocalStorage<Tag[]>("TAGS", []);
  const [editModalIsOpen, setEditModalIsOpen] = useState(false);

  // Combine notes with tags and caches it
  const notesWithTags = useMemo(() => {
    return notes.map((note) => {
      return {
        ...note,
        tags: tags.filter((tag) => note.tagIds.includes(tag.id)),
      };
    });
  }, [notes, tags]);

  const createNote = ({ tags, ...data }: NoteData) => {
    console.log(data, tags);
    setNotes((prevNotes) => {
      return [
        ...prevNotes,
        { ...data, id: uuidV4(), tagIds: tags.map((tag) => tag.id) },
      ];
    });
  };

  const updateNotes = (id: string, { tags, ...data }: NoteData) => {
    setNotes((prevNotes) => {
      return prevNotes.map((note) => {
        if (note.id === id) {
          return { ...note, ...data, tagIds: tags.map((tag) => tag.id) };
        } else {
          return note;
        }
      });
    });
  };

  const deleteNotes = (id: string) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  const onAddtag = (tag: Tag) => {
    setTags((prev) => [...prev, tag]);
  };

  const handleToggle = () => {
    setEditModalIsOpen((prev) => !prev);
  };

  const handleDeleteTag = (id: string) => {
    setTags((prev) => prev.filter((tag) => tag.id !== id));
  };

  const handleUpdateTag = (id: string, label: string) => {
    console.log("Red label", label);
    setTags(prev => {
        return prev.map(tag => {
            if(tag.id === id){
                return {...tag, label};
            } else {
                return tag;
            }
        })
    })
  }

  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage editModalIsOpen={editModalIsOpen} handleDeleteTag={handleDeleteTag} handleToggle={handleToggle} handleUpdateTag={handleUpdateTag} notes={notesWithTags} availableTags={tags} />,
    },
    {
      path: "/:id",
      element: <NotesLayout notes={notesWithTags} />,
      children: [
        {
          path: "",
          element: <ViewNote onDelete={deleteNotes} />,
        },
        {
          path: "edit",
          element: (
            <EditNote
              onSubmit={updateNotes}
              onAddTag={onAddtag}
              availableTags={tags}
            />
          ),
        },
      ],
    },
    {
      path: "/notes/new",
      element: (
        <CreateNote
          onSubmit={createNote}
          onAddTag={onAddtag}
          availableTags={tags}
        />
      ),
    },
    {
      path: "*",
      loader: () => redirect("/"),
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
