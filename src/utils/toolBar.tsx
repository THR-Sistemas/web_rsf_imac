import React from 'react';
import { Quill } from 'react-quill';
import { IVariable, Variables } from './variables';
import { setToolbarAcordingToId } from './switchQuillToolbar';

interface Props {
  hasVariables?: boolean;
  quillId?: string;
}

const InsertVariable = () => {
  return (
    <>
      {Variables.map((variable: IVariable) => (
        <option key={variable.value} value={variable.value}>
          {variable.label}
        </option>
      ))}
    </>
  );
};

function insertCustomTags(
  this: {
    quill: any;
    undo: (this: {
      quill: any;
      undo: () => void;
      redo: (this: { undo: () => void; redo: () => void }) => void;
    }) => void;
    redo: (this: { quill: any; undo: () => void; redo: () => void }) => void;
    insertCustomTags: (args: any[]) => void;
  },
  args: any,
) {
  const value = args;

  const selection = this.quill.getSelection();
  if (selection && selection.length > 0) {
    // Delete the selected text
    this.quill.deleteText(selection.index, selection.length, 'user');
  }

  const cursorPosition = this.quill.getSelection().index;
  this.quill.insertText(cursorPosition, value);
  this.quill.setSelection(cursorPosition + value.length);
}

// handle them correctly
const CustomUndo = () => (
  <svg viewBox="0 0 18 18">
    <polygon className="ql-fill ql-stroke" points="6 10 4 12 2 10 6 10" />
    <path
      className="ql-stroke"
      d="M8.09,13.91A4.6,4.6,0,0,0,9,14,5,5,0,1,0,4,9"
    />
  </svg>
);

// Redo button icon component for Quill editor
const CustomRedo = () => (
  <svg viewBox="0 0 18 18">
    <polygon className="ql-fill ql-stroke" points="12 10 14 12 16 10 12 10" />
    <path
      className="ql-stroke"
      d="M9.91,13.91A4.6,4.6,0,0,1,9,14a5,5,0,1,1,5-5"
    />
  </svg>
);

// Undo and redo functions for Custom Toolbar
function undoChange(this: {
  quill: any;
  undo: () => void;
  redo: (this: { undo: () => void; redo: () => void }) => void;
}) {
  this.quill.history.undo();
}
function redoChange(this: { quill: any; undo: () => void; redo: () => void }) {
  this.quill.history.redo();
}

// Add sizes to whitelist and register them
const Size = Quill.import('formats/size');
Size.whitelist = ['extra-small', 'small', 'medium', 'large'];
Quill.register(Size, true);

// Add fonts to whitelist and register them
const Font = Quill.import('formats/font');
Font.whitelist = [
  'arial',
  'comic-sans',
  'courier-new',
  'georgia',
  'helvetica',
  'lucida',
];
Quill.register(Font, true);

// Modules object for setting up the Quill editor
export const modules = {
  toolbar: {
    container: '#toolbar',
    handlers: {
      undo: undoChange,
      redo: redoChange,
      insertCustomTags: insertCustomTags,
    },
  },
  history: {
    delay: 500,
    maxStack: 100,
    userOnly: true,
  },
};

export const licenseModules = {
  toolbar: {
    container: '#licenseToolbar',
    handlers: {
      undo: undoChange,
      redo: redoChange,
      insertCustomTags: insertCustomTags,
    },
  },
  history: {
    delay: 500,
    maxStack: 100,
    userOnly: true,
  },
};

export const publicationModelModules = {
  toolbar: {
    container: '#publicationModelToolbar',
    handlers: {
      undo: undoChange,
      redo: redoChange,
      insertCustomTags: insertCustomTags,
    },
  },
  history: {
    delay: 500,
    maxStack: 100,
    userOnly: true,
  },
};

export const termsModules = {
  toolbar: {
    container: '#termsToolbar',
    handlers: {
      undo: undoChange,
      redo: redoChange,
      insertCustomTags: insertCustomTags,
    },
  },
  history: {
    delay: 500,
    maxStack: 100,
    userOnly: true,
  },
};

export const endingTermsModules = {
  toolbar: {
    container: '#endingTermsToolbar',
    handlers: {
      undo: undoChange,
      redo: redoChange,
      insertCustomTags: insertCustomTags,
    },
  },
  history: {
    delay: 500,
    maxStack: 100,
    userOnly: true,
  },
};

// Formats objects for setting up the Quill editor
export const formats = [
  'header',
  'font',
  'size',
  'bold',
  'italic',
  'underline',
  'align',
  'strike',
  'blockquote',
  'list',
  'bullet',
  'indent',
];

// Quill Toolbar component
const QuillToolbar = ({ quillId, hasVariables }: Props) => (
  <div id={setToolbarAcordingToId(quillId!)}>
    {hasVariables && (
      <>
        <select className="ql-insertCustomTags">
          <InsertVariable />
        </select>
      </>
    )}

    <span className="ql-formats">
      <select className="ql-size" defaultValue="medium">
        <option value="extra-small">Size 1</option>
        <option value="small">Size 2</option>
        <option value="medium">Size 3</option>
        <option value="large">Size 4</option>
      </select>
      <select className="ql-header" defaultValue="3">
        <option value="1">Heading</option>
        <option value="2">Subheading</option>
        <option value="3">Normal</option>
      </select>
    </span>
    <span className="ql-formats">
      <button className="ql-bold" />
      <button className="ql-italic" />
      <button className="ql-underline" />
      <button className="ql-strike" />
    </span>
    <span className="ql-formats">
      <button className="ql-list" value="ordered" />
      <button className="ql-list" value="bullet" />
      <button className="ql-indent" value="-1" />
      <button className="ql-indent" value="+1" />
    </span>
    <span className="ql-formats">
      <button className="ql-blockquote" />
      <button className="ql-direction" />
    </span>
    <span className="ql-formats">
      <select className="ql-align" />
    </span>

    <span className="ql-formats">
      <button className="ql-clean" />
    </span>
    <span className="ql-formats">
      <button className="ql-undo">
        <CustomUndo />
      </button>
      <button className="ql-redo">
        <CustomRedo />
      </button>
    </span>
  </div>
);

export { QuillToolbar };
