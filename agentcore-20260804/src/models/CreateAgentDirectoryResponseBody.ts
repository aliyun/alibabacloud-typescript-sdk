// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentDirectoryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The type of the entry. FILE indicates a file, and DIRECTORY indicates a directory.
   * 
   * @example
   * DIRECTORY
   */
  kind?: string;
  /**
   * @remarks
   * The full path of the new directory in the selected file space.
   * 
   * @example
   * /data/archive/
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      kind: 'kind',
      path: 'path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      kind: 'string',
      path: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentDirectoryResponseBody extends $dara.Model {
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
   * The business result of creating an agent file directory.
   */
  data?: CreateAgentDirectoryResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned for the operation.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message of the call.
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
      data: CreateAgentDirectoryResponseBodyData,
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

