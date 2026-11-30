// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWafSwitchRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  caller?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  domain?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  instanceId?: string;
  region?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  serviceOn?: number;
  static names(): { [key: string]: string } {
    return {
      caller: 'Caller',
      domain: 'Domain',
      instanceId: 'InstanceId',
      region: 'Region',
      resourceOwnerId: 'ResourceOwnerId',
      serviceOn: 'ServiceOn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caller: 'string',
      domain: 'string',
      instanceId: 'string',
      region: 'string',
      resourceOwnerId: 'number',
      serviceOn: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

