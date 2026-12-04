// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPeriodicTaskJobsRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  endTime?: number;
  marker?: string;
  maxItem?: number;
  order?: boolean;
  schema?: string;
  sortField?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  startTime?: number;
  status?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'endTime',
      marker: 'marker',
      maxItem: 'maxItem',
      order: 'order',
      schema: 'schema',
      sortField: 'sortField',
      startTime: 'startTime',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      marker: 'string',
      maxItem: 'number',
      order: 'boolean',
      schema: 'string',
      sortField: 'string',
      startTime: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

