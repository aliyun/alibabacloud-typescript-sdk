// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasApplicationsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the application group.
   * 
   * @example
   * open-iam
   */
  applicationName?: string;
  /**
   * @remarks
   * Specifies whether to exclude application groups that have IP tasks. When determining whether an IP task exists, the access mode and rule enabling status are not distinguished. Valid values:
   * - true: Exclude.
   * - false: Do not exclude.
   */
  excludeHasIpTask?: boolean;
  /**
   * @remarks
   * A compatibility parameter. Specifying this parameter does not affect pagination or the number of returned entries. Pagination is controlled by PageNumber and PageSize.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * A compatibility parameter. This parameter does not take effect.
   * 
   * @example
   * null
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of application groups to return on each page. Valid values: 1 to 100. Default value: 10.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The protection pattern. Valid values:
   * - monitor: Monitoring.
   * - block: Blocking.
   * 
   * @example
   * block
   */
  protectionMode?: string;
  /**
   * @remarks
   * The protection status. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * false
   */
  protectionSwitch?: boolean;
  /**
   * @remarks
   * The application language.
   * 
   * @example
   * php
   */
  raspType?: string;
  /**
   * @remarks
   * The sort field. Valid values:
   * - authorizedProcess: The number of authorized processes.
   * - accessedProcess: The number of accessed processes.
   * - attackCount: The attack statistics.
   * 
   * The number of processes is counted based on active instances. The attack statistics indicate the number of alerts in the last 30 days. If this parameter is not specified, the application groups are sorted in descending order of creation time, with the most recently created application groups displayed first. If a sort field is specified, a maximum of 10,000 matched application groups are sorted and paginated.
   * 
   * @example
   * attackCount
   */
  sortField?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * - asc: Ascending order.
   * - desc: Descending order.
   * 
   * Default value: desc.
   * 
   * @example
   * desc
   */
  sortOrder?: string;
  static names(): { [key: string]: string } {
    return {
      applicationName: 'ApplicationName',
      excludeHasIpTask: 'ExcludeHasIpTask',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      protectionMode: 'ProtectionMode',
      protectionSwitch: 'ProtectionSwitch',
      raspType: 'RaspType',
      sortField: 'SortField',
      sortOrder: 'SortOrder',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationName: 'string',
      excludeHasIpTask: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      protectionMode: 'string',
      protectionSwitch: 'boolean',
      raspType: 'string',
      sortField: 'string',
      sortOrder: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

