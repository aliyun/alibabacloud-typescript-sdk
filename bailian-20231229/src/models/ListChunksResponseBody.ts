// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListChunksResponseBodyDataNodes extends $dara.Model {
  /**
   * @remarks
   * <props="china">
   * 
   * The metadata map of the text chunk.
   * 
   * > The file_path field in the metadata map of a document search knowledge base is meaningless. Do not use it in your business code.
   * 
   * > When you retrieve a document search knowledge base, if a chunk contains an image, the image URL is returned in the image_url field of the metadata map, along with an expiration time.
   * 
   * > When you retrieve an audio/video search knowledge base, if a chunk contains audio, the audio URL is returned in the audio_url field of the metadata map, along with an expiration time.
   * 
   * > When you retrieve an audio/video search knowledge base, if a chunk contains a video, the video URL is returned in the video_url field of the metadata map, along with an expiration time.
   * 
   * 
   * <props="intl">
   * 
   * The metadata map of the text chunk.
   * 
   * > The file_path field in the metadata map of a document search knowledge base is meaningless. Do not use it in your business code.
   * 
   * > When you retrieve a document search knowledge base, if a chunk contains an image, the image URL is returned in the image_url field of the metadata map, along with an expiration time.
   * 
   * @example
   * {
   *   "file_path": "https://bailian-***",
   *   "parent": "Alibaba Cloud Model Studio is a one-stop platform for large model development and application building. Both developers and business personnel can deeply participate in the design and building of large model applications. Through simple interface operations, you can develop a large model application in 5 minutes or train a dedicated model in a few hours, allowing you to focus more on application innovation.",
   *   "is_displayed_chunk_content": "true",
   *   "image_url": [],
   *   "nid": "83***",
   *   "source": "0",
   *   "_score": 0,
   *   "title": "",
   *   "doc_id": "file_24e***",
   *   "content": "Alibaba Cloud Model Studio is a one-stop platform for large model development and application building. Both developers and business personnel can deeply participate in the design and building of large model applications. Through simple interface operations, you can develop a large model application in 5 minutes or train a dedicated model in a few hours, allowing you to focus more on application innovation.",
   *   "_rc_score": 0,
   *   "workspace_id": "llm-zna***",
   *   "hier_title": "",
   *   "doc_name": "What is Alibaba Cloud Model Studio",
   *   "pipeline_id": "j6b***",
   *   "_id": "llm-zna5***"
   * }
   */
  metadata?: any;
  /**
   * @remarks
   * The similarity score of the text chunk.
   * 
   * @example
   * 0
   */
  score?: number;
  /**
   * @remarks
   * The content of the text chunk.
   * 
   * @example
   * Alibaba Cloud Model Studio is a one-stop platform for large model development and application building. Both developers and business personnel can deeply participate in the design and building of large model applications. Through simple interface operations, you can develop a large model application in 5 minutes or train a dedicated model in a few hours, allowing you to focus more on application innovation
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      metadata: 'Metadata',
      score: 'Score',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metadata: 'any',
      score: 'number',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListChunksResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of text chunks.
   */
  nodes?: ListChunksResponseBodyDataNodes[];
  /**
   * @remarks
   * The total number of returned results.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      nodes: 'Nodes',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodes: { 'type': 'array', 'itemType': ListChunksResponseBodyDataNodes },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.nodes)) {
      $dara.Model.validateArray(this.nodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListChunksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * Index.InvalidParameter
   */
  code?: string;
  /**
   * @remarks
   * The response data.
   */
  data?: ListChunksResponseBodyData;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Required parameter(%s) missing or invalid, please check the request parameters.
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8F97A63B-xxxx-527F-9D6E-467B6A7E8CF1
   */
  requestId?: string;
  /**
   * @remarks
   * The status code returned by the operation.
   * 
   * @example
   * 200
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful. Valid values:
   * - true: The operation is successful.
   * - false: The operation fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListChunksResponseBodyData,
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

