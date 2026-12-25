// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAccountConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A value of 200 indicates success, and other status codes indicate errors.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * **[Deprecated]**.
   * 
   * @example
   * true
   */
  isSupportClientSideEncryption?: boolean;
  /**
   * @remarks
   * **[Deprecated]**.
   */
  isSupportElasticGatewayBeta?: boolean;
  /**
   * @remarks
   * Indicates whether the account supports gateway log monitoring. Valid values:
   * - true: Supported.
   * - false: Not supported.
   * 
   * @example
   * true
   */
  isSupportGatewayLogging?: boolean;
  /**
   * @remarks
   * **[Deprecated]**.
   * 
   * @example
   * false
   */
  isSupportServerSideEncryption?: boolean;
  /**
   * @remarks
   * The description of the request result.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * ADBBF2E5-3B01-54D3-B2CA-F09EBD48****
   */
  requestId?: string;
  /**
   * @remarks
   * The request result. Valid values:
   * 
   * - true: The request succeeded.
   * - false: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      isSupportClientSideEncryption: 'IsSupportClientSideEncryption',
      isSupportElasticGatewayBeta: 'IsSupportElasticGatewayBeta',
      isSupportGatewayLogging: 'IsSupportGatewayLogging',
      isSupportServerSideEncryption: 'IsSupportServerSideEncryption',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      isSupportClientSideEncryption: 'boolean',
      isSupportElasticGatewayBeta: 'boolean',
      isSupportGatewayLogging: 'boolean',
      isSupportServerSideEncryption: 'boolean',
      message: 'string',
      requestId: 'string',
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

