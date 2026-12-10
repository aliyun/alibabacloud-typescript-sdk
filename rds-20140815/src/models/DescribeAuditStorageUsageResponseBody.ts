// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAuditStorageUsageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The billing eligibility frozen for the hour.
   * 
   * @example
   * false
   */
  billable?: boolean;
  /**
   * @remarks
   * The most recently sampled billable bytes. This value is not the billed amount.
   * 
   * @example
   * 1
   */
  billableStorageBytes?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rm-example
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The end time of the attributed hour in UNIX seconds.
   * 
   * @example
   * 1
   */
  hourEndUtc?: number;
  /**
   * @remarks
   * The start time of the attributed hour in UNIX seconds.
   * 
   * @example
   * 1
   */
  hourStartUtc?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  /**
   * @remarks
   * The actual end time of the sampling in UNIX seconds.
   * 
   * @example
   * 1
   */
  sampleFinishedAtUtc?: number;
  /**
   * @remarks
   * The actual start time of the sampling in UNIX seconds.
   * 
   * @example
   * 1
   */
  sampleStartedAtUtc?: number;
  /**
   * @remarks
   * The account sealing time in UNIX seconds.
   * 
   * @example
   * 1
   */
  sealedAtUtc?: number;
  /**
   * @remarks
   * The total physical bytes of data. This field is empty when data collection is pending.
   * 
   * @example
   * 1
   */
  storageBytes?: number;
  /**
   * @remarks
   * PENDING/CURRENT/STALE
   * 
   * @example
   * example
   */
  usageStatus?: string;
  static names(): { [key: string]: string } {
    return {
      billable: 'Billable',
      billableStorageBytes: 'BillableStorageBytes',
      DBInstanceId: 'DBInstanceId',
      hourEndUtc: 'HourEndUtc',
      hourStartUtc: 'HourStartUtc',
      requestId: 'RequestId',
      sampleFinishedAtUtc: 'SampleFinishedAtUtc',
      sampleStartedAtUtc: 'SampleStartedAtUtc',
      sealedAtUtc: 'SealedAtUtc',
      storageBytes: 'StorageBytes',
      usageStatus: 'UsageStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billable: 'boolean',
      billableStorageBytes: 'number',
      DBInstanceId: 'string',
      hourEndUtc: 'number',
      hourStartUtc: 'number',
      requestId: 'string',
      sampleFinishedAtUtc: 'number',
      sampleStartedAtUtc: 'number',
      sealedAtUtc: 'number',
      storageBytes: 'number',
      usageStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

