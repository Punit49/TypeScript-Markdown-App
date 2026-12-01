import React from 'react'
import type { NoteData, RawNoteData, Tag } from '../../../../routes/AppRoutes';

type SimplefiedNotes = {
    id: string, 
    title: string, 
    tags: Tag[]
}

const NoteCard = ({id, title, tags}: SimplefiedNotes) => {
    return (
    <div className="card flex flex-col items-center gap-2 justify-center p-4 rounded-sm border border-gray-300">
        <h1 className="text-lg">{title}</h1>
        <div className="flex gap-2">
            {
                tags.length > 0 && 
                tags.map(tag => (
                    <div className="rounded-md bg-blue-600 px-2 py-1 text-white font-semibold"> 
                        {tag.label}
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default NoteCard
