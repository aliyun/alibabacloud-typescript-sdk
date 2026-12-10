// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefreshAgentFileUsageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The identifier of the capacity refresh, which can be used to match the refresh in subsequent usage queries.
   * 
   * @example
   * r1
   */
  refreshId?: string;
  static names(): { [key: string]: string } {
    return {
      refreshId: 'refreshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      refreshId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RefreshAgentFileUsageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business result code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The business result of refreshing the file space usage of the agent.
   */
  data?: RefreshAgentFileUsageResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned by the operation.
   * 
   * @example
   * 202
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The description of the call result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to locate the call record.
   * 
   * @example
   * req-example
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: RefreshAgentFileUsageResponseBodyData,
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

