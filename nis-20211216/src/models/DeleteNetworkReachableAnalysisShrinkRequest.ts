// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteNetworkReachableAnalysisShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the network reachability analysis tasks.
   * 
   * This parameter is required.
   */
  networkReachableAnalysisIdsShrink?: string;
  /**
   * @remarks
   * The region ID of the network reachability analysis task.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      networkReachableAnalysisIdsShrink: 'NetworkReachableAnalysisIds',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkReachableAnalysisIdsShrink: 'string',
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

