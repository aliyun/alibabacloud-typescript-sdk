// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSnapshotWarmupsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries per page in a paging query. Maximum value: 100. 
   * 
   * Default value: 
   * - If you do not specify a value in the Settings or the specified value is less than 10, the default value is 10. 
   * - If the specified value in the Settings is greater than 100, the default value is 100.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The query token. Set the value to the `NextToken` value returned from the previous API call.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a****
   */
  nextToken?: string;
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://www.alibabacloud.com/help/en/ecs/developer-reference/api-ecs-2014-05-26-describeregions) operation to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The IDs of the snapshots. The array length ranges from 1 to 10.
   * 
   * @example
   * ["s-bp67acfmxazb4p****"]
   */
  snapshotId?: string[];
  /**
   * @remarks
   * The prefetch status. Valid values:
   * - Enabling: The prefetch is being enabled.
   * - Progressing: The prefetch is in progress.
   * - Enabled: The prefetch is completed.
   * - Disabling: The prefetch is being disabled.
   * - Disabled: The prefetch is disabled.
   * 
   * @example
   * Enabled
   */
  status?: string;
  /**
   * @remarks
   * The IDs of the zones. The array length ranges from 1 to 10.
   * 
   * @example
   * ["cn-hangzhou-h"]
   */
  zoneId?: string[];
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      regionId: 'RegionId',
      resourceOwnerId: 'ResourceOwnerId',
      snapshotId: 'SnapshotId',
      status: 'Status',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      regionId: 'string',
      resourceOwnerId: 'number',
      snapshotId: { 'type': 'array', 'itemType': 'string' },
      status: 'string',
      zoneId: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.snapshotId)) {
      $dara.Model.validateArray(this.snapshotId);
    }
    if(Array.isArray(this.zoneId)) {
      $dara.Model.validateArray(this.zoneId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

