// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPeriodicTasksRequest extends $dara.Model {
  marker?: string;
  maxItem?: number;
  order?: boolean;
  schema?: string;
  sortField?: string;
  status?: string;
  taskNamePrefix?: string;
  static names(): { [key: string]: string } {
    return {
      marker: 'marker',
      maxItem: 'maxItem',
      order: 'order',
      schema: 'schema',
      sortField: 'sortField',
      status: 'status',
      taskNamePrefix: 'taskNamePrefix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      marker: 'string',
      maxItem: 'number',
      order: 'boolean',
      schema: 'string',
      sortField: 'string',
      status: 'string',
      taskNamePrefix: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

