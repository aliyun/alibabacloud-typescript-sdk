// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddSharesToExpressSyncResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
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
   * The latency of the first full synchronization, in seconds.
   * 
   * @example
   * 719
   */
  mnsFullSyncDelay?: number;
  /**
   * @remarks
   * The internal endpoint of Simple Message Queue (formerly MNS) used by the express synchronization group.
   * 
   * @example
   * http://123.mns.cn-hangzhou-internal.aliyuncs.com/
   */
  mnsInnerEndpoint?: string;
  /**
   * @remarks
   * The public endpoint of Simple Message Queue (formerly MNS) used by the express synchronization group.
   * 
   * @example
   * http://123.mns.cn-hangzhou.aliyuncs.com/
   */
  mnsPublicEndpoint?: string;
  /**
   * @remarks
   * The Simple Message Queue (formerly MNS) queues used by the express synchronization group.
   * 
   * @example
   * sgw-express-sync-queue-gw-0009e51kabuoty9***-341604
   */
  mnsQueues?: string;
  /**
   * @remarks
   * The Simple Message Queue (formerly MNS) topic used by the express synchronization group.
   * 
   * @example
   * sgw-express-sync-topic-sync-0009e51kabuou08***
   */
  mnsTopic?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 1EDBC004-6B1C-4511-ACF5-0B4875BA3887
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
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * t-0001xv7je357xr6ql***
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      mnsFullSyncDelay: 'MnsFullSyncDelay',
      mnsInnerEndpoint: 'MnsInnerEndpoint',
      mnsPublicEndpoint: 'MnsPublicEndpoint',
      mnsQueues: 'MnsQueues',
      mnsTopic: 'MnsTopic',
      requestId: 'RequestId',
      success: 'Success',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      mnsFullSyncDelay: 'number',
      mnsInnerEndpoint: 'string',
      mnsPublicEndpoint: 'string',
      mnsQueues: 'string',
      mnsTopic: 'string',
      requestId: 'string',
      success: 'boolean',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

