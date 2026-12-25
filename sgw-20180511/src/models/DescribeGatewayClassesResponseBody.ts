// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayClassesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The gateway editions. The gateway specifications are separated by commas (,). Valid values:
   * 
   * *   Basic: the Basic edition
   * *   Standard: the Standard edition
   * *   Enhanced: the Enhanced edition
   * *   Advanced: the Performance Optimized edition
   * 
   * @example
   * Basic,Standard,Enhanced,Advanced
   */
  classes?: string;
  /**
   * @remarks
   * The status code. The status code 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  code?: string;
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
   * EC3D33E5-0F6B-4D1B-9B35-59A71EB3FA50
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      classes: 'Classes',
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      classes: 'string',
      code: 'string',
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

