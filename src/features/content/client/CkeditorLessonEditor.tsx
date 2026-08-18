"use client";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import { Bold, ClassicEditor, Essentials, Italic, Link, List, Paragraph, Undo } from "ckeditor5";
import "ckeditor5/ckeditor5.css";

type CkeditorLessonEditorProps = { initialData: string; onChange: (html: string) => void };

export default function CkeditorLessonEditor({ initialData, onChange }: CkeditorLessonEditorProps) {
  return (
    <CKEditor
      config={{
        licenseKey: process.env.NEXT_PUBLIC_CKEDITOR_LICENSE_KEY ?? "GPL",
        plugins: [Essentials, Paragraph, Bold, Italic, Link, List, Undo],
        toolbar: ["undo", "redo", "|", "bold", "italic", "link", "bulletedList", "numberedList"],
      }}
      data={initialData}
      editor={ClassicEditor}
      onChange={(_, editor) => onChange(editor.getData())}
    />
  );
}
