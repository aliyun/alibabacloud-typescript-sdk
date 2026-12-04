// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChatResponseBodyAudioFrames extends $dara.Model {
  /**
   * @remarks
   * The error code that may be provided when audio processing fails.
   * 
   * @example
   * DOWNSTREAM_ERROR
   */
  code?: string;
  /**
   * @remarks
   * The Base64-encoded data of the audio frame. The value for the final frame can be an empty string.
   * 
   * @example
   * SUQz
   */
  data?: string;
  /**
   * @remarks
   * Specifies whether this is the last frame of the current audio stream.
   * 
   * @example
   * true
   */
  last?: boolean;
  /**
   * @remarks
   * The error description returned based on the actual error when audio processing fails.
   * 
   * @example
   * Speech synthesis is temporarily unavailable
   */
  message?: string;
  /**
   * @remarks
   * The ID used to correlate audio errors with the current business request.
   * 
   * @example
   * req-example-001
   */
  requestId?: string;
  /**
   * @remarks
   * The frame type. audio indicates an audio frame, and error indicates a processing failure.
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
   * The ID of the business request to which the current response belongs. When returned, it is consistent with communication.requestId in the request.
   * 
   * @example
   * req-example-001
   */
  requestId?: string;
  /**
   * @remarks
   * The optional integer that identifies the business response frame. It can be 0 for gateway multi-frame aggregation. It does not represent a sequence number that can sort all network frames, nor is it a session or request ID.
   * 
   * @example
   * 1
   */
  responseId?: number;
  /**
   * @remarks
   * The ID of the customer session to which the current response belongs.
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
   * The zero-based index, counted according to the original content array, including text blocks.
   * 
   * @example
   * 1
   */
  contentIndex?: number;
  /**
   * @remarks
   * Returned when a file name is available.
   * 
   * @example
   * cat.png
   */
  fileName?: string;
  /**
   * @remarks
   * The identifier of the input resource in the current round, used to associate the corresponding resource.
   * 
   * @example
   * ws_example_001
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource type corresponding to the original content block.
   * 
   * @example
   * image
   */
  type?: string;
  /**
   * @remarks
   * The accessible URL of the input resource in the current round.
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
   * Returned only when the response provides the processing results of the input resources in the current round.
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
   * The optional content, with a structure that varies based on the card type. Image and text cards may contain a list of resources.
   * 
   * @example
   * {"list":[{"imageUrl":"https://images.example.com/cat.png"}]}
   */
  content?: any;
  /**
   * @remarks
   * Associates with the card reference in the body. The same identifier represents the same card.
   * 
   * @example
   * image_waterfall_1
   */
  sourceSeq?: string;
  /**
   * @remarks
   * Selects the card display component based on the type.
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
   * The context title used to display the current process. For the processing status, refer to the status of the corresponding message.
   * 
   * @example
   * Issue analysis
   */
  barTitle?: string;
  /**
   * @remarks
   * The data structure varies based on the module type. In bar/progress, the thinking process uses body, tools and completion prompts use title, and materials or images retrieved during the process use docs and images respectively. For complete keys and examples, refer to the integration guide.
   * 
   * @example
   * {"body":"Analyzing the issue","status":"processing"}
   */
  content?: any;
  /**
   * @remarks
   * The list of structured content associated with the body, such as image and text cards, returned based on the message type.
   */
  multiLoad?: ChatResponseBodyDataMessagesMetaDataMultiLoad[];
  /**
   * @remarks
   * Associates updates of the same module based on the current request and sourceSeq. A new complete snapshot replaces the old snapshot.
   * 
   * @example
   * thinking-1
   */
  sourceSeq?: string;
  /**
   * @remarks
   * The process module type, such as bar_thinking, bar_tool, bar_think_finish, bar_ref_source_inline, or bar_image_inline. Select the display component based on the actual type.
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
   * The optional polymorphic content, parsed based on the mimeType. The multi_load/iframe content is typically a cumulative text snapshot, and subsequent frames update the current content. Process and card messages are handled according to their respective types. Do not force cast any content to a string.
   * 
   * @example
   * Images are as follows [(image_waterfall_1)]
   */
  content?: any;
  /**
   * @remarks
   * The optional and extensible message metadata. Body messages can provide cards through multiLoad. Process messages can include sourceSeq, type, barTitle, and content based on the type, which are used to associate and display the corresponding content.
   */
  metaData?: ChatResponseBodyDataMessagesMetaData;
  /**
   * @remarks
   * The message type. Parse the body, progress, optional signals, and follow-up questions based on this value. For common types, refer to the integration guide.
   * 
   * @example
   * multi_load/iframe
   */
  mimeType?: string;
  /**
   * @remarks
   * The optional message status, such as processing or complete. The complete status only ends the current message and does not replace the SSE event:complete. An HTTP 200 status code or a single message with the complete status is not sufficient to determine the success of the entire stream.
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
   * The optional business debugging information, which can be omitted or null. It may contain intentLabel in supported joint debugging scenarios. Read the specific structure and return timing based on the actual response.
   * 
   * @example
   * {"intentLabel":"image_search"}
   */
  debug?: any;
  /**
   * @remarks
   * The optional extension information attached to the business response. inputResources is an array of processing results for the input resources in the current round. Elements may contain contentIndex, type, resourceId, url, and fileName. contentIndex is the zero-based index of the original message content array, and text blocks are also counted.
   */
  extraInfo?: ChatResponseBodyDataExtraInfo;
  /**
   * @remarks
   * The optional array that may contain multiple body, process, or card messages. The multi_load/iframe text is a cumulative snapshot, and the full text is not repeatedly concatenated for each frame. Do not always retrieve only messages[0].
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
   * The optional error code, which can be a string or a number, indicating the specific error type of the service or agent. Programs should make judgments based on the code and not rely on the full text of the message. A numeric business code of 500 does not necessarily mean that the HTTP status code is 500.
   * 
   * @example
   * INVALID_REQUEST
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
   * The business request correlation ID for failed calls, used for troubleshooting.
   * 
   * @example
   * req-example-001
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
   * After HTTP audio output is enabled, the complete JSON can return audio frames in audioFrames. When type is audio, data is Base64-encoded audio data, and last is a Boolean identifier for the final frame. When type is error, it may contain code, requestId, and message. It can be empty or omitted when no audio is available.
   */
  audioFrames?: ChatResponseBodyAudioFrames[];
  /**
   * @remarks
   * The information used to correlate response frames with the original business request and session.
   */
  communication?: ChatResponseBodyCommunication;
  /**
   * @remarks
   * The optional business object, with fields appearing based on the actual response. For single-frame HTTP audio responses, the data field may also be a Base64 string directly. For the complete structure of polymorphic audio, refer to the operation description. Clients must not assume that all fixed fields are always present.
   */
  data?: ChatResponseBodyData;
  /**
   * @remarks
   * The optional error object. If it appears, treat the call as failed. During the preparation phase, an error HTTP status code and JSON can be returned. For identified business errors, HTTP 200 can be retained, and an error final frame can be used after the first SSE frame is submitted. Prioritize using the HTTP X-Request-Id for correlation.
   */
  error?: ChatResponseBodyError;
  /**
   * @remarks
   * The optional string or numeric value. A value of 0 indicates a successful business response. Non-zero or failure codes are treated as errors. The absence of this field does not automatically indicate a failure. You must comprehensively evaluate the error, HTTP status, and stream end frame.
   * 
   * @example
   * 0
   */
  errorCode?: any;
  /**
   * @remarks
   * The description corresponding to the top-level business status code in the response.
   * 
   * @example
   * success
   */
  errorMsg?: string;
  /**
   * @remarks
   * The optional business request correlation ID at the top level of the response. The POP request ID is provided by the x-acs-request-id response header.
   * 
   * @example
   * req-example-001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      audioFrames: 'audioFrames',
      communication: 'communication',
      data: 'data',
      error: 'error',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audioFrames: { 'type': 'array', 'itemType': ChatResponseBodyAudioFrames },
      communication: ChatResponseBodyCommunication,
      data: ChatResponseBodyData,
      error: ChatResponseBodyError,
      errorCode: 'any',
      errorMsg: 'string',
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

