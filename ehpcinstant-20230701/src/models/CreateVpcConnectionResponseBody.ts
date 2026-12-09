// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVpcConnectionResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 896D338C-E4F4-41EC-A154-D605E5DE****
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the network connectivity.
   * 
   * @example
   * vc-xxx
   */
  vpcConnectionId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      vpcConnectionId: 'VpcConnectionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      vpcConnectionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

