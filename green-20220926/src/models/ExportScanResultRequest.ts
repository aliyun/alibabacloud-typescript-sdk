// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExportScanResultRequest extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The end time of the query. Specify the time in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2024-03-11 10:00:00
   */
  endDate?: string;
  /**
   * @remarks
   * The export mode.
   * 
   * @example
   * async
   */
  exportMode?: string;
  /**
   * @remarks
   * The export name.
   * 
   * @example
   * Model Protection-2026-12-09 00:00:00 to 2026-12-15 23:59:59
   */
  exportName?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The query content.
   * 
   * @example
   * {"RequestId":"D83A46FF-9EA6-1477-A0C3-C8FD57C6F572"}
   */
  query?: { [key: string]: string };
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The resource type.
   * 
   * @example
   * text
   */
  resourceType?: string;
  /**
   * @remarks
   * The export scenario.
   * 
   * @example
   * SCAN_RESULT_EXPORT_MODEL_PROTECTION
   */
  scene?: string;
  /**
   * @remarks
   * The sort field.
   * 
   * @example
   * {"RequestTime":"desc"}
   */
  sort?: { [key: string]: string };
  /**
   * @remarks
   * The start time of the query. Specify the time in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2024-03-10 10:00:00
   */
  startDate?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      endDate: 'EndDate',
      exportMode: 'ExportMode',
      exportName: 'ExportName',
      pageSize: 'PageSize',
      query: 'Query',
      regionId: 'RegionId',
      resourceType: 'ResourceType',
      scene: 'Scene',
      sort: 'Sort',
      startDate: 'StartDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      endDate: 'string',
      exportMode: 'string',
      exportName: 'string',
      pageSize: 'number',
      query: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      regionId: 'string',
      resourceType: 'string',
      scene: 'string',
      sort: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      startDate: 'string',
    };
  }

  validate() {
    if(this.query) {
      $dara.Model.validateMap(this.query);
    }
    if(this.sort) {
      $dara.Model.validateMap(this.sort);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

