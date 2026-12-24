// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCheckInstanceResultRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * This parameter is required.
   * 
   * @example
   * 23
   */
  checkId?: number;
  /**
   * @remarks
   * The page number of the current page returned during paging for a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The instance ID of the check item.
   * 
   * @example
   * i-uf64w4q6p9jti5gl****
   */
  instanceIdKey?: string;
  /**
   * @remarks
   * The instance ID set of the cloud services to query.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The name of the instance for the check item.
   * 
   * @example
   * i-uf64w4q6p9jti5gl****
   */
  instanceNameKey?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page during paging for a paged query. Maximum value: 100.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * cn-qingdao
   */
  regionIdKey?: string;
  /**
   * @remarks
   * The ID of the member accounts in the folder of the resource directory. A member account is an Alibaba Cloud account. You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The sort types of the check items.
   */
  sortTypes?: string[];
  /**
   * @remarks
   * The statuses of the check items.
   */
  statuses?: string[];
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      currentPage: 'CurrentPage',
      instanceIdKey: 'InstanceIdKey',
      instanceIds: 'InstanceIds',
      instanceNameKey: 'InstanceNameKey',
      lang: 'Lang',
      pageSize: 'PageSize',
      regionIdKey: 'RegionIdKey',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sortTypes: 'SortTypes',
      statuses: 'Statuses',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      currentPage: 'number',
      instanceIdKey: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      instanceNameKey: 'string',
      lang: 'string',
      pageSize: 'number',
      regionIdKey: 'string',
      resourceDirectoryAccountId: 'number',
      sortTypes: { 'type': 'array', 'itemType': 'string' },
      statuses: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    if(Array.isArray(this.sortTypes)) {
      $dara.Model.validateArray(this.sortTypes);
    }
    if(Array.isArray(this.statuses)) {
      $dara.Model.validateArray(this.statuses);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

