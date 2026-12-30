// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLineageLogicalObjectRequest extends $dara.Model {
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
   * The canonical physical identifier of the lineage object. You can call the GetLineageObjectName operation to obtain this identifier.
   * 
   * This parameter is required.
   * 
   * @example
   * TABLE_COLUMN.adb.123456.col_1
   */
  objectName?: string;
  /**
   * @remarks
   * The ID of the region where the cluster is deployed. You can call the DescribeRegions operation to query supported regions.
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
      objectName: 'ObjectName',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      objectName: 'string',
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

