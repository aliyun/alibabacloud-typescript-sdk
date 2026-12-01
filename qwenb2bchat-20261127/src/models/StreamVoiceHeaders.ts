// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StreamVoiceHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  /**
   * @remarks
   * The required business gateway AccessKey ID for the handshake. Used to identify the tenant and credentials. Its purpose differs from the Alibaba Cloud API AccessKey ID. The business gateway AccessKey Secret is used only on the client side to calculate the signature and is not sent.
   * 
   * This parameter is required.
   * 
   * @example
   * your-gateway-access-key
   */
  xGWAccess?: string;
  /**
   * @remarks
   * Required for the handshake. A one-time random string. The original value participates in the business signature. Regenerate for each reconnection. The original handshake signature cannot be replayed.
   * 
   * This parameter is required.
   * 
   * @example
   * 52dfc129-d1be-49c9-9e14-09590d878b2a
   */
  xGWNonce?: string;
  /**
   * @remarks
   * Optional. Pass aliyun-roa for the current public lower camel case field protocol. When omitted, the legacy compatible protocol with different field naming is used. The selection made during the handshake applies to the current connection and cannot be switched in subsequent frames. This header does not participate in X-GW signing.
   * 
   * @example
   * aliyun-roa
   */
  xGWProtocol?: string;
  /**
   * @remarks
   * Required for the handshake. A 64-character lowercase hexadecimal HMAC-SHA256 signature. The string to sign consists of GET, the actual path, the canonicalized actual query, the SHA-256 lowercase digest of the empty request body, the timestamp, and the nonce, joined by line breaks. Sign the UTF-8 bytes of the string to sign using the business gateway AccessKey Secret. The Alibaba Cloud API signature is generated separately.
   * 
   * This parameter is required.
   * 
   * @example
   * 0000000000000000000000000000000000000000000000000000000000000000
   */
  xGWSignature?: string;
  /**
   * @remarks
   * Required for the handshake. The numeric string of the current Unix millisecond timestamp. The original value participates in the business signature. Re-sign after updating for each reconnection.
   * 
   * This parameter is required.
   * 
   * @example
   * 1800000000000
   */
  xGWTimestamp?: string;
  /**
   * @remarks
   * Optional connection-level correlation ID. When omitted, a server-side diagnostic ID is generated. When explicitly provided, only one 1-128 character [A-Za-z0-9._:-] string is allowed. The gw-ingress- prefix is reserved for the service. Returns HTTP 400 if the format is invalid or multiple values are provided. Use run-task.communication.requestId for the business request ID of each turn.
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

