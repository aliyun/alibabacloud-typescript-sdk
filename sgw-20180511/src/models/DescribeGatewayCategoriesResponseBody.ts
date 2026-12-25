// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayCategoriesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The gateway category. The following values are returned:
   * 
   * - Aliyun: Alibaba Cloud Cloud Storage Gateway.
   * - Apsara: hybrid cloud array gateway.
   * 
   * @example
   * Aliyun,Apsara
   */
  categories?: string;
  /**
   * @remarks
   * The status code. A value of 200 indicates that the request was successful. Other values indicate that the request failed.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The message that is returned.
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
   * 4DA9D8E2-2C27-5FD8-83D7-F0AA00C1****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. The following values are returned:
   * 
   * - true: The request was successful.
   * - false: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      categories: 'Categories',
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categories: 'string',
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

