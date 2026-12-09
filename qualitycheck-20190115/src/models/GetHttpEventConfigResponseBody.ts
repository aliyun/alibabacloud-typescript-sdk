// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHttpEventConfigResponseBodyDataEventConfig extends $dara.Model {
  /**
   * @remarks
   * The appeal event.
   * 
   * @example
   * true
   */
  complaintHandledEvent?: boolean;
  /**
   * @remarks
   * The file review event.
   * 
   * @example
   * true
   */
  fileReviewedEvent?: boolean;
  /**
   * @remarks
   * The real-time quality inspection completion event.
   * 
   * @example
   * true
   */
  syncTaskCompleteEvent?: boolean;
  /**
   * @remarks
   * The offline quality inspection completion event.
   * 
   * @example
   * true
   */
  taskCompleteEvent?: boolean;
  static names(): { [key: string]: string } {
    return {
      complaintHandledEvent: 'ComplaintHandledEvent',
      fileReviewedEvent: 'FileReviewedEvent',
      syncTaskCompleteEvent: 'SyncTaskCompleteEvent',
      taskCompleteEvent: 'TaskCompleteEvent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      complaintHandledEvent: 'boolean',
      fileReviewedEvent: 'boolean',
      syncTaskCompleteEvent: 'boolean',
      taskCompleteEvent: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetHttpEventConfigResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The callback URL.
   * 
   * @example
   * http://123213.com
   */
  callbackUrl?: string;
  /**
   * @remarks
   * The collection of event subscription switches. Each field in the collection is a Boolean value. A value of true indicates that the corresponding event is subscribed to, and a value of false indicates that the event is not subscribed to.
   * 
   * @example
   * "eventConfig": { "taskCompleteEvent":true}
   */
  eventConfig?: GetHttpEventConfigResponseBodyDataEventConfig;
  /**
   * @remarks
   * The callback request method.
   * 
   * @example
   * GET
   */
  httpMethod?: string;
  /**
   * @remarks
   * Specifies whether HTTP callback push is enabled.
   * 
   * @example
   * true
   */
  switchFlag?: boolean;
  static names(): { [key: string]: string } {
    return {
      callbackUrl: 'CallbackUrl',
      eventConfig: 'EventConfig',
      httpMethod: 'HttpMethod',
      switchFlag: 'SwitchFlag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callbackUrl: 'string',
      eventConfig: GetHttpEventConfigResponseBodyDataEventConfig,
      httpMethod: 'string',
      switchFlag: 'boolean',
    };
  }

  validate() {
    if(this.eventConfig && typeof (this.eventConfig as any).validate === 'function') {
      (this.eventConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetHttpEventConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code. A value of 200 indicates success, and other values indicate failure. You can use this code to determine the cause of the failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The HTTP callback event configuration.
   */
  data?: GetHttpEventConfigResponseBodyData;
  /**
   * @remarks
   * The error details returned when the request fails, or "successful" when the request succeeds.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 9987D326-83D9-4A42-B9A5-0B27F9B40539
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. A value of true indicates success, and a value of false or null indicates failure.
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
      data: GetHttpEventConfigResponseBodyData,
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

