// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMessageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The message content.
   * 
   * @example
   * {********}
   */
  messageContent?: string;
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * m-123***7890
   */
  messageId?: string;
  /**
   * @remarks
   * The message level.
   * 
   * @example
   * WARNING
   */
  messageLevel?: string;
  /**
   * @remarks
   * The message name.
   * 
   * @example
   * MyMessage
   */
  messageName?: string;
  /**
   * @remarks
   * The message source ID.
   * 
   * @example
   * p-123***7890
   */
  messageSourceId?: string;
  /**
   * @remarks
   * The message source region ID.
   * 
   * @example
   * cn-hangzhou
   */
  messageSourceRegionId?: string;
  /**
   * @remarks
   * The message source type.
   * 
   * @example
   * PROTECTION_POLICY
   */
  messageSourceType?: string;
  /**
   * @remarks
   * The message time. This value is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1740019609
   */
  messageTime?: number;
  /**
   * @remarks
   * The message type.
   * 
   * @example
   * SUB_PROTECTION_POLICY_MODIFIED
   */
  messageType?: string;
  static names(): { [key: string]: string } {
    return {
      messageContent: 'MessageContent',
      messageId: 'MessageId',
      messageLevel: 'MessageLevel',
      messageName: 'MessageName',
      messageSourceId: 'MessageSourceId',
      messageSourceRegionId: 'MessageSourceRegionId',
      messageSourceType: 'MessageSourceType',
      messageTime: 'MessageTime',
      messageType: 'MessageType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messageContent: 'string',
      messageId: 'string',
      messageLevel: 'string',
      messageName: 'string',
      messageSourceId: 'string',
      messageSourceRegionId: 'string',
      messageSourceType: 'string',
      messageTime: 'number',
      messageType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMessageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: GetMessageResponseBodyData;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 8724BC18-904D-5A0D-BFF4-F0554F0037E7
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
      data: GetMessageResponseBodyData,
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

