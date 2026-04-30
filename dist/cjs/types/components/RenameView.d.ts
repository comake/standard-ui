import React from 'react';
export interface RenameViewProps {
    id: string;
    name: string;
    onRename: (id: string, newName: string) => Promise<void>;
}
declare function RenameView({ id, name, onRename }: RenameViewProps): React.JSX.Element;
export default RenameView;
