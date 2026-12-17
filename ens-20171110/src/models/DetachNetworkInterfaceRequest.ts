// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DetachNetworkInterfaceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the elastic network interfaces (ENIs), which serves as a network interface controller (NIC).
   * 
   * This parameter is required.
   * 
   * @example
   * eni-58z57orgmt6d1****
   */
  networkInterfaceId?: string;
  static names(): { [key: string]: string } {
    return {
      networkInterfaceId: 'NetworkInterfaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkInterfaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

