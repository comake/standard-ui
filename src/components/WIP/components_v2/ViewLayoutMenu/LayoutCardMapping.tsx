import useStandardSdk from '@/lib/hooks/useStandardSdk';
import { useAppSelector } from '@/lib/stores/Hooks';
import { defaultNounPropertiesState } from '@/lib/stores/reducers/nounPropertiesReducer';
import { Query } from '@/lib/Types';
import { Entity } from '@comake/standard-sdk-js';
import React, { useEffect, useState } from 'react';
import { pageToOffset } from '@/lib/Util';
import { queryToFindAllParams } from '@/features/QueryBuilder/Utils';
import DefaultListCard from '@/features/DataView/ListView/DefaultListCard';

interface LayoutCardMappingProps {
  query: Query;
}

const LIMIT = 5;
function LayoutCardMapping(props: LayoutCardMappingProps) {
  const { query } = props;
  const type = query.type;
  const { properties } = useAppSelector((state) =>
    type && type in state.propertiesByNoun
      ? state.propertiesByNoun[type]
      : defaultNounPropertiesState
  );
  const [entities, setEntities] = useState<Entity[]>([]);
  const standardSdk = useStandardSdk();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [propState, setPropState] = useState<any>({
    title: '',
    description: '',
  });

  useEffect(() => {
    if (!standardSdk) return;
    const fetchEntities = async () => {
      const findAllParams = queryToFindAllParams(query, properties);
      const response = await standardSdk.skds.findAll({
        ...findAllParams,
        offset: pageToOffset(1, LIMIT),
        limit: LIMIT,
        skipCompaction: true,
      } as any);
      setEntities(response.data?.entities as Entity[]);
    };

    fetchEntities();
  }, [query, standardSdk, properties]);

  console.log('entities', entities, properties, propState);

  //   const randomEntity = entities?.[0];

  return (
    <div className="p-system-vertical-spacing-m">
      <form onSubmit={(e) => e.preventDefault()}></form>
      <div>
        <DefaultListCard {...propState} />
      </div>
      <div>
        {entities.map((entity) => (
          <div key={entity['@id']}>{entity['@id']}</div>
        ))}
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const CardMap = {
  default: DefaultListCard,
};

export default LayoutCardMapping;
