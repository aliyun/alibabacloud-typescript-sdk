// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLineageEdgesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the AnalyticDB for MySQL Data Lakehouse Edition cluster for which you want to query lineage information.
   * 
   * This parameter is required.
   * 
   * @example
   * amv-bp1d8lbdj22rx****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The query direction. Default value: BOTH. This value queries both direct upstream and downstream relationships.
   * 
   * @example
   * BOTH
   */
  direction?: string;
  /**
   * @remarks
   * The canonical physical identifier of the lineage object. You can call the GetLineageObjectName operation to obtain this identifier.
   * 
   * This parameter is required.
   * 
   * @example
   * TABLE.adb.123456
   */
  objectName?: string;
  /**
   * @remarks
   * The time range in seconds within which lineage events occurred. The value must be a positive integer, including the start time. If this parameter is not specified, all recorded direct relationships are queried.
   * 
   * @example
   * 604800
   */
  recentSeconds?: number;
  /**
   * @remarks
   * The ID of the region where the target cluster is deployed. You can call the DescribeRegions operation to query supported regions.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      direction: 'Direction',
      objectName: 'ObjectName',
      recentSeconds: 'RecentSeconds',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      direction: 'string',
      objectName: 'string',
      recentSeconds: 'number',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

