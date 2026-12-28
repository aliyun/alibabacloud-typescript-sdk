// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSiteMonitorsResponseBodySiteMonitorsTags extends $dara.Model {
  /**
   * @remarks
   * The key of the resource tag.
   * 
   * @example
   * team
   */
  key?: string;
  /**
   * @remarks
   * The value of the resource tag, paired with the key of the same tag.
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

export class ListSiteMonitorsResponseBodySiteMonitors extends $dara.Model {
  /**
   * @remarks
   * The address of the monitored object for the node. The address format varies depending on the probe task type.
   * 
   * @example
   * https://example.com/health
   */
  address?: string;
  /**
   * @remarks
   * The type of the detection point group that executes the probe. A value of PC indicates a PC detection point group.
   * 
   * @example
   * PC
   */
  agentGroup?: string;
  /**
   * @remarks
   * The time when the site monitoring task was created, returned as a datetime string.
   * 
   * @example
   * 2026-11-15 09:30:00
   */
  createTime?: string;
  /**
   * @remarks
   * The interval for scheduled probing. The interval is measured in minutes for minute-level tasks and in milliseconds for millisecond-level tasks. A value of 0 indicates a one-time probe.
   * 
   * @example
   * 1
   */
  interval?: number;
  /**
   * @remarks
   * The probe task configuration, returned as a JSON string. The configuration content varies depending on the task type. For example, HTTP probes can include the request method and timeout period.
   * 
   * @example
   * {"diagnosis_ping":false,"http_method":"get","ip_network":"v4","diagnosis_mtr":false,"assertions":[{"type":"response_time","operator":"lessThan","target":5000}],"time_out":60000}
   */
  option?: string;
  /**
   * @remarks
   * The region of the resource.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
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
  tags?: ListSiteMonitorsResponseBodySiteMonitorsTags[];
  /**
   * @remarks
   * The ID of the site monitoring task, which can be used as a filter value for the taskId request parameter.
   * 
   * @example
   * b6e69c04-8034-4cec-8c57-74dbf437f045
   */
  taskId?: string;
  /**
   * @remarks
   * The name of the site monitoring task.
   * 
   * @example
   * health-check
   */
  taskName?: string;
  /**
   * @remarks
   * The running status of the site monitoring task. A value of 1 indicates that the task is running.
   * 
   * @example
   * 1
   */
  taskState?: number;
  /**
   * @remarks
   * The probe type of the site monitoring task, such as HTTP, PING, or DNS.
   * 
   * @example
   * HTTP
   */
  taskType?: string;
  /**
   * @remarks
   * The time when the site monitoring task record was updated, returned as a datetime string.
   * 
   * @example
   * 2026-11-16 10:45:00
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      agentGroup: 'agentGroup',
      createTime: 'createTime',
      interval: 'interval',
      option: 'option',
      regionId: 'regionId',
      resourceGroupId: 'resourceGroupId',
      tags: 'tags',
      taskId: 'taskId',
      taskName: 'taskName',
      taskState: 'taskState',
      taskType: 'taskType',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      agentGroup: 'string',
      createTime: 'string',
      interval: 'number',
      option: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      tags: { 'type': 'array', 'itemType': ListSiteMonitorsResponseBodySiteMonitorsTags },
      taskId: 'string',
      taskName: 'string',
      taskState: 'number',
      taskType: 'string',
      updateTime: 'string',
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

export class ListSiteMonitorsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries returned on a single page for this query.
   * 
   * @example
   * 1
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to query the next page. Pass this value as is to the nextToken parameter in the next request.
   * 
   * @example
   * AQIDBAUGBwgJCgsMDQ4PEA
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number in the paginated results, returned as a string. When filtering by resource group or resource tag, 1 is returned. To continue querying, use nextToken.
   * 
   * @example
   * 1
   */
  pageNumber?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to query call records and troubleshoot issues.
   * 
   * @example
   * F2691B24-5D17-4F88-9D37-7BA39E621F54
   */
  requestId?: string;
  /**
   * @remarks
   * The list of site monitoring tasks returned by this query.
   */
  siteMonitors?: ListSiteMonitorsResponseBodySiteMonitors[];
  /**
   * @remarks
   * The total number of tasks that meet the query conditions.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      pageNumber: 'pageNumber',
      requestId: 'requestId',
      siteMonitors: 'siteMonitors',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'string',
      requestId: 'string',
      siteMonitors: { 'type': 'array', 'itemType': ListSiteMonitorsResponseBodySiteMonitors },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.siteMonitors)) {
      $dara.Model.validateArray(this.siteMonitors);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

