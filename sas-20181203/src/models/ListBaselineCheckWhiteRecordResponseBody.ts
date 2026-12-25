// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListBaselineCheckWhiteRecordResponseBodyListContainerItems extends $dara.Model {
  /**
   * @remarks
   * The names of the containers that are added to the whitelist for the current asset, separated by commas.
   * 
   * @example
   * "anythingllm,ChuanhuChat"
   */
  containerNames?: string;
  /**
   * @remarks
   * The UUID of the server.
   * 
   * @example
   * beeea5c2-1857-4b2b-a794-7d21eae*****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      containerNames: 'ContainerNames',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      containerNames: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListBaselineCheckWhiteRecordResponseBodyList extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * @example
   * 696
   */
  checkId?: number;
  /**
   * @remarks
   * The description of the check item.
   * 
   * @example
   * Config the Event Audit policys
   */
  checkItem?: string;
  /**
   * @remarks
   * The category of the check item.
   * 
   * @example
   * Security audit
   */
  checkType?: string;
  /**
   * @remarks
   * The display name of the check item type.
   * 
   * @example
   * Security audit
   */
  checkTypeDisName?: string;
  /**
   * @remarks
   * The list of names of containers that are added to the whitelist for the check item.
   */
  containerItems?: ListBaselineCheckWhiteRecordResponseBodyListContainerItems[];
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The reason for adding the target to the whitelist.
   * 
   * @example
   * Temporarily ignore
   */
  reason?: string;
  /**
   * @remarks
   * The ID of the whitelist record.
   * 
   * @example
   * 79412
   */
  recordId?: number;
  /**
   * @remarks
   * The data source. Valid values:
   * - **default**: server
   * - **agentless**: agentless
   * 
   * @example
   * agentless
   */
  source?: string;
  /**
   * @remarks
   * The target added to the whitelist.
   * 
   * @example
   * HOST_BASELINE_WHITE_LIST_21
   */
  target?: string;
  /**
   * @remarks
   * The type of the target to which the rule applies. Valid values:
   * 
   * - **all_instance**: all servers
   * - **instance**: specific servers
   * 
   * @example
   * instance
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      checkItem: 'CheckItem',
      checkType: 'CheckType',
      checkTypeDisName: 'CheckTypeDisName',
      containerItems: 'ContainerItems',
      lang: 'Lang',
      reason: 'Reason',
      recordId: 'RecordId',
      source: 'Source',
      target: 'Target',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      checkItem: 'string',
      checkType: 'string',
      checkTypeDisName: 'string',
      containerItems: { 'type': 'array', 'itemType': ListBaselineCheckWhiteRecordResponseBodyListContainerItems },
      lang: 'string',
      reason: 'string',
      recordId: 'number',
      source: 'string',
      target: 'string',
      targetType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.containerItems)) {
      $dara.Model.validateArray(this.containerItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListBaselineCheckWhiteRecordResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page for a paged query.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page returned for a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page for a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 45
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListBaselineCheckWhiteRecordResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of whitelist rules.
   */
  list?: ListBaselineCheckWhiteRecordResponseBodyList[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListBaselineCheckWhiteRecordResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request, which is generated by Alibaba Cloud and is used to troubleshoot issues.
   * 
   * @example
   * 9F4E6157-9600-5588-86B9-38F09067****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': ListBaselineCheckWhiteRecordResponseBodyList },
      pageInfo: ListBaselineCheckWhiteRecordResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

