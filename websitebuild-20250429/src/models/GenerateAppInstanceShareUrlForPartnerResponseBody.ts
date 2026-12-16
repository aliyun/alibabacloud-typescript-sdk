// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateAppInstanceShareUrlForPartnerResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * Returned only when the status is READY. The expiration time of the share URL, which is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1797436800000
   */
  expireTime?: number;
  /**
   * @remarks
   * The build failure description returned when the status is FAILED. You can use this description to provide feedback to the customer about the failure.
   * 
   * @example
   * The current preview build failed. Generate the share preview again
   */
  failureReason?: string;
  /**
   * @remarks
   * The publish order ID of the current PC preview. Use this ID and the BizId of the same site to continue querying during the build process.
   * 
   * @example
   * 801234567890123456
   */
  publishOrderId?: number;
  /**
   * @remarks
   * Returned only when the status is READY. The complete PC build preview URL that contains the access token. Protect the access URL and token, and do not write them to logs.
   * 
   * @example
   * https://preview.example.com/build/801234567890123456?token=demo-only
   */
  shareUrl?: string;
  /**
   * @remarks
   * The build status. PUBLISHING indicates that the build is still in progress and you should continue to query by using the original ID. READY indicates that the preview is ready to be shared. FAILED indicates that the current build failed and you can read FailureReason for details.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * Returned only when the status is READY. The temporary share short URL that points to the same build preview.
   * 
   * @example
   * https://share.example.com/p/7qQ92mn
   */
  tempShortUrl?: string;
  static names(): { [key: string]: string } {
    return {
      expireTime: 'ExpireTime',
      failureReason: 'FailureReason',
      publishOrderId: 'PublishOrderId',
      shareUrl: 'ShareUrl',
      status: 'Status',
      tempShortUrl: 'TempShortUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expireTime: 'number',
      failureReason: 'string',
      publishOrderId: 'number',
      shareUrl: 'string',
      status: 'string',
      tempShortUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GenerateAppInstanceShareUrlForPartnerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The build status, original publish order ID, and conditionally returned share result of the PC share preview.
   */
  module?: GenerateAppInstanceShareUrlForPartnerResponseBodyModule;
  /**
   * @remarks
   * The unique identifier of the current OpenAPI request, which is used to troubleshoot the call result.
   * 
   * @example
   * 4F795B1E-6214-4B2F-8D98-308C1CD0A6DA
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      module: 'Module',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      module: GenerateAppInstanceShareUrlForPartnerResponseBodyModule,
      requestId: 'string',
    };
  }

  validate() {
    if(this.module && typeof (this.module as any).validate === 'function') {
      (this.module as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

