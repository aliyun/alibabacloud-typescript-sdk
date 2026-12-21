// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChatResponseBodyAudioFrames extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * SERVER_ERROR
   */
  code?: string;
  /**
   * @remarks
   * The encoded audio data.
   * 
   * @example
   * SUQz
   */
  data?: string;
  /**
   * @remarks
   * Specifies whether this is the last audio frame.
   */
  last?: boolean;
  /**
   * @remarks
   * The error description.
   * 
   * @example
   * Speech synthesis is currently unavailable
   */
  message?: string;
  /**
   * @remarks
   * The business request correlation ID.
   * 
   * @example
   * chat-example-001
   */
  requestId?: string;
  /**
   * @remarks
   * The audio or error frame type.
   * 
   * @example
   * audio
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      last: 'last',
      message: 'message',
      requestId: 'requestId',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: 'string',
      last: 'boolean',
      message: 'string',
      requestId: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatResponseBodyCommunication extends $dara.Model {
  /**
   * @remarks
   * The same as the business request ID when present.
   * 
   * @example
   * chat-example-001
   */
  requestId?: string;
  /**
   * @remarks
   * The business response frame identifier.
   * 
   * @example
   * 1
   */
  responseId?: number;
  /**
   * @remarks
   * The session ID.
   * 
   * @example
   * session-example-001
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      responseId: 'responseId',
      sessionId: 'sessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      responseId: 'number',
      sessionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatResponseBodyDataExtraInfoInputResources extends $dara.Model {
  /**
   * @remarks
   * The position of the original content block.
   * 
   * @example
   * 1
   */
  contentIndex?: number;
  /**
   * @remarks
   * The file name of the input resource.
   * 
   * @example
   * cat.png
   */
  fileName?: string;
  /**
   * @remarks
   * The input resource ID.
   * 
   * @example
   * ws_example_001
   */
  resourceId?: string;
  /**
   * @remarks
   * The input resource type.
   * 
   * @example
   * image
   */
  type?: string;
  /**
   * @remarks
   * The accessible URL of the input resource.
   * 
   * @example
   * https://cdn.example.com/uploads/cat.png
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      contentIndex: 'contentIndex',
      fileName: 'fileName',
      resourceId: 'resourceId',
      type: 'type',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentIndex: 'number',
      fileName: 'string',
      resourceId: 'string',
      type: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatResponseBodyDataExtraInfo extends $dara.Model {
  /**
   * @remarks
   * The processing results of the input resources for this round.
   */
  inputResources?: ChatResponseBodyDataExtraInfoInputResources[];
  static names(): { [key: string]: string } {
    return {
      inputResources: 'inputResources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inputResources: { 'type': 'array', 'itemType': ChatResponseBodyDataExtraInfoInputResources },
    };
  }

  validate() {
    if(Array.isArray(this.inputResources)) {
      $dara.Model.validateArray(this.inputResources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatResponseBodyDataMessagesMetaDataMultiLoad extends $dara.Model {
  /**
   * @remarks
   * The card content.
   * 
   * @example
   * {"list":[{"imageUrl":"https://images.example.com/cat.png"}]}
   */
  content?: any;
  /**
   * @remarks
   * The card reference identifier.
   * 
   * @example
   * image_waterfall_1
   */
  sourceSeq?: string;
  /**
   * @remarks
   * The card type.
   * 
   * @example
   * image_waterfall
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      sourceSeq: 'sourceSeq',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'any',
      sourceSeq: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatResponseBodyDataMessagesMetaData extends $dara.Model {
  /**
   * @remarks
   * The display title of the process module.
   * 
   * @example
   * Issue analysis
   */
  barTitle?: string;
  /**
   * @remarks
   * The complete content snapshot of the process module.
   * 
   * @example
   * {"body":"Analyzing the issue","status":"processing"}
   */
  content?: any;
  /**
   * @remarks
   * The list of structured content associated with the body, such as image-text cards, returned by message type.
   */
  multiLoad?: ChatResponseBodyDataMessagesMetaDataMultiLoad[];
  /**
   * @remarks
   * The process module identifier within this request.
   * 
   * @example
   * thinking-1
   */
  sourceSeq?: string;
  /**
   * @remarks
   * The process module type.
   * 
   * @example
   * bar_thinking
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      barTitle: 'barTitle',
      content: 'content',
      multiLoad: 'multiLoad',
      sourceSeq: 'sourceSeq',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      barTitle: 'string',
      content: 'any',
      multiLoad: { 'type': 'array', 'itemType': ChatResponseBodyDataMessagesMetaDataMultiLoad },
      sourceSeq: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.multiLoad)) {
      $dara.Model.validateArray(this.multiLoad);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatResponseBodyDataMessages extends $dara.Model {
  /**
   * @remarks
   * The text or content of the corresponding message type.
   * 
   * @example
   * The image is as follows [(image_waterfall_1)]
   */
  content?: any;
  /**
   * @remarks
   * The extended metadata associated with this message.
   */
  metaData?: ChatResponseBodyDataMessagesMetaData;
  /**
   * @remarks
   * The message type.
   * 
   * @example
   * multi_load/iframe
   */
  mimeType?: string;
  /**
   * @remarks
   * The business message status.
   * 
   * @example
   * complete
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      metaData: 'metaData',
      mimeType: 'mimeType',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'any',
      metaData: ChatResponseBodyDataMessagesMetaData,
      mimeType: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.metaData && typeof (this.metaData as any).validate === 'function') {
      (this.metaData as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The optional public diagnostic information.
   * 
   * @example
   * {"intentLabel":"image_search"}
   */
  debug?: any;
  /**
   * @remarks
   * The business extended information, which may include inputResources.
   */
  extraInfo?: ChatResponseBodyDataExtraInfo;
  /**
   * @remarks
   * The list of messages returned in this business response or the current streaming response frame.
   */
  messages?: ChatResponseBodyDataMessages[];
  static names(): { [key: string]: string } {
    return {
      debug: 'debug',
      extraInfo: 'extraInfo',
      messages: 'messages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      debug: 'any',
      extraInfo: ChatResponseBodyDataExtraInfo,
      messages: { 'type': 'array', 'itemType': ChatResponseBodyDataMessages },
    };
  }

  validate() {
    if(this.extraInfo && typeof (this.extraInfo as any).validate === 'function') {
      (this.extraInfo as any).validate();
    }
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatResponseBodyError extends $dara.Model {
  /**
   * @remarks
   * The business error code for the client to identify the failure type.
   * 
   * @example
   * INVALID_REQUEST_ERROR
   */
  code?: any;
  /**
   * @remarks
   * The descriptive text of the business error.
   * 
   * @example
   * Invalid request parameters
   */
  message?: string;
  /**
   * @remarks
   * The request ID of the failed call, used to troubleshoot issues.
   * 
   * @example
   * chat-example-001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'any',
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatResponseBody extends $dara.Model {
  /**
   * @remarks
   * The optional list of audio frames in the response. This list can be empty or omitted when no audio is present.
   */
  audioFrames?: ChatResponseBodyAudioFrames[];
  /**
   * @remarks
   * The information used to associate the response frame with the original business request and session.
   */
  communication?: ChatResponseBodyCommunication;
  /**
   * @remarks
   * The business data returned in this response, including messages and optional extended information.
   */
  data?: ChatResponseBodyData;
  /**
   * @remarks
   * The error details returned when a business call fails.
   */
  error?: ChatResponseBodyError;
  /**
   * @remarks
   * The optional business request correlation ID. For the POP request ID, see x-acs-request-id.
   * 
   * @example
   * chat-example-001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      audioFrames: 'audioFrames',
      communication: 'communication',
      data: 'data',
      error: 'error',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audioFrames: { 'type': 'array', 'itemType': ChatResponseBodyAudioFrames },
      communication: ChatResponseBodyCommunication,
      data: ChatResponseBodyData,
      error: ChatResponseBodyError,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.audioFrames)) {
      $dara.Model.validateArray(this.audioFrames);
    }
    if(this.communication && typeof (this.communication as any).validate === 'function') {
      (this.communication as any).validate();
    }
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    if(this.error && typeof (this.error as any).validate === 'function') {
      (this.error as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

