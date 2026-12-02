// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySmsTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request status code.
   * 
   * - A value of OK indicates that the request is successful.
   * - For other error codes, see [Error codes](https://help.aliyun.com/document_detail/101346.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The time when the SMS template was created.
   * 
   * @example
   * 2024-06-03 10:02:34
   */
  createDate?: string;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The template review remark.
   * 
   * - If the review status is **Approved** or **Under review**, Reason returns "No review remark".
   * - If the review status is **Rejected**, Reason returns the specific cause of the rejection.
   * 
   * @example
   * No review remark
   */
  reason?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0A974B78-02BF-4C79-ADF3-90CFBA1B55B1
   */
  requestId?: string;
  /**
   * @remarks
   * The SMS template code.
   * 
   * @example
   * SMS_1525****
   */
  templateCode?: string;
  /**
   * @remarks
   * The SMS template content.
   * 
   * @example
   * Dear member! Alibaba Cloud SMS wishes you a Happy New Year!
   */
  templateContent?: string;
  /**
   * @remarks
   * The SMS template name.
   * 
   * @example
   * SMS notification
   */
  templateName?: string;
  /**
   * @remarks
   * The template review status. Valid values:
   * 
   * - **0**: Under review.
   * - **1**: Approved.
   * - **2**: Rejected. The cause of the failure is returned. Refer to [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html), call the [ModifySmsTemplate](https://help.aliyun.com/document_detail/419287.html) API operation, or modify the SMS template on the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page.
   * - **10**: Review canceled.
   * 
   * @example
   * 0
   */
  templateStatus?: number;
  /**
   * @remarks
   * The SMS type. Valid values:
   * 
   * - **0**: Verification code.
   * - **1**: SMS notification.
   * - **2**: Promotional message.
   * - **3**: International and Hong Kong, Macao, and Taiwan message.
   * 
   * @example
   * 1
   */
  templateType?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      createDate: 'CreateDate',
      message: 'Message',
      reason: 'Reason',
      requestId: 'RequestId',
      templateCode: 'TemplateCode',
      templateContent: 'TemplateContent',
      templateName: 'TemplateName',
      templateStatus: 'TemplateStatus',
      templateType: 'TemplateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      createDate: 'string',
      message: 'string',
      reason: 'string',
      requestId: 'string',
      templateCode: 'string',
      templateContent: 'string',
      templateName: 'string',
      templateStatus: 'number',
      templateType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

