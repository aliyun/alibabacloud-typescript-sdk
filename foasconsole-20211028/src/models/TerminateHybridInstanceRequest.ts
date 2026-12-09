// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TerminateHybridInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the primary order.
   * 
   * This parameter is required.
   * 
   * @example
   * f-cn-xxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of the region where the instance resides.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      region: 'Region',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      region: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

