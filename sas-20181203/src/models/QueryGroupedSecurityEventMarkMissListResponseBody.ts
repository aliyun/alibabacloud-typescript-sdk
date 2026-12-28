// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryGroupedSecurityEventMarkMissListResponseBodyList extends $dara.Model {
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 31412647
   */
  aliUid?: number;
  /**
   * @remarks
   * The handling method. Valid values:
   * 
   * - **auto_add_white**: automatic whitelisting
   * - **defense_not_notification**: defense only without notification
   * 
   * @example
   * auto_add_white
   */
  disposalWay?: string;
  /**
   * @remarks
   * The name of the alert event (subtype).
   * 
   * @example
   * Login with unusual location
   */
  eventName?: string;
  /**
   * @remarks
   * The original name of the alert event (parent type).
   * 
   * @example
   * login_common_location
   */
  eventNameOriginal?: string;
  /**
   * @remarks
   * The alerting event type (child class).
   * 
   * @example
   * Unusual Logon
   */
  eventType?: string;
  /**
   * @remarks
   * The original alerting event type (parent type).
   * 
   * @example
   * Abnormal logon
   */
  eventTypeOriginal?: string;
  /**
   * @remarks
   * The whitelisted field.
   * 
   * @example
   * type
   */
  field?: string;
  /**
   * @remarks
   * The whitelisted value.
   * 
   * @example
   * root
   */
  fieldValue?: string;
  /**
   * @remarks
   * The alias of the whitelisted field.
   * 
   * @example
   * Logon Time
   */
  filedAliasName?: string;
  /**
   * @remarks
   * The operator. Valid values:
   * 
   * - **contains**: contains
   * - **notContains**: does not contain
   * - **strEqual**: equal to
   * - **strNotEqual**: not equal to
   * - **regex**: regular expression
   * 
   * @example
   * contains
   */
  operate?: string;
  /**
   * @remarks
   * The asset IDs. Separate multiple asset IDs with commas (,).
   * 
   * @example
   * 6985b88c-eb19-4d27-98ad-e4a42312****,5721d503-9b04-4243-89ca-1fb8ca5e****,db2678c3-10e3-4a20-92f1-265f6****
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      aliUid: 'AliUid',
      disposalWay: 'DisposalWay',
      eventName: 'EventName',
      eventNameOriginal: 'EventNameOriginal',
      eventType: 'EventType',
      eventTypeOriginal: 'EventTypeOriginal',
      field: 'Field',
      fieldValue: 'FieldValue',
      filedAliasName: 'FiledAliasName',
      operate: 'Operate',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliUid: 'number',
      disposalWay: 'string',
      eventName: 'string',
      eventNameOriginal: 'string',
      eventType: 'string',
      eventTypeOriginal: 'string',
      field: 'string',
      fieldValue: 'string',
      filedAliasName: 'string',
      operate: 'string',
      uuids: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryGroupedSecurityEventMarkMissListResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of whitelist rules on the current page.
   * 
   * @example
   * 9
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page during paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of whitelist rules returned per page in a paged query. Default value: **20**, which indicates that 20 whitelist rules are displayed on each page during paging.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of whitelist rules returned.
   * 
   * @example
   * 69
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

export class QueryGroupedSecurityEventMarkMissListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A value of **200** indicates success, whereas other values indicate failure. You can use this field to identify the cause of the failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The collection of whitelist rules.
   */
  list?: QueryGroupedSecurityEventMarkMissListResponseBodyList[];
  /**
   * @remarks
   * The detailed information about the error code.
   * 
   * @example
   * There was an error with your request.
   */
  message?: string;
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: QueryGroupedSecurityEventMarkMissListResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 965F9282-D403-4FA2-B1B9-10F62DC719BF
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * - **true**: The request was successful.
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      list: 'List',
      message: 'Message',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      list: { 'type': 'array', 'itemType': QueryGroupedSecurityEventMarkMissListResponseBodyList },
      message: 'string',
      pageInfo: QueryGroupedSecurityEventMarkMissListResponseBodyPageInfo,
      requestId: 'string',
      success: 'boolean',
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

