// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListChokePointNodeResponseBodyChokePointNodeList extends $dara.Model {
  /**
   * @remarks
   * The details of the node. The value is a JSON string, and the content varies based on the node type.
   * 
   * @example
   * {"key":"value"}
   */
  nodeDetail?: string;
  /**
   * @remarks
   * The name of the node.
   * 
   * @example
   * admin-role
   */
  nodeName?: string;
  /**
   * @remarks
   * The node type. Valid values: role, user_group, access_key, host, bucket, mag, and credential. The actual values are subject to the server configuration.
   * 
   * @example
   * host
   */
  nodeType?: string;
  /**
   * @remarks
   * The UUID of the choke point.
   * 
   * @example
   * cp-8vb3a9f2d1e0****
   */
  nodeUuid?: string;
  /**
   * @remarks
   * The number of sensitive assets associated with the node.
   * 
   * @example
   * 2
   */
  sensitiveAssetCount?: number;
  /**
   * @remarks
   * The number of attack paths that pass through the node.
   * 
   * @example
   * 5
   */
  throughPathCount?: number;
  static names(): { [key: string]: string } {
    return {
      nodeDetail: 'NodeDetail',
      nodeName: 'NodeName',
      nodeType: 'NodeType',
      nodeUuid: 'NodeUuid',
      sensitiveAssetCount: 'SensitiveAssetCount',
      throughPathCount: 'ThroughPathCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeDetail: 'string',
      nodeName: 'string',
      nodeType: 'string',
      nodeUuid: 'string',
      sensitiveAssetCount: 'number',
      throughPathCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListChokePointNodeResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries on the current page.
   * 
   * @example
   * 10
   */
  count?: number;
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
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 100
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

export class ListChokePointNodeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of choke points.
   */
  chokePointNodeList?: ListChokePointNodeResponseBodyChokePointNodeList[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListChokePointNodeResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 3B3F3A90-46A5-4023-A2D8-D68B14262F96
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      chokePointNodeList: 'ChokePointNodeList',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chokePointNodeList: { 'type': 'array', 'itemType': ListChokePointNodeResponseBodyChokePointNodeList },
      pageInfo: ListChokePointNodeResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.chokePointNodeList)) {
      $dara.Model.validateArray(this.chokePointNodeList);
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

