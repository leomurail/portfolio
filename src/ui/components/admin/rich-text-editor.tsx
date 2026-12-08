"use client";

import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Code,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  FileCode,
  Minus,
  Link2,
  Unlink,
  ImagePlus,
  Undo2,
  Redo2,
} from "lucide-react";

interface RichTextEditorProps {
  name: string;
  initialValue?: string;
  placeholder?: string;
}

export function RichTextEditor({
  name,
  initialValue = "",
  placeholder = "Rédigez l'article du projet (contexte, architecture, défis techniques, résultats)...",
}: RichTextEditorProps) {
  const [htmlValue, setHtmlValue] = useState(initialValue);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [showImageInput, setShowImageInput] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: "noopener noreferrer",
        },
      }),
      Image.configure({
        HTMLAttributes: {
          loading: "lazy",
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content: initialValue,
    onUpdate: ({ editor: instance }) => {
      setHtmlValue(instance.getHTML());
    },
  });

  if (!editor) {
    return (
      <div className="min-h-[320px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm text-muted-foreground">
        Chargement de l&apos;éditeur...
        <input type="hidden" name={name} value={htmlValue} />
      </div>
    );
  }

  function applyLink() {
    if (!editor) return;
    const trimmed = linkUrl.trim();
    if (!trimmed) {
      editor.chain().focus().unsetLink().run();
    } else {
      editor.chain().focus().setLink({ href: trimmed }).run();
    }
    setLinkUrl("");
    setShowLinkInput(false);
  }

  function applyImage() {
    if (!editor) return;
    const trimmed = imageUrl.trim();
    if (trimmed) {
      editor
        .chain()
        .focus()
        .setImage({ src: trimmed, alt: imageAlt.trim() || "Aperçu du projet" })
        .run();
    }
    setImageUrl("");
    setImageAlt("");
    setShowImageInput(false);
  }

  const toolbarBtnClass = (active: boolean) =>
    `inline-flex items-center justify-center rounded px-2 py-1.5 text-xs font-medium transition-colors border ${
      active
        ? "bg-primary text-primary-foreground border-primary"
        : "bg-transparent text-foreground border-transparent hover:bg-accent"
    }`;

  return (
    <div className="rounded-md border border-input bg-transparent">
      <input type="hidden" name={name} value={htmlValue} />

      <div className="flex flex-wrap items-center gap-1 border-b border-border p-2">
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className={toolbarBtnClass(editor.isActive("heading", { level: 2 }))}
          title="Titre H2"
        >
          <Heading2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          className={toolbarBtnClass(editor.isActive("heading", { level: 3 }))}
          title="Sous-titre H3"
        >
          <Heading3 className="h-4 w-4" />
        </button>

        <span className="mx-1 h-5 w-px bg-border" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={toolbarBtnClass(editor.isActive("bold"))}
          title="Gras"
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={toolbarBtnClass(editor.isActive("italic"))}
          title="Italique"
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={toolbarBtnClass(editor.isActive("underline"))}
          title="Souligné"
        >
          <UnderlineIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleCode().run()}
          className={toolbarBtnClass(editor.isActive("code"))}
          title="Code inline"
        >
          <Code className="h-4 w-4" />
        </button>

        <span className="mx-1 h-5 w-px bg-border" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={toolbarBtnClass(editor.isActive("bulletList"))}
          title="Liste à puces"
        >
          <List className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={toolbarBtnClass(editor.isActive("orderedList"))}
          title="Liste numérotée"
        >
          <ListOrdered className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={toolbarBtnClass(editor.isActive("blockquote"))}
          title="Citation / Encadré"
        >
          <Quote className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={toolbarBtnClass(editor.isActive("codeBlock"))}
          title="Bloc de code"
        >
          <FileCode className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className={toolbarBtnClass(false)}
          title="Séparateur"
        >
          <Minus className="h-4 w-4" />
        </button>

        <span className="mx-1 h-5 w-px bg-border" />

        <button
          type="button"
          onClick={() => {
            setShowImageInput(false);
            setLinkUrl(editor.getAttributes("link").href ?? "");
            setShowLinkInput((prev) => !prev);
          }}
          className={toolbarBtnClass(editor.isActive("link") || showLinkInput)}
          title="Insérer un lien"
        >
          <Link2 className="h-4 w-4" />
        </button>
        {editor.isActive("link") && (
          <button
            type="button"
            onClick={() => editor.chain().focus().unsetLink().run()}
            className={toolbarBtnClass(false)}
            title="Supprimer le lien"
          >
            <Unlink className="h-4 w-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setShowLinkInput(false);
            setShowImageInput((prev) => !prev);
          }}
          className={toolbarBtnClass(showImageInput)}
          title="Insérer une image"
        >
          <ImagePlus className="h-4 w-4" />
        </button>

        <span className="mx-1 h-5 w-px bg-border" />

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className={`${toolbarBtnClass(false)} disabled:opacity-40`}
          title="Annuler"
        >
          <Undo2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className={`${toolbarBtnClass(false)} disabled:opacity-40`}
          title="Rétablir"
        >
          <Redo2 className="h-4 w-4" />
        </button>
      </div>

      {showLinkInput && (
        <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/30 p-2">
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://... ou /projects/..."
            className="flex-1 min-w-[220px] rounded-md border border-input bg-transparent px-2.5 py-1 text-sm"
          />
          <button
            type="button"
            onClick={applyLink}
            className="rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
          >
            Appliquer
          </button>
          <button
            type="button"
            onClick={() => setShowLinkInput(false)}
            className="rounded-md border border-input px-3 py-1 text-xs"
          >
            Annuler
          </button>
        </div>
      )}

      {showImageInput && (
        <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/30 p-2">
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="/img/projects/gallery/...webp ou https://..."
            className="flex-1 min-w-[220px] rounded-md border border-input bg-transparent px-2.5 py-1 text-sm"
          />
          <input
            type="text"
            value={imageAlt}
            onChange={(e) => setImageAlt(e.target.value)}
            placeholder="Texte alternatif (alt)"
            className="w-56 rounded-md border border-input bg-transparent px-2.5 py-1 text-sm"
          />
          <button
            type="button"
            onClick={applyImage}
            className="rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
          >
            Insérer
          </button>
          <button
            type="button"
            onClick={() => setShowImageInput(false)}
            className="rounded-md border border-input px-3 py-1 text-xs"
          >
            Annuler
          </button>
        </div>
      )}

      <EditorContent editor={editor} className="tiptap-editor p-4" />
    </div>
  );
}
