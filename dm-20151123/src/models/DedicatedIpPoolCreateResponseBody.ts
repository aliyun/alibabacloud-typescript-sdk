// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DedicatedIpPoolCreateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the IP address pool.
   * 
   * @example
   * b4f9e2a1-6c30-4d85-a072-1e9c5f407b63
   */
  id?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 10A1AD70-E48E-476D-98D9-39BD92193837
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

