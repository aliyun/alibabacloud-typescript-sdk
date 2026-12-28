// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTopicResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the topic was created. The time is in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2022-08-01 20:05:50
   * 
   * @deprecated
   */
  createTime?: string;
  /**
   * @remarks
   * The time when the topic was created.
   * 
   * @example
   * 1794464884946
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The ID of the instance to which the topic belongs.
   * 
   * @example
   * rmq-cn-7e22ody****
   */
  instanceId?: string;
  /**
   * @remarks
   * The expiration time of the lite topic, in minutes.
   * 
   * @example
   * 60
   */
  liteTopicExpiration?: number;
  /**
   * @remarks
   * The maximum transactions per second (TPS) for sending messages.
   * 
   * @example
   * 1000
   */
  maxSendTps?: number;
  /**
   * @remarks
   * The message type of the topic.
   * 
   * @example
   * NORMAL
   */
  messageType?: string;
  /**
   * @remarks
   * The maximum message priority allowed for the topic. Valid values: 0 to 9. A larger value indicates a higher priority.
   * 
   * @example
   * 9
   */
  priority?: number;
  /**
   * @remarks
   * The ID of the region to which the instance belongs.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The remarks for the topic.
   * 
   * @example
   * This is the remark for test.
   */
  remark?: string;
  /**
   * @remarks
   * The status of the topic. Valid values:
   * - RUNNING: The topic is running.
   * - CREATING: The topic is being created.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The name of the topic.
   * 
   * @example
   * topic_test
   */
  topicName?: string;
  /**
   * @remarks
   * The time when the topic was last updated. The time is in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2022-08-01 20:05:50
   * 
   * @deprecated
   */
  updateTime?: string;
  /**
   * @remarks
   * The time when the topic was last updated.
   * 
   * @example
   * 1794464884946
   */
  updateTimestamp?: number;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      createTimestamp: 'createTimestamp',
      instanceId: 'instanceId',
      liteTopicExpiration: 'liteTopicExpiration',
      maxSendTps: 'maxSendTps',
      messageType: 'messageType',
      priority: 'priority',
      regionId: 'regionId',
      remark: 'remark',
      status: 'status',
      topicName: 'topicName',
      updateTime: 'updateTime',
      updateTimestamp: 'updateTimestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      createTimestamp: 'number',
      instanceId: 'string',
      liteTopicExpiration: 'number',
      maxSendTps: 'number',
      messageType: 'string',
      priority: 'number',
      regionId: 'string',
      remark: 'string',
      status: 'string',
      topicName: 'string',
      updateTime: 'string',
      updateTimestamp: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTopicResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * Topic.NotFound
   */
  code?: string;
  /**
   * @remarks
   * The response data.
   */
  data?: GetTopicResponseBodyData;
  /**
   * @remarks
   * The dynamic error code.
   * 
   * @example
   * TopicName
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message.
   * 
   * @example
   * topicName
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 400
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The topic cannot be found.
   */
  message?: string;
  /**
   * @remarks
   * The request ID. Each request ID is unique and can be used for troubleshooting.
   * 
   * @example
   * AF9A8B10-C426-530F-A0DD-96320B39****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      dynamicCode: 'dynamicCode',
      dynamicMessage: 'dynamicMessage',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetTopicResponseBodyData,
      dynamicCode: 'string',
      dynamicMessage: 'string',
      httpStatusCode: 'number',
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

