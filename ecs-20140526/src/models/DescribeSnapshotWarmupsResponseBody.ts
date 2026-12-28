// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSnapshotWarmupsResponseBodySnapshotWarmups extends $dara.Model {
  /**
   * @remarks
   * The available number of concurrent creations of performance-preserved cloud disks from the warmed-up snapshot.
   * 
   * @example
   * 200
   */
  availablePerformancePreservedCount?: number;
  /**
   * @remarks
   * The time when the warm-up disabling was completed. The time is displayed in the yyyy-MM-ddTHH:mm:ssZ format in accordance with the [ISO 8601](https://www.alibabacloud.com/help/en/ecs/developer-reference/iso-8601-time-format) standard, and the time is displayed in UTC.
   * 
   * @example
   * 2026-06-20T10:01:00Z
   */
  disabledTime?: string;
  /**
   * @remarks
   * The time when the warm-up disabling started. The time is displayed in the yyyy-MM-ddTHH:mm:ssZ format in accordance with the [ISO 8601](https://www.alibabacloud.com/help/en/ecs/developer-reference/iso-8601-time-format) standard, and the time is displayed in UTC.
   * 
   * @example
   * 2026-06-20T10:00:00Z
   */
  disablingTime?: string;
  /**
   * @remarks
   * The time when the warm-up was completed. The time is displayed in the yyyy-MM-ddTHH:mm:ssZ format in accordance with the [ISO 8601](https://www.alibabacloud.com/help/en/ecs/developer-reference/iso-8601-time-format) standard, and the time is displayed in UTC.
   * 
   * @example
   * 2026-06-20T08:01:00Z
   */
  enabledTime?: string;
  /**
   * @remarks
   * The time when the warm-up was enabled. The time is displayed in the yyyy-MM-ddTHH:mm:ssZ format in accordance with the [ISO 8601](https://www.alibabacloud.com/help/en/ecs/developer-reference/iso-8601-time-format) standard, and the time is displayed in UTC.
   * 
   * @example
   * 2026-06-20T08:00:00Z
   */
  enablingTime?: string;
  /**
   * @remarks
   * The maximum number of concurrent creations of performance-preserved cloud disks from the warmed-up snapshot.
   * 
   * @example
   * 200
   */
  maxConcurrencyCreateDiskCount?: number;
  /**
   * @remarks
   * The warm-up retention period.
   * 
   * @example
   * 2
   */
  retentionHours?: number;
  /**
   * @remarks
   * The snapshot ID.
   * 
   * @example
   * s-bp15ed6xe1yxeycg7****
   */
  snapshotId?: string;
  /**
   * @remarks
   * The warm-up status.
   * 
   * @example
   * Enabled
   */
  status?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      availablePerformancePreservedCount: 'AvailablePerformancePreservedCount',
      disabledTime: 'DisabledTime',
      disablingTime: 'DisablingTime',
      enabledTime: 'EnabledTime',
      enablingTime: 'EnablingTime',
      maxConcurrencyCreateDiskCount: 'MaxConcurrencyCreateDiskCount',
      retentionHours: 'RetentionHours',
      snapshotId: 'SnapshotId',
      status: 'Status',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availablePerformancePreservedCount: 'number',
      disabledTime: 'string',
      disablingTime: 'string',
      enabledTime: 'string',
      enablingTime: 'string',
      maxConcurrencyCreateDiskCount: 'number',
      retentionHours: 'number',
      snapshotId: 'string',
      status: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSnapshotWarmupsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries per page in a paging query.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Set the value to the NextToken value returned from the previous API call.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a****
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3****
   */
  requestId?: string;
  /**
   * @remarks
   * The snapshot warm-up information.
   */
  snapshotWarmups?: DescribeSnapshotWarmupsResponseBodySnapshotWarmups[];
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      snapshotWarmups: 'SnapshotWarmups',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      snapshotWarmups: { 'type': 'array', 'itemType': DescribeSnapshotWarmupsResponseBodySnapshotWarmups },
    };
  }

  validate() {
    if(Array.isArray(this.snapshotWarmups)) {
      $dara.Model.validateArray(this.snapshotWarmups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

