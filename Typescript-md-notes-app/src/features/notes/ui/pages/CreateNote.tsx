import type { NoteData, Tag } from "../../../../routes/AppRoutes";
import Form from "../components/Form";

type NewNoteProps = {
  onSubmit: (data: NoteData) => void;
  onAddTag: (tag: Tag) => void;
  availableTags: Tag[];
}

const CreateNote = ({onSubmit, onAddTag, availableTags}: NewNoteProps) => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-4">New Note</h1>
      <Form onSubmit={onSubmit} onAddTag={onAddTag} availableTags={availableTags} />
    </div>
  )
}

export default CreateNote
