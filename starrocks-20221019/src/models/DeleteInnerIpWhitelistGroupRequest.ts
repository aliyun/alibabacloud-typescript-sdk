// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteInnerIpWhitelistGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the internal network whitelist group.
   * 
   * This parameter is required.
   * 
   * @example
   * t1
   */
  innerIpWhitelistGroupId?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * c-0104730e9de40215
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      innerIpWhitelistGroupId: 'InnerIpWhitelistGroupId',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      innerIpWhitelistGroupId: 'string',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

