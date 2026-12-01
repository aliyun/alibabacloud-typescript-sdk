// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSitePairResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1637293095
   */
  createdTime?: number;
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
   * The primary site ID.
   * 
   * @example
   * si-0001jntih0phb0i2w1ya
   */
  primarySiteId?: string;
  /**
   * @remarks
   * The primary site name.
   * 
   * @example
   * Hangzhou Zone F
   */
  primarySiteName?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 700F1972-16A2-5639-A937-D2A6D61557B8
   */
  requestId?: string;
  /**
   * @remarks
   * The secondary site ID.
   * 
   * @example
   * si-0007rvzart0a2wpup82m
   */
  secondarySiteId?: string;
  /**
   * @remarks
   * The secondary site name.
   * 
   * @example
   * Hangzhou Zone D
   */
  secondarySiteName?: string;
  /**
   * @remarks
   * The site pair ID.
   * 
   * @example
   * s-000j6lhiuvdqakqa6k7l
   */
  sitePairId?: string;
  /**
   * @remarks
   * The site pair type.
   * 
   * @example
   * cloud2cloud
   */
  sitePairType?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * The version number.
   * 
   * @example
   * 3.7.3
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      createdTime: 'CreatedTime',
      message: 'Message',
      primarySiteId: 'PrimarySiteId',
      primarySiteName: 'PrimarySiteName',
      requestId: 'RequestId',
      secondarySiteId: 'SecondarySiteId',
      secondarySiteName: 'SecondarySiteName',
      sitePairId: 'SitePairId',
      sitePairType: 'SitePairType',
      success: 'Success',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      createdTime: 'number',
      message: 'string',
      primarySiteId: 'string',
      primarySiteName: 'string',
      requestId: 'string',
      secondarySiteId: 'string',
      secondarySiteName: 'string',
      sitePairId: 'string',
      sitePairType: 'string',
      success: 'boolean',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

