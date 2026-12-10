// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetNetworkReachableAnalysisRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the network reachability analysis task. You can obtain the network reachability analysis ID by calling the **CreateNetworkRearchableAnalysis** operation.
   * 
   * This parameter is required.
   * 
   * @example
   * nra-90eef36a9e6e4662****
   */
  networkReachableAnalysisId?: string;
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
      networkReachableAnalysisId: 'NetworkReachableAnalysisId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkReachableAnalysisId: 'string',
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

