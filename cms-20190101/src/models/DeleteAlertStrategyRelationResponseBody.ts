// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAlertStrategyRelationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business return code. A value of `200` indicates success. Business logic failure may also occur under HTTP `200`. For example, when the region to which the account belongs does not match the requested region, the business code is the string `403`. The success example of this field and the failure example of `Message` correspond to two independent calls. For field examples concatenated by supporting tools, check them item by item. The success response is based on the return of the same successful call.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The name of the alert returned when the notification policy is successfully dissociated. The value is the same as the `AlertName` in the request.
   * 
   * @example
   * ecs-demo-cpu-001
   */
  data?: string;
  /**
   * @remarks
   * The error message returned when the business logic fails. This field is usually omitted when the business logic succeeds. The example for this field applies only to business logic failure scenarios under HTTP `200`. When `Code` is the string `403` and `Message` contains `does not belong to this region`, it indicates that the region to which the account belongs does not match the requested region.
   * 
   * @example
   * user 1234********5678 does not belong to this region 12***
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request. The field example shows a trace ID generated when the backend does not receive an upstream request ID.
   * 
   * @example
   * cms_1a234b56789c4d01a23456789abcdef0
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the business logic succeeded. A value of `true` indicates success, and a value of `false` indicates failure.
   * 
   * @example
   * true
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
      data: 'string',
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

