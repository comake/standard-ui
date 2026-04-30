'use client';
import { useRef, useEffect, useMemo } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { EditorState } from '@codemirror/state';
import { json, jsonParseLinter } from '@codemirror/lang-json';
import { githubLight } from '@uiw/codemirror-theme-github';
import { linter, lintGutter } from '@codemirror/lint';
import { SectionHeader } from './SectionHeader';
import { Button } from 'standard-ui';

export type CodeEditorProps = {
  code?: string;
  locked?: boolean;
  classes?: string;
  onChange?: (doc: string) => void;
  hideLineNumbers?: boolean;
  alwaysShowFolds?: boolean;
  constrainHeight?: boolean;
  headerProps?: CodeEditorHeaderProps;
  onKeyDown?: (e: KeyboardEvent, state: EditorState | undefined) => boolean;
};

interface CodeEditorHeaderProps {
  label: string;
  handleSave: (updatedData: string) => void;
}

function CodeEditor({
  code,
  onChange,
  locked = false,
  classes,
  hideLineNumbers,
  alwaysShowFolds,
  constrainHeight,
  headerProps,
  onKeyDown,
}: CodeEditorProps) {
  // const { theme } = useContext(ThemeContext);
  const editorRef = useRef<EditorView>();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (containerRef.current && !editorRef.current) {
      editorRef.current = new EditorView({
        state: EditorState.create({
          doc: code ?? '',
          extensions: [
            githubLight,
            basicSetup,
            json(),
            linter(jsonParseLinter()),
            lintGutter(),
            EditorView.updateListener.of((v) => {
              if (v.docChanged && onChange) {
                onChange(editorRef.current!.state.doc.toString());
              }
            }),
            EditorView.theme({
              '&': { height: constrainHeight ? '100%' : 'auto' },
              '&.cm-editor.cm-focused': { outline: 'none' },
              '.cm-scroller': { overflow: 'auto' },
              '.cm-gutters': {
                border: 'none',
                background: 'none',
                paddingLeft: hideLineNumbers ? '5px' : '',
              },
              '.cm-gutter.cm-lineNumbers': hideLineNumbers
                ? { display: 'none !important' }
                : {},
              '.cm-gutterElement span[title="Fold line"]': alwaysShowFolds
                ? {}
                : { visibility: 'hidden' },
              '.cm-gutters:hover .cm-gutterElement span[title="Fold line"]': {
                visibility: 'visible',
              },
              '.cm-gutterElement span[title="Unfold line"]': { fontSize: '19px' },
              '.cm-content': { paddingTop: '0px' },
              '.cm-foldGutter span': { top: '-3px', position: 'relative' },
              '.cm-gutter-lint': {
                position: 'absolute',
                left: '0px',
                top: '0px',
                width: '4px',
              },
              '.cm-gutter-lint .cm-activeLineGutter': {
                backgroundColor: 'transparent !important',
              },
              '.cm-gutter-lint .cm-gutterElement': { padding: '2px 0px' },
              '.cm-gutter-lint .cm-lint-marker-error': {
                content: 'none',
                width: '4px',
                height: '100%',
                backgroundColor: 'rgba(255, 0, 0, 0.5)',
              },
            }),
            EditorView.editable.of(!locked),
          ],
        }),
        parent: containerRef.current,
      });

      if (onKeyDown) {
        editorRef.current.contentDOM?.addEventListener('keydown', (event) =>
          onKeyDown(event, editorRef.current?.state)
        );
      }
      return () => {
        editorRef.current?.destroy();
        editorRef.current = undefined;
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    containerRef,
    editorRef,
    code,
    locked,
    hideLineNumbers,
    alwaysShowFolds,
    constrainHeight,
  ]);

  const handleSave = () => {
    if (headerProps) {
      headerProps.handleSave(editorRef.current?.state.doc.toString() ?? '');
    }
  };

  const Editor = useMemo(() => <div className={classes} ref={containerRef} />, [classes]);

  if (headerProps) {
    return (
      <div className="border rounded-lg overflow-clip">
        <SectionHeader
          type="title-with-actions"
          label={headerProps.label}
          rightAlignedChildren={
            <>
              <Button>Cancel</Button>
              <Button variant="primary" onClick={handleSave}>
                Save
              </Button>
            </>
          }
        />

        {Editor}
      </div>
    );
  }

  return <>{Editor}</>;
}

export default CodeEditor;
