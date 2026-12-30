// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeApsProgressRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * amv-******
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The data link task ID. Before calling this operation, create and start an ADB cluster by calling CreateDBCluster, and configure the RAM service-linked role required for APS. Then, create a data source by calling CreateApsDatasoure and create a workload by calling CreateApsHiveJob or CreateApsSlsADBJob. The ID returned in the Data field of the response is the value of this parameter, in the format of aps-aa11111aa1aa1a1a.
   * 
   * This parameter is required.
   * 
   * @example
   * aps-******
   */
  workloadId?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      regionId: 'RegionId',
      workloadId: 'WorkloadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      regionId: 'string',
      workloadId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

