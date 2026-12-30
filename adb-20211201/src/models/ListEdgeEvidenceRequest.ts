// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEdgeEvidenceRequest extends $dara.Model {
  /**
   * @remarks
   * The pagination cursor. Do not specify this parameter for the first query. For subsequent queries, specify the NextProcessId returned from the previous page. The result does not include the evidence corresponding to the cursor.
   * 
   * @example
   * 202608061300000000
   */
  afterProcessId?: string;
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
   * The maximum number of evidence records to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the region where the target cluster resides. You can call DescribeRegions to query supported regions.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The canonical physical identifier of the source object. Use the SourceObjectName and TargetObjectName of the same relationship returned by GetLineageEdges.
   * 
   * This parameter is required.
   * 
   * @example
   * TABLE.adb.123456
   */
  sourceObjectName?: string;
  /**
   * @remarks
   * The canonical physical identifier of the target object. The source object points to the target object. Keep the direction consistent when you query the lineage.
   * 
   * This parameter is required.
   * 
   * @example
   * TABLE.adb.654321
   */
  targetObjectName?: string;
  static names(): { [key: string]: string } {
    return {
      afterProcessId: 'AfterProcessId',
      DBClusterId: 'DBClusterId',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      sourceObjectName: 'SourceObjectName',
      targetObjectName: 'TargetObjectName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      afterProcessId: 'string',
      DBClusterId: 'string',
      pageSize: 'number',
      regionId: 'string',
      sourceObjectName: 'string',
      targetObjectName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

