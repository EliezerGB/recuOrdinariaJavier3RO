import { useState,useEffect } from "react";

const emptyForm ={
    title: "",
    body:"",
    userId: 1
}

const CommentForm = ({initialData,onSubmit,onCancel,submiting}) =>{
    const[form,setForm] = useState(emptyForm)

    useEffect(()=>{
        if(initialData){
            setForm({
                id:initialData.id,
                title:initialData.title || "",
                body:initialData.body || "",
                userId: initialData.userId || "",
            })
        }else{
            setForm(emptyForm)
        }
    },[initialData])

    const handleChange = (e) => {
        const {name,value} = e.target
        setForm((prevForm)=>({
            ...prevForm,
            [name]:value
        }))
    }

    const handleSubmit = (e)=>{
        e.preventDefaukt()
        onSubmit({
            title: form.title.trim(),
            body: form.body.trim(),
            userId : Number(form.userId) || 1
        })
    }
    return (
        <div className="rounded-xl border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between broder-b border-gray-100 pb-4">
                <div>
                    <h2 className="text lg font-bold text-gray-900">
                        {initialData ? `Editar publicacion #${initialData.id}`:'crear nueva publicacion'}
                    </h2>
                    {initialData && (
                        <p className="text-xs text-gray-500 mt-0.5">
                            editando el registro con ID #{initialData.id}
                        </p>
                    )}
                </div>
                {onCancel && (
                    <button 
                        type = "button"
                        onClick={onCancel}
                        className="text-xs font-semibold text-gray-500 hover:text-gray-700"
                    >
                        X cerrar
                    </button>
                )}
            </div>
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {initialData &&(
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-600 tracking-wider">
                            Id del registro/publicacion
                        </label>
                        <input 
                            type="text"
                            value = {`#${initialData.id}`}
                            disabled
                            className="mt-1.5 w-32 rounded-lg border-gray-200 bg-gray-100 px-3.5 py-2 text-gray-700 cursor-not-allowed outline-none"
                        />
                    </div>
                )}
                <div>
                    <label className="block text-xs font-bold uppercase text-gray-600 tracking-wider">
                        titulo
                    </label>
                    <input 
                        name = "title"
                        value = {form.title}
                        onChange = {handleChange}
                        required
                        placeholder
                        className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-gray-900 placeholder-gray-400 outline-none transition focus:border.blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold uppercase text-gray-600 tracking-wider">
                    </label>

                    <textarea 
                    name="body"
                     value = {form.body}
                     onChange = {handleChange}
                     required
                     rows = {4}
                     placeholder = "escribe  el contenido aqui"
                     className="mt-1.5 w-full resize-none rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                     >

                     </textarea>
                </div>
                <div>
                    <label className="block text-xs font-bold uppercase text-gray-600 tracking-wider">
                        Id del usuario
                    </label>
                    <input 
                        name="userId"
                        type="Number"
                        min = "1"
                        value={form.userId}
                        onChange={handleChange}
                        required
                        className="mt-1.5 w-28 rounded-lg border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                     />
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                    {onCancel &&(
                        <Button
                            type="button"
                            onClick="{onCancel}"
                            className="rounded-lg border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 px-4 py-2 text-xs font-semiblod text-gray-700 hover:bg-gray-50"
                        >
                            cancelar
                        </Button>
                    )}

                    <button 
                    type="submit"
                    className="rounded-lg bg-blue-600 px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
                    
                    >
                    </button>
                </div>
            </form>
        </div>
    )
}
export default CommentForm