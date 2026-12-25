// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateIDEEventResultRequest extends $dara.Model {
  /**
   * @remarks
   * The result of the extension\"s check of the current extension point event. Valid values:
   * 
   * - OK: The event passes the extension\"s check.
   * - FAIL: The event fails the extension\"s check. You must view and handle the error promptly to avoid affecting the normal execution of subsequent programs.
   * - WARN: The event passes the extension\"s check, but a warning is generated.
   * 
   * @example
   * OK
   */
  checkResult?: string;
  /**
   * @remarks
   * The summary information of the check performed by the extension on the current extension point event. This information is displayed on your current development page. When a warning is generated or the check fails, you can use this summary information to quickly locate the cause.
   * 
   * @example
   * Succeeded
   */
  checkResultTip?: string;
  /**
   * @remarks
   * The unique identifier of the extension. You can log on to the [DataWorks console](https://workbench.data.aliyun.com/console) and go to the Extensions tab of the Open Platform to view the identifier.
   * 
   * @example
   * 8abcb91f-d266-4073-b907-2ed670378ed1
   */
  extensionCode?: string;
  /**
   * @remarks
   * The message ID of the DataWorks open message. After an extension point event is triggered, you can obtain the message ID from the received event message.
   * 
   * <props="china">For the message format, refer to [Message format](https://help.aliyun.com/document_detail/215367.html).
   * 
   * @example
   * 8abcb91f-d266-4073-b907-2ed670378ed1
   */
  messageId?: string;
  static names(): { [key: string]: string } {
    return {
      checkResult: 'CheckResult',
      checkResultTip: 'CheckResultTip',
      extensionCode: 'ExtensionCode',
      messageId: 'MessageId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkResult: 'string',
      checkResultTip: 'string',
      extensionCode: 'string',
      messageId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

