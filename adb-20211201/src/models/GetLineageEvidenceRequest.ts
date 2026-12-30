// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLineageEvidenceRequest extends $dara.Model {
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
   * The process ID of the lineage evidence. You can obtain this ID from the Items returned by ListEdgeEvidence.
   * 
   * This parameter is required.
   * 
   * @example
   * 202608061234567890
   */
  processId?: string;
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
      processId: 'ProcessId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      processId: 'string',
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

