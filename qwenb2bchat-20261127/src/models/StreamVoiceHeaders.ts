// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StreamVoiceHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  /**
   * @remarks
   * Required for handshake. The AccessKey ID of the business gateway, used to identify the tenant and credentials. Its purpose differs from the Alibaba Cloud API AccessKey ID. The AccessKey secret of the business gateway is used only on the client side to calculate the signature and is not sent.
   * 
   * This parameter is required.
   * 
   * @example
   * your-gateway-access-key
   */
  xGWAccess?: string;
  /**
   * @remarks
   * Required for handshake. A one-time random string. The original value participates in the business signature. It is regenerated for each reconnection and the original handshake signature cannot be replayed.
   * 
   * This parameter is required.
   * 
   * @example
   * 52dfc129-d1be-49c9-9e14-09590d878b2a
   */
  xGWNonce?: string;
  /**
   * @remarks
   * Optional. To use the current public lower camel case field protocol, pass aliyun-roa. When omitted, the legacy compatible protocol with different field naming is used. The selection made during the handshake applies to the current connection and cannot be switched in subsequent frames. This header does not participate in X-GW signing.
   * 
   * @example
   * aliyun-roa
   */
  xGWProtocol?: string;
  /**
   * @remarks
   * Required for handshake. A 64-character lowercase hexadecimal HMAC-SHA256 signature. The string to sign consists of GET, the actual path, the canonicalized actual query, the lowercase SHA-256 digest of the empty request body, the timestamp, and the nonce, joined by line breaks. The UTF-8 bytes of the string to sign are signed by using the AccessKey secret of the business gateway. The Alibaba Cloud API signature is generated separately.
   * 
   * This parameter is required.
   * 
   * @example
   * 0000000000000000000000000000000000000000000000000000000000000000
   */
  xGWSignature?: string;
  /**
   * @remarks
   * Required for handshake. The numeric string of the current Unix millisecond timestamp. The original value participates in the business signature. The signature is recalculated after each reconnection update.
   * 
   * This parameter is required.
   * 
   * @example
   * 1800000000000
   */
  xGWTimestamp?: string;
  /**
   * @remarks
   * Optional. A connection-level correlation ID. When omitted, a server-side diagnostic ID is generated. When explicitly provided, only one 1-128 character [A-Za-z0-9._:-] string is allowed. The gw-ingress- prefix is reserved for the service. An HTTP 400 error is returned if the format is invalid or multiple values are provided. The business request ID for each turn uses run-task.communication.requestId.
   * 
   * @example
   * voice-connection-001
   */
  xRequestId?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      xGWAccess: 'X-GW-Access',
      xGWNonce: 'X-GW-Nonce',
      xGWProtocol: 'X-GW-Protocol',
      xGWSignature: 'X-GW-Signature',
      xGWTimestamp: 'X-GW-Timestamp',
      xRequestId: 'X-Request-Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonHeaders: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      xGWAccess: 'string',
      xGWNonce: 'string',
      xGWProtocol: 'string',
      xGWSignature: 'string',
      xGWTimestamp: 'string',
      xRequestId: 'string',
    };
  }

  validate() {
    if(this.commonHeaders) {
      $dara.Model.validateMap(this.commonHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

