// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAllSwimmingLaneGroupResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of application IDs.
   * 
   * @example
   * abcde@abcde,abcde@abcde
   */
  appIds?: string;
  /**
   * @remarks
   * The end-to-end canary release mode. Valid values:
   * 
   * - 0: Route by request content.
   * 
   * - 1: Route by proportion.
   * 
   * @example
   * 0
   */
  canaryModel?: number;
  /**
   * @remarks
   * The type and ID of the entry application.
   * 
   * @example
   * mse:abcde@abcde
   */
  entryApp?: string;
  /**
   * @remarks
   * The ID of the swimlane group.
   * 
   * @example
   * 123
   */
  id?: number;
  /**
   * @remarks
   * The side where message canary release is enabled.
   * 
   * @example
   * Client
   */
  messageQueueFilterSide?: string;
  /**
   * @remarks
   * Specifies whether message canary release is enabled.
   * 
   * @example
   * true
   */
  messageQueueGrayEnable?: boolean;
  /**
   * @remarks
   * The name of the swimlane group.
   * 
   * @example
   * swimmingGroup
   */
  name?: string;
  /**
   * @remarks
   * The MSE namespace to which the swimlane belongs.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * ["/a"]
   */
  paths?: string;
  /**
   * @remarks
   * Specifies whether to record request details for end-to-end canary release observability.
   * 
   * @example
   * false
   */
  recordCanaryDetail?: boolean;
  /**
   * @remarks
   * The region.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The end-to-end canary release version. Valid values: 0 and 2 (recommended).
   * 
   * @example
   * 2
   */
  swimVersion?: number;
  /**
   * @remarks
   * The ID of the user to which the swimlane belongs.
   * 
   * @example
   * 12345
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      appIds: 'AppIds',
      canaryModel: 'CanaryModel',
      entryApp: 'EntryApp',
      id: 'Id',
      messageQueueFilterSide: 'MessageQueueFilterSide',
      messageQueueGrayEnable: 'MessageQueueGrayEnable',
      name: 'Name',
      namespace: 'Namespace',
      paths: 'Paths',
      recordCanaryDetail: 'RecordCanaryDetail',
      region: 'Region',
      swimVersion: 'SwimVersion',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appIds: 'string',
      canaryModel: 'number',
      entryApp: 'string',
      id: 'number',
      messageQueueFilterSide: 'string',
      messageQueueGrayEnable: 'boolean',
      name: 'string',
      namespace: 'string',
      paths: 'string',
      recordCanaryDetail: 'boolean',
      region: 'string',
      swimVersion: 'number',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAllSwimmingLaneGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The code, which is used only to synchronize with the success status.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The data overview.
   */
  data?: QueryAllSwimmingLaneGroupResponseBodyData[];
  /**
   * @remarks
   * The placeholder in the dynamic error message.
   * 
   * @example
   * The specified parameter is invalid.
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * mse-100-000
   */
  errorCode?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The returned message.
   * 
   * - If the request is successful, a success message is returned.
   * - If the request fails, an error message is returned.
   * 
   * @example
   * The request is processed successfully
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 54973C90-F379-4372-9AA5-053A3F7****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - true: The request is successful.
   * - false: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      dynamicMessage: 'DynamicMessage',
      errorCode: 'ErrorCode',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: { 'type': 'array', 'itemType': QueryAllSwimmingLaneGroupResponseBodyData },
      dynamicMessage: 'string',
      errorCode: 'string',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

