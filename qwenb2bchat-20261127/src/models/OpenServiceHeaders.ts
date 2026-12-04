// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenServiceHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  /**
   * @remarks
   * The access AK used for legacy tenant signatures. Omit this header during pre-release self-service activation and probing.
   * 
   * @example
   * your-gateway-access-key
   */
  xGWAccess?: string;
  /**
   * @remarks
   * The request random string used for legacy tenant signatures, regenerated for each request. Omit this header during pre-release self-service activation and probing.
   * 
   * @example
   * cbe5a839-2a4e-4992-a621-10f1ba894cd8
   */
  xGWNonce?: string;
  /**
   * @remarks
   * The HMAC-SHA256 signature used for legacy tenant signatures, represented as a 64-character lowercase hexadecimal string. Omit this header during pre-release self-service activation and probing.
   * 
   * @example
   * 0000000000000000000000000000000000000000000000000000000000000000
   */
  xGWSignature?: string;
  /**
   * @remarks
   * The UNIX timestamp in milliseconds used for legacy tenant signatures. Omit this header during pre-release self-service activation and probing.
   * 
   * @example
   * 1800000000000
   */
  xGWTimestamp?: string;
  /**
   * @remarks
   * The required customer request correlation ID. Exactly one value is allowed, matching `[A-Za-z0-9._:-]{1,128}`. The server-reserved prefix `gw-ingress-` cannot be used. It is used only to correlate this call, and is not an order ID or an idempotency token.
   * 
   * This parameter is required.
   * 
   * @example
   * open-service-001
   */
  xRequestId?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      xGWAccess: 'X-GW-Access',
      xGWNonce: 'X-GW-Nonce',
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

