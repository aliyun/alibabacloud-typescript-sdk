// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCrossRegionReplicationTrendsResponseBodyDataCrossRegionReplicationTrends extends $dara.Model {
  /**
   * @remarks
   * The statistical date to which the trend record belongs.
   * 
   * @example
   * 2026-12-04T00:00:00.000+08:00
   */
  dateTime?: string;
  /**
   * @remarks
   * The name of the MaxCompute project that serves as the replication source.
   * 
   * @example
   * example_project
   */
  projectName?: string;
  /**
   * @remarks
   * The amount of replicated data in the backup region on the statistical date.
   * 
   * @example
   * 524288
   */
  replicatedDataSize?: number;
  /**
   * @remarks
   * The cross-region replication traffic corresponding to the trend record. If no transmission record is matched for the day within the query range, 0 is returned.
   * 
   * @example
   * 131072
   */
  replicationFlowSize?: number;
  /**
   * @remarks
   * The total data volume of the source project on the statistical date.
   * 
   * @example
   * 1048576
   */
  totalDataSize?: number;
  static names(): { [key: string]: string } {
    return {
      dateTime: 'dateTime',
      projectName: 'projectName',
      replicatedDataSize: 'replicatedDataSize',
      replicationFlowSize: 'replicationFlowSize',
      totalDataSize: 'totalDataSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dateTime: 'string',
      projectName: 'string',
      replicatedDataSize: 'number',
      replicationFlowSize: 'number',
      totalDataSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCrossRegionReplicationTrendsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of cross-region replication trend records. If no matching replication tasks exist, the list is empty.
   */
  crossRegionReplicationTrends?: GetCrossRegionReplicationTrendsResponseBodyDataCrossRegionReplicationTrends[];
  static names(): { [key: string]: string } {
    return {
      crossRegionReplicationTrends: 'crossRegionReplicationTrends',
    };
  }

  static types(): { [key: string]: any } {
    return {
      crossRegionReplicationTrends: { 'type': 'array', 'itemType': GetCrossRegionReplicationTrendsResponseBodyDataCrossRegionReplicationTrends },
    };
  }

  validate() {
    if(Array.isArray(this.crossRegionReplicationTrends)) {
      $dara.Model.validateArray(this.crossRegionReplicationTrends);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCrossRegionReplicationTrendsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query result, which contains a list of daily cross-region replication trends.
   */
  data?: GetCrossRegionReplicationTrendsResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails. If the date is not a valid yyyy-MM-dd date, ILLEGAL_ARGUMENT is returned.
   * 
   * @example
   * ILLEGAL_ARGUMENT
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * startDate must be a valid date in yyyy-MM-dd format
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request. The value is 200 if the query is successful, or 400 if the date format is invalid.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request. You can provide this value for troubleshooting.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetCrossRegionReplicationTrendsResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

