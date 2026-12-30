// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLineageObjectNameRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the catalog to which the object belongs. Default value: adb.
   * 
   * @example
   * adb
   */
  catalog?: string;
  /**
   * @remarks
   * The name of the column. If specified, the physical identifier of the column is queried. If omitted, the physical identifier of the table or view is queried.
   * 
   * @example
   * order_id
   */
  column?: string;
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
   * The ID of the region where the target cluster is deployed. You can call the DescribeRegions operation to query supported regions.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The name of the database where the table or view resides.
   * 
   * This parameter is required.
   * 
   * @example
   * sales
   */
  schema?: string;
  /**
   * @remarks
   * The name of the table or view.
   * 
   * This parameter is required.
   * 
   * @example
   * orders
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      catalog: 'Catalog',
      column: 'Column',
      DBClusterId: 'DBClusterId',
      regionId: 'RegionId',
      schema: 'Schema',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalog: 'string',
      column: 'string',
      DBClusterId: 'string',
      regionId: 'string',
      schema: 'string',
      table: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

