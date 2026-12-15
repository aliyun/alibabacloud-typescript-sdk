// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCopilotHistoryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The text content of the chat.
   * 
   * @example
   * Specific reply content from Copilot
   */
  content?: string;
  /**
   * @remarks
   * The time of the chat record. The value is a string.
   * 
   * @example
   * 2024-09-02 10:02:39
   */
  time?: string;
  /**
   * @remarks
   * The sender of the message. Valid values: user (the user) and copilot (the chatbot).
   * 
   * @example
   * user
   * copilot
   */
  user?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      time: 'time',
      user: 'user',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      time: 'string',
      user: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCopilotHistoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * SysomOpenAPI.InvalidParameter
   */
  code?: string;
  /**
   * @remarks
   * The list of chat records. The length of the list is equal to the requested number. If the actual number of chat records is less than the requested number, the list contains only the actual chat records. Format: [{"user":"","content":"","question":"","time":""},{...}].
   */
  data?: GetCopilotHistoryResponseBodyData[];
  /**
   * @remarks
   * The error message. If code is Success, this field is empty. Otherwise, this field contains the error message of the request.
   * 
   * @example
   * SysomOpenAPIAssumeRoleException: EntityNotExist.Role The role not exists: acs:ram::xxxxx:role/aliyunserviceroleforsysom
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 2D693121-C925-5154-8DF6-C09A8B369822
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: { 'type': 'array', 'itemType': GetCopilotHistoryResponseBodyData },
      message: 'string',
      requestId: 'string',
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

