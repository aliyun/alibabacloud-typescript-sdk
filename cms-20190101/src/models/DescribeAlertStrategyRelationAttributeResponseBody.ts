// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertStrategyRelation } from "./AlertStrategyRelation";


export class DescribeAlertStrategyRelationAttributeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business result code. The string `200` is returned when the request is processed successfully. The success example for this field and the failure example with the business code `400` for `Message` correspond to two separate requests when you invoke the API. For success messages, refer to the response returned when you successfully invoke the API. The mixed example assembled by the supporting tool is provided only to demonstrate the values of each field.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The association record between the alert rule and the notification policy, which includes the alert rule name and the notification policy UUID.
   */
  data?: AlertStrategyRelation;
  /**
   * @remarks
   * The error message returned when the request fails. This field is usually omitted when the business processing succeeds. The field example applies to a parameter validation failure scenario where the HTTP status code is 200 and the business code is the string `400`. The business field snippet in this failure response is `{"Code":"400","Message":"invalid request paramter"}`.
   * 
   * @example
   * invalid request paramter
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 12A3B456-C789-4D01-A2EF-3A45BC6DE789
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is processed successfully. A value of true indicates success, and a value of false indicates failure.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: AlertStrategyRelation,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

