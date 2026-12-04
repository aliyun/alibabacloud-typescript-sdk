// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAICallDetailsResponseBodyCallDetailsPointsBreakdown extends $dara.Model {
  /**
   * @remarks
   * The explicit cache creation points, in points, represented as a decimal string. A true zero value is 0.
   * 
   * @example
   * 0.15
   */
  explicitCacheCreation?: string;
  /**
   * @remarks
   * The explicit cache hit points, in points, represented as a decimal string. A true zero value is 0.
   * 
   * @example
   * 0.01896
   */
  explicitCacheHit?: string;
  /**
   * @remarks
   * The implicit cache hit points, in points, represented as a decimal string. A true zero value is 0.
   * 
   * @example
   * 0
   */
  implicitCacheHit?: string;
  /**
   * @remarks
   * The normal input points, in points, represented as a decimal string. A true zero value is 0.
   * 
   * @example
   * 0.02
   */
  normalInput?: string;
  /**
   * @remarks
   * The output points, in points, represented as a decimal string. A true zero value is 0.
   * 
   * @example
   * 0.1
   */
  output?: string;
  static names(): { [key: string]: string } {
    return {
      explicitCacheCreation: 'ExplicitCacheCreation',
      explicitCacheHit: 'ExplicitCacheHit',
      implicitCacheHit: 'ImplicitCacheHit',
      normalInput: 'NormalInput',
      output: 'Output',
    };
  }

  static types(): { [key: string]: any } {
    return {
      explicitCacheCreation: 'string',
      explicitCacheHit: 'string',
      implicitCacheHit: 'string',
      normalInput: 'string',
      output: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAICallDetailsResponseBodyCallDetails extends $dara.Model {
  /**
   * @remarks
   * The product or agent type associated with the invocation, which retains the original value from the deduction record. If no match is found or the query fails, this parameter is not returned.
   * 
   * @example
   * AIComputer
   * 
   * **if can be null:**
   * true
   */
  agentType?: string;
  /**
   * @remarks
   * The ID of the batch task to which the invocation belongs. Multiple sub-requests under the same task share the same BatchId.
   * 
   * @example
   * batch-wy-7022562562d7497d808cf9e05c607fcd
   * 
   * **if can be null:**
   * true
   */
  batchId?: string;
  /**
   * @remarks
   * The invocation status. Valid values:
   * - SUCCESS: The invocation is successful (HTTP 2xx).
   * - RATE_LIMITED: The invocation is throttled (429).
   * - TIMEOUT: The invocation times out (504).
   * - FAILED: The invocation fails due to other reasons.
   * 
   * @example
   * SUCCESS
   */
  callStatus?: string;
  /**
   * @remarks
   * The time of the model invocation log, in the ISO 8601 standard and UTC+08:00 time zone.
   * 
   * @example
   * 2026-11-05T12:30:00+08:00
   */
  callTime?: string;
  /**
   * @remarks
   * The source type of the invocation. This is not the success or failure status.
   * 
   * @example
   * REALTIME: real-time invocation;
   * BATCH: batch invocation
   * 
   * **if can be null:**
   * true
   */
  callType?: string;
  /**
   * @remarks
   * The latency of the first token, in milliseconds. If the invocation fails or no first token data is available, this parameter is empty.
   * 
   * @example
   * 620
   * 
   * **if can be null:**
   * true
   */
  firstTokenLatencyMs?: number;
  /**
   * @remarks
   * The actual data region of the invocation log.
   * 
   * @example
   * cn-shanghai
   */
  gatewayRegion?: string;
  /**
   * @remarks
   * The HTTP status code returned by the AI gateway.
   * 
   * @example
   * 200
   * 
   * **if can be null:**
   * true
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The number of original input tokens. If no valid data is available, this parameter is empty.
   * 
   * @example
   * 1200
   * 
   * **if can be null:**
   * true
   */
  inputToken?: number;
  /**
   * @remarks
   * The instance ID of the product associated with the model invocation.
   * 
   * @example
   * example-instance-001
   * 
   * **if can be null:**
   * true
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of the actually invoked model. If the actual model is missing, the requested model is used as a fallback.
   * 
   * @example
   * example-model
   * 
   * **if can be null:**
   * true
   */
  model?: string;
  /**
   * @remarks
   * The actual deducted points that are matched, returned as a decimal string. A true zero value is returned as 0. If no match is found or the query fails, this parameter is not returned. Do not treat a missing value as zero.
   * 
   * @example
   * 0.28896
   * 
   * **if can be null:**
   * true
   */
  points?: string;
  /**
   * @remarks
   * The point composition of the matched deduction record for this invocation, which comes from the same record as Points. If valid details are missing, this object is not returned. If the object exists, all five point items are returned. The sum of the five items equals Points, and a true zero value is returned as the string 0.
   * 
   * @example
   * {"NormalInput":"0.02","Output":"0.1","ImplicitCacheHit":"0","ExplicitCacheCreation":"0.15","ExplicitCacheHit":"0.01896"}
   * 
   * **if can be null:**
   * true
   */
  pointsBreakdown?: DescribeAICallDetailsResponseBodyCallDetailsPointsBreakdown;
  /**
   * @remarks
   * The request ID of the AI gateway invocation. This ID is different from the request ID of the outer API operation.
   * 
   * @example
   * model-call-example-001
   */
  requestId?: string;
  /**
   * @remarks
   * The upstream request ID of a single sub-request, which corresponds to response.request_id in the batch result file. This ID is used to associate results and troubleshoot upstream issues.
   * 
   * @example
   * 6f159282-52b7-4abf-b37b-b4ccbc96d43a
   * 
   * **if can be null:**
   * true
   */
  upstreamRequestId?: string;
  /**
   * @remarks
   * The ID of the user who initiated the model invocation. If no valid data is available, this parameter is empty.
   * 
   * @example
   * wy-example-001
   * 
   * **if can be null:**
   * true
   */
  wyId?: string;
  static names(): { [key: string]: string } {
    return {
      agentType: 'AgentType',
      batchId: 'BatchId',
      callStatus: 'CallStatus',
      callTime: 'CallTime',
      callType: 'CallType',
      firstTokenLatencyMs: 'FirstTokenLatencyMs',
      gatewayRegion: 'GatewayRegion',
      httpStatusCode: 'HttpStatusCode',
      inputToken: 'InputToken',
      instanceId: 'InstanceId',
      model: 'Model',
      points: 'Points',
      pointsBreakdown: 'PointsBreakdown',
      requestId: 'RequestId',
      upstreamRequestId: 'UpstreamRequestId',
      wyId: 'WyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentType: 'string',
      batchId: 'string',
      callStatus: 'string',
      callTime: 'string',
      callType: 'string',
      firstTokenLatencyMs: 'number',
      gatewayRegion: 'string',
      httpStatusCode: 'number',
      inputToken: 'number',
      instanceId: 'string',
      model: 'string',
      points: 'string',
      pointsBreakdown: DescribeAICallDetailsResponseBodyCallDetailsPointsBreakdown,
      requestId: 'string',
      upstreamRequestId: 'string',
      wyId: 'string',
    };
  }

  validate() {
    if(this.pointsBreakdown && typeof (this.pointsBreakdown as any).validate === 'function') {
      (this.pointsBreakdown as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAICallDetailsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of AI invocation details on the current page. If no records are found, an empty array is returned.
   * 
   * @example
   * []
   */
  callDetails?: DescribeAICallDetailsResponseBodyCallDetails[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The actual end time of the query, in the ISO 8601 standard and UTC+08:00 time zone. Reuse this value when you turn pages.
   * 
   * @example
   * 2026-11-06T00:00:00+08:00
   */
  queryEndTime?: string;
  /**
   * @remarks
   * The actual start time of the query, in the ISO 8601 standard and UTC+08:00 time zone. Reuse this value when you turn pages.
   * 
   * @example
   * 2026-11-05T00:00:00+08:00
   */
  queryStartTime?: string;
  /**
   * @remarks
   * The request ID of the current API operation, which is used to troubleshoot issues.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of invocation records that meet the query conditions, including records that do not match any deducted points.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      callDetails: 'CallDetails',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      queryEndTime: 'QueryEndTime',
      queryStartTime: 'QueryStartTime',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callDetails: { 'type': 'array', 'itemType': DescribeAICallDetailsResponseBodyCallDetails },
      pageNumber: 'number',
      pageSize: 'number',
      queryEndTime: 'string',
      queryStartTime: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.callDetails)) {
      $dara.Model.validateArray(this.callDetails);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

