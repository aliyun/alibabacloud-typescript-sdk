// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOperatorTaskResponseBodyData extends $dara.Model {
  /**
   * @example
   * 2026-12-22T11:15:00+08:00
   */
  createdAt?: string;
  /**
   * @example
   * {"Code":"INVALID_ARGUMENT","Message":"unknown item_ids for task \"op_4d5e6f708192a3b4c5d6e7f89f1c2b3a\""}
   */
  error?: any;
  /**
   * @example
   * [
   *       {
   *         "Id": "item_0", "Status": "SUCCEEDED", "PolicyOutcome": "ALLOW",
   *         "Artifacts": [{"Kind":"image","Uri":"oss://bucket/mmkb-out/op_9f1c2b3a4d5e6f708192a3b4c5d6e7f8/item_0.png","Format":"png","Sha256":"3b1f2c8d9e0a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f9012345678","SizeBytes":18432}],
   *         "Data": {"width":150,"height":100,"format":"png"}, "ElapsedMs": 1200
   *       },
   *       {
   *         "Id": "item_b", "Status": "SUCCEEDED", "PolicyOutcome": "ALLOW",
   *         "Artifacts": [{"Kind":"image","Uri":"oss://bucket/mmkb-out/op_9f1c2b3a4d5e6f708192a3b4c5d6e7f8/item_b.png","Format":"png","Sha256":"a1b2c3d4e5f60718293a4b5c6d7e8f903b1f2c8d9e0a4b5c6d7e8f9012345678","SizeBytes":16200}],
   *         "Data": {"width":150,"height":90,"format":"png"}, "ElapsedMs": 1080
   *       }
   *     ]
   */
  items?: any;
  /**
   * @example
   * resize_image
   */
  operator?: string;
  /**
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @example
   * true
   */
  success?: boolean;
  /**
   * @example
   * {"Total":2,"Pending":0,"Running":0,"Succeeded":2,"Failed":0,"Cancelled":0,"Held":0}
   */
  summary?: any;
  /**
   * @example
   * op_9f1c2b3a4d5e6f708192a3b4c5d6e7f8
   */
  taskId?: string;
  /**
   * @example
   * tr_1a2b3c4d5e6f
   */
  traceId?: string;
  /**
   * @example
   * 2026-12-22T11:15:03+08:00
   */
  updatedAt?: string;
  /**
   * @example
   * {"ModelCalls":0,"PromptTokens":0,"CompletionTokens":0}
   */
  usage?: any;
  /**
   * @example
   * v1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'CreatedAt',
      error: 'Error',
      items: 'Items',
      operator: 'Operator',
      status: 'Status',
      success: 'Success',
      summary: 'Summary',
      taskId: 'TaskId',
      traceId: 'TraceId',
      updatedAt: 'UpdatedAt',
      usage: 'Usage',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      error: 'any',
      items: 'any',
      operator: 'string',
      status: 'string',
      success: 'boolean',
      summary: 'any',
      taskId: 'string',
      traceId: 'string',
      updatedAt: 'string',
      usage: 'any',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOperatorTaskResponseBody extends $dara.Model {
  data?: GetOperatorTaskResponseBodyData;
  /**
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetOperatorTaskResponseBodyData,
      requestId: 'string',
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

