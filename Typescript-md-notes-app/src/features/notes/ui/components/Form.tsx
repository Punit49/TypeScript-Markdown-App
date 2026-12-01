import { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router";
import CreatableSelect from "react-select/creatable";
import type { NoteData, Tag } from "../../../../routes/AppRoutes";
import { v4 as uuidV4 } from "uuid"

type FormDataProps = {
  onSubmit: (data: NoteData) => void;
  onAddTag: (tag: Tag) => void;
  availableTags: Tag[];
  defaultValues?: Partial<NoteData>;
}

type FormData = {
  title: string;
  markdown: string;
  tags: {
      value: string, label: string
  }[];
}

const Form = ({onSubmit, onAddTag, availableTags, defaultValues}: FormDataProps) => {
  const navigate = useNavigate();
  const [myTags, setMyTags] = useState<Tag[]>(defaultValues?.tags ?? []);

  function handleFormSubmit(data: FormData){
    console.log(data);
    onSubmit({
      title: data.title, 
      markdown: data.markdown,
      tags: myTags
    });
    return navigate(-1);
  }

  const {
    register,
    formState: { errors },
    reset,
    handleSubmit,
    control
  } = useForm<FormData>({ mode: "onTouched", defaultValues: {
    title: "", markdown: "", tags: [], ...defaultValues
  } });

  return (
    <div className="w-full flex flex-col gap-5">
      <form action="" onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="flex gap-10 flex-wrap md:flex-nowrap">
          <div className="w-full">
            <label htmlFor="title" className="text-2xl block mb-2">
              Title
            </label>
            <input
              {...register("title", {
                required: "Title is Required",
              })}
              id="title"
              className="p-1 outline w-full"
              type="text"
              placeholder="What's in your mind today"
            />
            {errors.title && (
              <p className="text-red-500">{errors.title.message}</p>
            )}
          </div>

          <div className="w-full">
            <label htmlFor="tags" className="text-2xl block mb-2">
              Tags
            </label>
            <Controller 
                name="tags" 
                control={control} 
                rules={{validate: v => (v && v.length > 0) || "Pick At least one tag"}} 
                render={({field, fieldState: {error}}) => (
                    <>
                        <CreatableSelect
                        value={myTags.map(tag => {
                          return {
                            label: tag.label, value: tag.id
                          }
                        })}
                        onChange={tags => {
                          field.onChange(tags);
                          setMyTags(tags.map(tag => {
                            return {
                              label: tag.label, id: tag.value
                            }
                          }))
                        }}
                        options={availableTags.map(tag => ({
                          label: tag.label,
                          value: tag.id
                        }))}
                        onCreateOption={label => {
                          const newTag = { id: uuidV4(), label };
                          onAddTag(newTag);
                          const updated = [...myTags, newTag];
                          setMyTags(updated);
                          field.onChange(updated.map(t => ({ value: t.id, label: t.label })));
                        }}
                        inputId="tags"
                        className="w-full"
                        isClearable
                        isMulti
                          />
                        {error && <p className="text-red-500">{error.message}</p> }
                    </>
                )}
            />
          </div>
        </div>

        <div className="w-full">
          <label htmlFor="markdown" className="text-2xl block mb-2">
            Body
          </label>
          <textarea
            id="markdown"
            {...register("markdown", {
              required: "Body is Required",
            })}
            className="outline w-full p-2"
            rows={15}
          />
          {errors.markdown && <p className="text-red-500">{errors.markdown.message}</p>}
        </div>

        <div className="flex gap-3">
          <button
            className="p-2 px-4 text-white text-lg cursor-pointer bg-blue-600 rounded-sm"
            type="submit"
          >
            Submit
          </button>
          <button
            type="button"
            className="p-2 px-4 outline text-lg cursor-pointer rounded-sm"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;
