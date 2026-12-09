// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class HotReplaceSpec extends $dara.Model {
  /**
   * @remarks
   * The list of pods to be replaced, such as dlcxxx-master-0 and dlcxxx-worker-1.
   * 
   * @example
   * [
   *   "dlcxxx-master-0",
   *   "dlcxxx-worker-0"
   * ]
   */
  podNames?: string[];
  /**
   * @remarks
   * The timeout period for preparing standby resources. Default value: 600 seconds.
   * 
   * @example
   * 300
   */
  preparationTimeoutSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      podNames: 'PodNames',
      preparationTimeoutSeconds: 'PreparationTimeoutSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      podNames: { 'type': 'array', 'itemType': 'string' },
      preparationTimeoutSeconds: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.podNames)) {
      $dara.Model.validateArray(this.podNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

