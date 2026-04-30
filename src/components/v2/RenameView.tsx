'use client';

import React, { useCallback, useState } from 'react';
import Button from '../Button';
import TextInput from '../TextInput';

export interface RenameViewProps {
  id: string;
  name: string;
  onRename: (id: string, newName: string) => Promise<void>;
}

function RenameView({ id, name, onRename }: RenameViewProps) {
  const [value, setValue] = useState<string>(name);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.currentTarget.value);
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      try {
        setIsSubmitting(true);
        const formValues = Object.fromEntries(new FormData(e.currentTarget).entries());
        await onRename(id, formValues.name as string);
      } finally {
        setIsSubmitting(false);
      }
    },
    [id, onRename]
  );

  return (
    <form
      className="flex gap-2 px-system-horizontal-spacers-s py-system-vertical-spacing-s bg-base"
      onSubmit={handleSubmit}
    >
      <TextInput
        disabled={isSubmitting}
        onChange={handleChange}
        value={value}
        inputProps={{ name: 'name', autoFocus: true }}
      />
      <Button
        startIcon={isSubmitting ? 'progress' : 'check'}
        disabled={isSubmitting}
        startIconClass="w-4 h-4"
      />
    </form>
  );
}

export default RenameView;
