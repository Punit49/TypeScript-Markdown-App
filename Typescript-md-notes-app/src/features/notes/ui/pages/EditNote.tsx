import { useOutletContext } from "react-router";
import type { Note, NoteData, Tag } from "../../../../routes/AppRoutes";
import Form from "../components/Form";

type EditProps = {
  onSubmit: (id: string, data: NoteData) => void;
  onAddTag: (tag: Tag) => void;
  availableTags: Tag[];
}

const EditNote = ({onSubmit, onAddTag, availableTags}: EditProps) => {
    const note = useOutletContext<Note>();
    
    const defaultValues = {
        title: note.title, 
        markdown: note.markdown,
        tags: note.tags
    }

    return (
        <div className="p-8">
        <h1 className="text-4xl font-bold mb-4">Edit Note</h1>
        <Form onSubmit={data => onSubmit(note.id, data)} onAddTag={onAddTag} availableTags={availableTags} defaultValues={defaultValues}  />
        </div>
    )
}

export default EditNote
