// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ClearPairDrillRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the drill. You can call [DescribePairDrills](https://help.aliyun.com/document_detail/2584480.html) to query the disaster recovery drills of replication pairs in the current region.
   * 
   * This parameter is required.
   * 
   * @example
   * drill-xxxx
   */
  drillId?: string;
  /**
   * @remarks
   * The ID of the replication pair. You can call [DescribeDiskReplicaPairs](https://help.aliyun.com/document_detail/354206.html) to query the list of asynchronous replication pairs and obtain the replication pair ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pair-xxxx
   */
  pairId?: string;
  /**
   * @remarks
   * The region ID. You can call [DescribeRegions](https://help.aliyun.com/document_detail/354276.html) to query the regions that support asynchronous replication.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      drillId: 'DrillId',
      pairId: 'PairId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      drillId: 'string',
      pairId: 'string',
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

