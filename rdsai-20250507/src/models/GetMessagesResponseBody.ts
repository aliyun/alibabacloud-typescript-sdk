// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMessagesResponseBodyDataEvents extends $dara.Model {
  /**
   * @remarks
   * The tool invocation approval status.
   * 
   * @example
   * pending
   */
  approvalStatus?: string;
  /**
   * @remarks
   * The tool invocation ID.
   * 
   * @example
   * call-example
   */
  callId?: string;
  /**
   * @remarks
   * The conversation ID.
   * 
   * @example
   * conversation-example
   */
  conversationId?: string;
  /**
   * @remarks
   * The tool invocation description.
   * 
   * @example
   * Search ContextDB records
   */
  description?: string;
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * message-example
   */
  messageId?: string;
  /**
   * @remarks
   * The tool approval round ID.
   * 
   * @example
   * round-example
   */
  roundId?: string;
  /**
   * @remarks
   * The tool invocation parameters.
   * 
   * @example
   * {"query": "实例磁盘使用率"}
   */
  toolArguments?: { [key: string]: any };
  /**
   * @remarks
   * The tool name.
   * 
   * @example
   * contextdb.search
   */
  toolName?: string;
  /**
   * @remarks
   * The content carried by the event. The content varies based on the event type.
   * 
   * @example
   * The user asks about the storage expansion method for instance pgm-example12345678 (PostgreSQL, cn-hangzhou). First retrieve relevant documents, then query the instance configuration.
   * 
   * The current session is in read-only mode, providing only operation instructions without executing changes
   */
  answer?: string;
  /**
   * @remarks
   * The event type. For example, thinking indicates a thinking event.
   * 
   * @example
   * thinking
   */
  event?: string;
  static names(): { [key: string]: string } {
    return {
      approvalStatus: 'ApprovalStatus',
      callId: 'CallId',
      conversationId: 'ConversationId',
      description: 'Description',
      messageId: 'MessageId',
      roundId: 'RoundId',
      toolArguments: 'ToolArguments',
      toolName: 'ToolName',
      answer: 'answer',
      event: 'event',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalStatus: 'string',
      callId: 'string',
      conversationId: 'string',
      description: 'string',
      messageId: 'string',
      roundId: 'string',
      toolArguments: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      toolName: 'string',
      answer: 'string',
      event: 'string',
    };
  }

  validate() {
    if(this.toolArguments) {
      $dara.Model.validateMap(this.toolArguments);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMessagesResponseBodyDataMessageFiles extends $dara.Model {
  /**
   * @remarks
   * The ID of the message attachment record.
   * 
   * @example
   * ac6bff58-75b7-43b2-8149-7dcc1c57cf11
   */
  id?: string;
  /**
   * @remarks
   * The link used to preview the attachment.
   * 
   * @example
   * https://example.com/3493759g.png?x-oss-date=20260102T030405Z&x-oss-expires=723&x-oss-signature-version=OSS4********A256&x-oss-credential=PC******zb&x-oss-signature=
   */
  previewUrl?: string;
  /**
   * @remarks
   * The attachment type. For example, image indicates an image.
   * 
   * @example
   * image
   */
  type?: string;
  /**
   * @remarks
   * The uploaded file ID.
   * 
   * @example
   * file-example
   */
  uploadFileId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      previewUrl: 'PreviewUrl',
      type: 'Type',
      uploadFileId: 'UploadFileId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      previewUrl: 'string',
      type: 'string',
      uploadFileId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMessagesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The reply.
   * 
   * @example
   * The disk usage of instance rm-bp14as9914vd3**** is 23%, so no expansion is required at this time. If you need to view the detailed configuration or performance monitoring of a specific instance, or perform other operations, let me know
   */
  answer?: string;
  /**
   * @remarks
   * The conversation ID.
   * 
   * @example
   * 9cbbe885-b240-4803-9d15-6781a3fd****
   */
  conversationId?: string;
  /**
   * @remarks
   * The time when the message was created. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1763986004
   */
  createdAt?: string;
  /**
   * @remarks
   * The list of events.
   */
  events?: GetMessagesResponseBodyDataEvents[];
  /**
   * @remarks
   * The feedback.
   * 
   * @example
   * like
   */
  feedback?: string;
  /**
   * @remarks
   * The time when the message generation was completed. The value is a UNIX timestamp in seconds. This field is empty if the generation is not complete.
   * 
   * @example
   * 1767323076
   */
  generationFinishedAt?: string;
  /**
   * @remarks
   * The time when the message started to be generated. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1767323045
   */
  generationStartedAt?: string;
  /**
   * @remarks
   * The message generation status. For example, completed indicates that the generation is complete.
   * 
   * @example
   * completed
   */
  generationStatus?: string;
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * 84dc9f9b-424a-404d-9c36-35e9d000****
   */
  id?: string;
  /**
   * @remarks
   * The ID of the last sent streaming event. You can use this ID to identify the output progress.
   * 
   * @example
   * 5561345587003-4
   */
  lastSentEntryId?: string;
  /**
   * @remarks
   * The list of attachments associated with this message.
   */
  messageFiles?: GetMessagesResponseBodyDataMessageFiles[];
  /**
   * @remarks
   * The query statement.
   * 
   * @example
   * What is the disk usage of instance rm-bp14as9914vd3****, and does it need to be expanded?
   */
  query?: string;
  /**
   * @remarks
   * The retrieved resources.
   */
  retrieverResources?: any[];
  /**
   * @remarks
   * The streaming output ID used during message generation. This field can be empty.
   * 
   * @example
   * xa:stream:msg:7f4a9b2c-63de-4e81-9a27-5cb8d103e6f2
   */
  streamKey?: string;
  static names(): { [key: string]: string } {
    return {
      answer: 'Answer',
      conversationId: 'ConversationId',
      createdAt: 'CreatedAt',
      events: 'Events',
      feedback: 'Feedback',
      generationFinishedAt: 'GenerationFinishedAt',
      generationStartedAt: 'GenerationStartedAt',
      generationStatus: 'GenerationStatus',
      id: 'Id',
      lastSentEntryId: 'LastSentEntryId',
      messageFiles: 'MessageFiles',
      query: 'Query',
      retrieverResources: 'RetrieverResources',
      streamKey: 'StreamKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      answer: 'string',
      conversationId: 'string',
      createdAt: 'string',
      events: { 'type': 'array', 'itemType': GetMessagesResponseBodyDataEvents },
      feedback: 'string',
      generationFinishedAt: 'string',
      generationStartedAt: 'string',
      generationStatus: 'string',
      id: 'string',
      lastSentEntryId: 'string',
      messageFiles: { 'type': 'array', 'itemType': GetMessagesResponseBodyDataMessageFiles },
      query: 'string',
      retrieverResources: { 'type': 'array', 'itemType': 'any' },
      streamKey: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.events)) {
      $dara.Model.validateArray(this.events);
    }
    if(Array.isArray(this.messageFiles)) {
      $dara.Model.validateArray(this.messageFiles);
    }
    if(Array.isArray(this.retrieverResources)) {
      $dara.Model.validateArray(this.retrieverResources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMessagesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query results.
   */
  data?: GetMessagesResponseBodyData[];
  /**
   * @remarks
   * Indicates whether there is a next page.
   * 
   * @example
   * true
   */
  hasMore?: boolean;
  /**
   * @remarks
   * The maximum number of query results.
   * 
   * @example
   * 100
   */
  limit?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * FE9C65D7-930F-57A5-A207-8C396329****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      hasMore: 'HasMore',
      limit: 'Limit',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': GetMessagesResponseBodyData },
      hasMore: 'boolean',
      limit: 'number',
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

