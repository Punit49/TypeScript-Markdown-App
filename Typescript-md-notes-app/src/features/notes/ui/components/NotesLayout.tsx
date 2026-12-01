import { Navigate, Outlet, replace, useParams } from "react-router";
import type { Note } from "../../../../routes/AppRoutes";

type NotesLayoutProps = {
    notes: Note[]
}

const NotesLayout = ({notes}: NotesLayoutProps) => {
  const { id } = useParams();
  const note = notes.find(note => note.id === id);
  console.log(id);
  
  if(note == null){
    return <Navigate to="/" replace />
  }

  return <Outlet context={note} />
}

export default NotesLayout
