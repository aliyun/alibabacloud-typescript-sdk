// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentImpactResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * 事件单号
   * 
   * This parameter is required.
   */
  incidentId?: string;
  /**
   * @remarks
   * 页码，从1开始
   * 
   * This parameter is required.
   */
  pageNumber?: number;
  /**
   * @remarks
   * 每页条数
   * 
   * This parameter is required.
   */
  pageSize?: number;
  /**
   * @remarks
   * 资源ID过滤
   */
  resourceId?: string;
  static names(): { [key: string]: string } {
    return {
      incidentId: 'IncidentId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      resourceId: 'ResourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      incidentId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      resourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

