// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSiteMonitorsRequestTags extends $dara.Model {
  /**
   * @remarks
   * The key of the resource tag used for filtering.
   * 
   * @example
   * team
   */
  key?: string;
  /**
   * @remarks
   * The value of the resource tag used for filtering, paired with the key of the same tag.
   * 
   * @example
   * a
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSiteMonitorsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of tasks to return on a single page. If this parameter is omitted or set to 0, the value 10 is used. If the value exceeds 200, the value 200 is used.
   * 
   * @example
   * 1
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Omit this parameter for the first query. To query subsequent pages, keep the filter conditions and page size unchanged, and pass the nextToken value returned in the previous response as is.
   * 
   * @example
   * AQIDBAUGBwgJCgsMDQ4PEA
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aek2example1234
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The resource tags.
   */
  tags?: ListSiteMonitorsRequestTags[];
  /**
   * @remarks
   * The ID of the site monitoring task used for filtering. You can use the value from siteMonitors[].taskId in the response. Resource pagination supports only one task ID at a time.
   * 
   * @example
   * b6e69c04-8034-4cec-8c57-74dbf437f045
   */
  taskId?: string;
  /**
   * @remarks
   * The JSON object string used to filter tasks by label. The keys of the object are label names, and the values are label values.
   * 
   * @example
   * {"workspace":"demo"}
   */
  taskLabels?: string;
  /**
   * @remarks
   * Filters tasks by running status. A value of 1 indicates that the task is running.
   * 
   * @example
   * 1
   */
  taskState?: number;
  /**
   * @remarks
   * The type of the probe task used for filtering, such as HTTP, PING, or DNS.
   * 
   * @example
   * HTTP
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      resourceGroupId: 'resourceGroupId',
      tags: 'tags',
      taskId: 'taskId',
      taskLabels: 'taskLabels',
      taskState: 'taskState',
      taskType: 'taskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      resourceGroupId: 'string',
      tags: { 'type': 'array', 'itemType': ListSiteMonitorsRequestTags },
      taskId: 'string',
      taskLabels: 'string',
      taskState: 'number',
      taskType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

