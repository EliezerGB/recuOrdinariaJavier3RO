import React from "react";
import { pencil, trash2 } from "lucide-react";

const CommentCard = ({ Comment, onEdit, onDelete }) => {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="flex items-center justify-between text-xs text-gray-500 font-medium pb-2 border-b border-gray-100">
          <span className="rounded-md bg-gray-100 px-2 py-0.5 font-semibold text-gray-700">
            ID: #{Comment.id}
          </span>
          <span>usuario:#{Comment.userId}</span>
        </div>
        <h3 className="mt-3 text-base font-bold text-gray-900 capitalize line-clamp-2">
          {Comment - title}
        </h3>
        <p className="mt-2 text-sm text-gray-600 line-clamp-3 leading-relaxed"></p>
      </div>
      //botones de accion
      <div className="mt-5 flex items-center justify-end gap-2 border-t border-gray-100 pt-3">
        <button
          onClick={() => onEdit(Comment)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 pt-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
        >
          <Pencil className="h-3.5 w-3.5"></Pencil>
          <span>Editar</span>
        </button>
        <button
          onClick={() => onDelete(Comment.id)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
        >
          <Trash2 className="h-3.5 w-3.5"></Trash2>
          <span>Eliminar</span>
        </button>
      </div>
    </div>
  );
};
export default CommentCard;
