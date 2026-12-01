import { Controller } from "react-hook-form";
import { Link } from "react-router";
import ReactSelect from "react-select";
import type { Note, Tag } from "../routes/AppRoutes";
import { useMemo, useState } from "react";
import NoteCard from "../features/notes/ui/components/NoteCard";
import EditTagsModal from "../features/notes/ui/components/EditTagsModal";

type NoteProps = {
  availableTags: Tag[];
  notes: SimplefiedNotes[];
  handleToggle: () => void;
  handleDeleteTag: (id: string) => void;
  handleUpdateTag: (id: string, label: string) => void;
  editModalIsOpen: boolean;
};

type SimplefiedNotes = {
  id: string;
  title: string;
  tags: Tag[];
};

const HomePage = ({ availableTags, notes, handleDeleteTag, handleToggle, handleUpdateTag, editModalIsOpen }: NoteProps) => {
  const [myTags, setMyTags] = useState<Tag[]>([]);
  const [title, setTitle] = useState<string>("");

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      return (
        (title === " " ||
          note.title.toLowerCase().includes(title.toLowerCase())) &&
        (myTags.length === 0 ||
          myTags.every((tag) =>
            note.tags.some((noteTag) => noteTag.id === tag.id),
          ))
      );
    });
  }, [title, myTags, notes]);

  return (
    <div>
      <div className="p-3 flex flex-col gap-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Notes</h1>
          <div className="flex justify-between gap-3 flex-wrap">
            <Link to={"/notes/new"}>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-sm">
                Create
              </button>
            </Link>
            <button onClick={handleToggle} className="bg-gray-600 text-white px-4 py-2 rounded-sm ">
              Edit Tags
            </button>
          </div>
        </div>

        <div className="flex gap-10 flex-wrap md:flex-nowrap">
          <div className="w-full">
            <label htmlFor="title" className="text-2xl block mb-2">
              Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              id="title"
              className="p-1 outline w-full"
              type="text"
              placeholder="Search your notes"
            />
          </div>

          <div className="w-full">
            <label htmlFor="tags" className="text-2xl block mb-2">
              Tags
            </label>
            <ReactSelect
              value={myTags.map((tag) => {
                return {
                  label: tag.label,
                  value: tag.id,
                };
              })}
              options={availableTags.map((tag) => ({
                label: tag.label,
                value: tag.id,
              }))}
              onChange={(tags) => {
                setMyTags(
                  tags.map((tag) => {
                    return {
                      label: tag.label,
                      id: tag.value,
                    };
                  }),
                );
              }}
              inputId="tags"
              className="w-full"
              isClearable
              isMulti
            />
          </div>
        </div>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredNotes.map((note) => (
            <Link to={`/${note.id}`} key={note.id}>
              <NoteCard id={note.id} title={note.title} tags={note.tags} />
            </Link>
          ))}
        </div>
      </div>

        {
          editModalIsOpen && <EditTagsModal handleUpdateTag={handleUpdateTag} handleToggle={handleToggle} handleDeleteTag={handleDeleteTag} availableTags={availableTags} />
        }
    </div>
  );
};

export default HomePage;
