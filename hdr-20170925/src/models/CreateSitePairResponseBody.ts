// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSitePairResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the primary site.
   * 
   * @example
   * si-0001jntih0phb0i2w1ya
   */
  primarySiteId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D14F1EB0-30B7-5A38-92E7-C2D11077D5CA
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the secondary site.
   * 
   * @example
   * si-000imvpcegvbh6i5kd2u
   */
  secondarySiteId?: string;
  /**
   * @remarks
   * The site pair ID.
   * 
   * @example
   * s-000bvn4shsuhq4cph5i8
   */
  sitePairId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      primarySiteId: 'PrimarySiteId',
      requestId: 'RequestId',
      secondarySiteId: 'SecondarySiteId',
      sitePairId: 'SitePairId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      primarySiteId: 'string',
      requestId: 'string',
      secondarySiteId: 'string',
      sitePairId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

