import React from 'react'
import type { Tag } from '../../../../routes/AppRoutes';

type EditTagProps = {
    availableTags: Tag[];
    handleToggle: () => void;
    handleUpdateTag: (id: string, label: string) => void;
    handleDeleteTag: (id: string) => void
}

const EditTagsModal = ({availableTags, handleUpdateTag, handleToggle, handleDeleteTag}: EditTagProps) => {
  return (
    <div className="w-full h-full flex justify-center items-center bg-black/30 absolute inset-0">
      <div className="p-7 rounded-2xl bg-white min-w-md w-[60%] flex flex-col gap-4">
        <h1 className="text-3xl font-semibold pb-3 border-b">Edit Tags</h1>
        <div className="w-full flex flex-col gap-2">
            {
                availableTags?.length > 0 && 
                availableTags.map(tag => (
                    <div className=" flex gap-4 items-start justify-between">
                        <input onChange={(e) => handleUpdateTag(tag.id, e.target.value)} className="border border-gray-400 rounded w-full p-2" type="text" value={tag.label} />
                        
                        <button onClick={() => handleDeleteTag(tag.id)} className="text-4xl border px-2 rounded-lg text-red-500">&times;</button>
                    </div>
                ))
            }
        </div>
        <button onClick={() => handleToggle()} className="bg-blue-600 text-white px-4 py-3 text-lg font-medium rounded-lg self-end outline-0 cursor-pointer">Close</button>
      </div>
    </div>
  )
}

export default EditTagsModal
