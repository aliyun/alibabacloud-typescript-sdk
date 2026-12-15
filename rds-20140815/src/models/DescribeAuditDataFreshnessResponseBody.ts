// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAuditDataFreshnessResponseBodyDataCompleteness extends $dara.Model {
  /**
   * @remarks
   * The data completeness end time.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  completeThrough?: string;
  /**
   * @remarks
   * The data lake ingestion latency, in seconds.
   * 
   * @example
   * 1
   */
  ingestionLagSeconds?: number;
  /**
   * @remarks
   * The latest event time.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  latestEventTime?: string;
  /**
   * @remarks
   * The completeness status.
   * 
   * @example
   * READY
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      completeThrough: 'CompleteThrough',
      ingestionLagSeconds: 'IngestionLagSeconds',
      latestEventTime: 'LatestEventTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      completeThrough: 'string',
      ingestionLagSeconds: 'number',
      latestEventTime: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAuditDataFreshnessResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data integrity information.
   * 
   * @example
   * {"Status":"READY","CompleteThrough":"2026-12-01T00:00:00Z","LatestEventTime":"2026-12-01T00:00:00Z","IngestionLagSeconds":1}
   */
  dataCompleteness?: DescribeAuditDataFreshnessResponseBodyDataCompleteness;
  /**
   * @remarks
   * The time of the last check.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  lastCheckedTime?: string;
  /**
   * @remarks
   * The time of the last successful data lake ingestion.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  lastSuccessfulIngestionTime?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      dataCompleteness: 'DataCompleteness',
      lastCheckedTime: 'LastCheckedTime',
      lastSuccessfulIngestionTime: 'LastSuccessfulIngestionTime',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataCompleteness: DescribeAuditDataFreshnessResponseBodyDataCompleteness,
      lastCheckedTime: 'string',
      lastSuccessfulIngestionTime: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.dataCompleteness && typeof (this.dataCompleteness as any).validate === 'function') {
      (this.dataCompleteness as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

