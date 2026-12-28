// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSnapshotWarmupsResponseBodySnapshotWarmups extends $dara.Model {
  /**
   * @example
   * 200
   */
  availablePerformancePreservedCount?: number;
  /**
   * @example
   * 2026-06-20T10:01:00Z
   */
  disabledTime?: string;
  /**
   * @example
   * 2026-06-20T10:00:00Z
   */
  disablingTime?: string;
  /**
   * @example
   * 2026-06-20T08:01:00Z
   */
  enabledTime?: string;
  /**
   * @example
   * 2026-06-20T08:00:00Z
   */
  enablingTime?: string;
  /**
   * @example
   * 200
   */
  maxConcurrencyCreateDiskCount?: number;
  /**
   * @example
   * 2
   */
  retentionHours?: number;
  /**
   * @example
   * s-bp15ed6xe1yxeycg7****
   */
  snapshotId?: string;
  /**
   * @example
   * Enabled
   */
  status?: string;
  /**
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
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @example
   * caeba0bbb2be03f84eb48b699f0a****
   */
  nextToken?: string;
  /**
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3****
   */
  requestId?: string;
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

