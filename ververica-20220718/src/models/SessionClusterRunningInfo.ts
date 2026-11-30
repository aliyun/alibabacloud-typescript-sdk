// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SessionClusterRunningInfo extends $dara.Model {
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 1794225660
   */
  lastUpdateTime?: number;
  /**
   * @remarks
   * The IDs of the deployment jobs running on the session cluster.
   */
  referenceDeploymentIds?: string[];
  /**
   * @remarks
   * The start time.
   * 
   * @example
   * 1794225600
   */
  startedAt?: number;
  static names(): { [key: string]: string } {
    return {
      lastUpdateTime: 'lastUpdateTime',
      referenceDeploymentIds: 'referenceDeploymentIds',
      startedAt: 'startedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lastUpdateTime: 'number',
      referenceDeploymentIds: { 'type': 'array', 'itemType': 'string' },
      startedAt: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.referenceDeploymentIds)) {
      $dara.Model.validateArray(this.referenceDeploymentIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

