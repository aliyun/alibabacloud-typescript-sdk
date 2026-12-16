// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAttackSurfacePathEventResponseBodyAttackSurfacePathEventList extends $dara.Model {
  /**
   * @remarks
   * The ID of the path event.
   * 
   * @example
   * 123
   */
  eventId?: number;
  /**
   * @remarks
   * The time when the path was last discovered. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1742869699000
   */
  lastTime?: number;
  /**
   * @remarks
   * The length of the path, which is the number of nodes included in the path.
   * 
   * @example
   * 5
   */
  pathLength?: number;
  /**
   * @remarks
   * The path name description. The readable text is returned in the language specified by Lang.
   * 
   * @example
   * Internet Exposure attack path to expose
   */
  pathNameDesc?: string;
  /**
   * @remarks
   * The list of path type tags, which indicates the combination of attack techniques used in the path.
   */
  pathType?: string[];
  /**
   * @remarks
   * The list of path type descriptions, which corresponds to PathType one by one. The readable text is returned in the language specified by Lang.
   */
  pathTypeDesc?: string[];
  /**
   * @remarks
   * The risk level of the path. Valid values:
   * - **high**: High risk. The score is not lower than the high-risk threshold, which is 80 by default.
   * - **medium**: Medium risk. The score is not lower than the medium-risk threshold, which is 50 by default.
   * - **low**: Low risk. The score is lower than the medium-risk threshold.
   * The thresholds are configurable on the server side.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The total number of risks on the path, which is the sum of the number of risks at each node on the path.
   * 
   * @example
   * 3
   */
  riskNodeCount?: number;
  /**
   * @remarks
   * The security score of the path. A higher score indicates a higher risk. The score is calculated based on the weighted sum of the number of risk nodes, the number of sensitive assets, and the path length. The maximum score is 10, and the score is rounded to two decimal places. The weights are configurable on the server side. The risk level is determined by comparing this score with thresholds.
   * 
   * @example
   * 6.72
   */
  securityScore?: number;
  static names(): { [key: string]: string } {
    return {
      eventId: 'EventId',
      lastTime: 'LastTime',
      pathLength: 'PathLength',
      pathNameDesc: 'PathNameDesc',
      pathType: 'PathType',
      pathTypeDesc: 'PathTypeDesc',
      riskLevel: 'RiskLevel',
      riskNodeCount: 'RiskNodeCount',
      securityScore: 'SecurityScore',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventId: 'number',
      lastTime: 'number',
      pathLength: 'number',
      pathNameDesc: 'string',
      pathType: { 'type': 'array', 'itemType': 'string' },
      pathTypeDesc: { 'type': 'array', 'itemType': 'string' },
      riskLevel: 'string',
      riskNodeCount: 'number',
      securityScore: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.pathType)) {
      $dara.Model.validateArray(this.pathType);
    }
    if(Array.isArray(this.pathTypeDesc)) {
      $dara.Model.validateArray(this.pathTypeDesc);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAttackSurfacePathEventResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries displayed on the current page during paging in a paged query.
   * 
   * @example
   * 0
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page displayed during paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of entries returned per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of attack paths that end at the specified asset and meet the filter conditions.
   * 
   * @example
   * 0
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

export class ListAttackSurfacePathEventResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of attack surface path events. Each item corresponds to an attack path that ends at the specified asset.
   */
  attackSurfacePathEventList?: ListAttackSurfacePathEventResponseBodyAttackSurfacePathEventList[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListAttackSurfacePathEventResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 3956048F-9D73-5EDB-834B-4827BB48****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      attackSurfacePathEventList: 'AttackSurfacePathEventList',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackSurfacePathEventList: { 'type': 'array', 'itemType': ListAttackSurfacePathEventResponseBodyAttackSurfacePathEventList },
      pageInfo: ListAttackSurfacePathEventResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attackSurfacePathEventList)) {
      $dara.Model.validateArray(this.attackSurfacePathEventList);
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

