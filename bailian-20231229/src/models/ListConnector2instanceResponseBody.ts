// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListConnector2InstanceResponseBodyDataInstanceList extends $dara.Model {
  /**
   * @remarks
   * The description of the connector connection instance.
   * 
   * @example
   * 123
   */
  description?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * inst_7127ac2ea3b3xxxxxxxxadfdd9_13673xxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the connection instance.
   * 
   * @example
   * test-instance-1772219375
   */
  instanceName?: string;
  /**
   * @remarks
   * app code
   * 
   * @example
   * YUQUE
   */
  toolkitCode?: string;
  /**
   * @remarks
   * The description of the application.
   * 
   * @example
   * 123
   */
  toolkitDescription?: string;
  /**
   * @remarks
   * The name of the application.
   * 
   * @example
   * yuque
   */
  toolkitName?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      instanceId: 'instanceId',
      instanceName: 'instanceName',
      toolkitCode: 'toolkitCode',
      toolkitDescription: 'toolkitDescription',
      toolkitName: 'toolkitName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      instanceId: 'string',
      instanceName: 'string',
      toolkitCode: 'string',
      toolkitDescription: 'string',
      toolkitName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListConnector2InstanceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether a next page is available.
   * 
   * @example
   * True
   */
  hasNext?: boolean;
  /**
   * @remarks
   * The list of instances.
   */
  instanceList?: ListConnector2InstanceResponseBodyDataInstanceList[];
  /**
   * @remarks
   * The maximum number of entries to return.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used for token-based pagination. Pass this token in a subsequent request to retrieve the next page.
   * 
   * @example
   * 4a05405025964b51bf6686230332dc30
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      hasNext: 'hasNext',
      instanceList: 'instanceList',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasNext: 'boolean',
      instanceList: { 'type': 'array', 'itemType': ListConnector2InstanceResponseBodyDataInstanceList },
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceList)) {
      $dara.Model.validateArray(this.instanceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListConnector2InstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * {
   *   "instanceList": [
   *     {
   *       "instanceId": "inst_7127ac2ea3b3xxxxxxxxadfdd9_13673xxx",
   *       "instanceName": "test-instance-1772219375",
   *       "description": "123",
   *       "toolkitName": "yuque",
   *       "toolkitCode": "YUQUE",
   *       "toolkitDescription": "123"
   *     }
   *   ],
   *   "hasNext": true,
   *   "maxResults": 20,
   *   "nextToken": "4a05405025964b51bf6686230332dc30"
   * }
   */
  data?: ListConnector2InstanceResponseBodyData;
  /**
   * @remarks
   * The message about the request result.
   * 
   * @example
   * Requests throttling triggered.
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 38F6F720-17DE-58B2-8AA0-B318A3ED8A85
   */
  requestId?: string;
  /**
   * @remarks
   * The status code returned by the API operation.
   * 
   * @example
   * 200
   */
  status?: string;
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
      message: 'message',
      requestId: 'requestId',
      status: 'status',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListConnector2InstanceResponseBodyData,
      message: 'string',
      requestId: 'string',
      status: 'string',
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

