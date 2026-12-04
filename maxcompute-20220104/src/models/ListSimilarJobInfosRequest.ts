// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSimilarJobInfosRequest extends $dara.Model {
  ascOrder?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  from?: number;
  id?: string;
  instanceId?: string;
  orderColumn?: string;
  pageNumber?: number;
  pageSize?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  to?: number;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      ascOrder: 'ascOrder',
      from: 'from',
      id: 'id',
      instanceId: 'instanceId',
      orderColumn: 'orderColumn',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      to: 'to',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ascOrder: 'boolean',
      from: 'number',
      id: 'string',
      instanceId: 'string',
      orderColumn: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      to: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

