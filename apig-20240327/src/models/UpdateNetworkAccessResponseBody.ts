// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { GatewayNetworkAccessOperation } from "./GatewayNetworkAccessOperation";


export class UpdateNetworkAccessResponseBodyData extends $dara.Model {
  networkAccessOperation?: GatewayNetworkAccessOperation;
  static names(): { [key: string]: string } {
    return {
      networkAccessOperation: 'networkAccessOperation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkAccessOperation: GatewayNetworkAccessOperation,
    };
  }

  validate() {
    if(this.networkAccessOperation && typeof (this.networkAccessOperation as any).validate === 'function') {
      (this.networkAccessOperation as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateNetworkAccessResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The change result of the multi-tenant gateway. A successful request only indicates that the request is accepted or the original operation is returned. Check whether the status in the summary is Succeeded to confirm completion. The original response is retained for common gateways.
   */
  data?: UpdateNetworkAccessResponseBodyData;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 019F3F7D-9EC4-5F8B-A3F7-97E1369C31BD
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: UpdateNetworkAccessResponseBodyData,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

