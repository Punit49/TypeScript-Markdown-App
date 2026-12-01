import { Link, useNavigate, useOutletContext } from "react-router";
import type { Note } from "../../../../routes/AppRoutes";
import ReactMarkDown from "react-markdown"
import EditTagsModal from "../components/EditTagsModal";

type ViewNoteProps = {
  onDelete: (id: string) => void;
}

const ViewNote = ({onDelete}: ViewNoteProps) => {
  const note = useOutletContext<Note>();
  const navigate = useNavigate();

  const deleteNotes = (id: string) => {
    onDelete(id);
    return navigate(-1);
  }

  return (
    <div className="p-4 flex flex-col gap-4">
      <div className="flex justify-between items-center gap-3">
        <h1 className="text-2xl font-bold w-full">{note.title}</h1>
        <div className="flex justify-end gap-3 flex-wrap sm:flex-nowrap">
          <Link to={`/${note.id}/edit`}>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-sm">
              Edit
            </button>
          </Link>
          <button onClick={() => deleteNotes(note.id)} className="bg-red-500 text-white px-4 py-2 rounded-sm">Delete</button>
          <Link to={"/"}>
            <button className="bg-gray-600 text-white px-4 py-2 rounded-sm ">
              Back
            </button>
          </Link>
        </div>
      </div>
      <div className="flex gap-2 pb-2 border-b">
            {
                note.tags.length > 0 && 
                note.tags.map(tag => (
                    <div className="rounded-md bg-blue-600 px-2 py-1 text-white font-semibold"> 
                        {tag.label}
                    </div>
                ))
            }
        </div>
        <div className="prose">
          <ReactMarkDown>{note.markdown}</ReactMarkDown>
        </div>
    </div>
  );
};

export default ViewNote;
