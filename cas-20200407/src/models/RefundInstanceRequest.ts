// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefundInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID. You must first purchase a subscription instance in the console and then call ListInstances to obtain the instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cas-ivauto-hqito6
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

