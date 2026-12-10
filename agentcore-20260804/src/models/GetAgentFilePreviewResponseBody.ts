// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentFilePreviewResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The plain text content of the previewed file.
   * 
   * @example
   * # Agent Files
   */
  content?: string;
  /**
   * @remarks
   * The path of the entry in the selected file space. Directory paths end with a forward slash (/).
   * 
   * @example
   * /data/notes.txt
   */
  path?: string;
  /**
   * @remarks
   * Indicates whether only a portion of the file content is returned.
   * 
   * @example
   * false
   */
  truncated?: boolean;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      path: 'path',
      truncated: 'truncated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      path: 'string',
      truncated: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentFilePreviewResponseBody extends $dara.Model {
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
   * The business result of previewing the text file of the agent.
   */
  data?: GetAgentFilePreviewResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned by the operation.
   * 
   * @example
   * 200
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
      data: GetAgentFilePreviewResponseBodyData,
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

