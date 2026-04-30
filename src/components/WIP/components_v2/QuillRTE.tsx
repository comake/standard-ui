import React from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

interface QuillRteProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
  readOnly?: boolean;
}

function QuillRte(props: QuillRteProps) {
  const { value, onChange, className, placeholder, readOnly } = props;

  const setValue = (value: string) => {
    onChange(value);
  };

  return (
    <ReactQuill
      placeholder={placeholder}
      theme="snow"
      className={className}
      readOnly={readOnly}
      modules={{
        toolbar: [
          [{ header: [1, 2, false] }, { font: [] }],
          ['bold', 'italic', 'underline', 'strike', 'blockquote'],
          [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }],
          ['link', 'video'],
          ['clean'],
        ],
      }}
      value={value}
      onChange={setValue}
    />
  );
}

export default QuillRte;
