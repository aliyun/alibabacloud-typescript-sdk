// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetChunkResponseBodyDataLocation extends $dara.Model {
  /**
   * @remarks
   * The left, top, right, and bottom boundaries relative to the upper-left corner of the page in sequence. This field is omitted when the location cannot be determined.
   * 
   * @example
   * [50,80,850,620]
   */
  boxPx?: number[];
  /**
   * @remarks
   * The number of milliseconds relative to the start of the original media.
   * 
   * @example
   * 768000
   */
  endMs?: number;
  /**
   * @remarks
   * The 1-based sequence number of the image at the corresponding location.
   * 
   * @example
   * 1
   */
  figure?: number;
  /**
   * @remarks
   * The location type. page indicates a page, slide indicates a slide, paragraph indicates a paragraph, image indicates a full image, and time indicates a time interval.
   * 
   * @example
   * page
   */
  kind?: string;
  /**
   * @remarks
   * The millisecond position of the video frame matched by visual retrieval.
   * 
   * @example
   * 754000
   */
  matchedFrameMs?: number;
  /**
   * @remarks
   * The 1-based page number. This field is returned only when kind is page.
   * 
   * @example
   * 3
   */
  page?: number;
  /**
   * @remarks
   * The width and height in sequence. This field is omitted when the page cannot be located.
   * 
   * @example
   * [1200,1600]
   */
  pageSizePx?: number[];
  /**
   * @remarks
   * The 1-based paragraph number. This field is returned only when kind is paragraph.
   * 
   * @example
   * 5
   */
  paragraph?: number;
  /**
   * @remarks
   * The 1-based slide number. This field is returned only when kind is slide.
   * 
   * @example
   * 2
   */
  slide?: number;
  /**
   * @remarks
   * The number of milliseconds relative to the start of the original media.
   * 
   * @example
   * 750000
   */
  startMs?: number;
  static names(): { [key: string]: string } {
    return {
      boxPx: 'boxPx',
      endMs: 'endMs',
      figure: 'figure',
      kind: 'kind',
      matchedFrameMs: 'matchedFrameMs',
      page: 'page',
      pageSizePx: 'pageSizePx',
      paragraph: 'paragraph',
      slide: 'slide',
      startMs: 'startMs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      boxPx: { 'type': 'array', 'itemType': 'number' },
      endMs: 'number',
      figure: 'number',
      kind: 'string',
      matchedFrameMs: 'number',
      page: 'number',
      pageSizePx: { 'type': 'array', 'itemType': 'number' },
      paragraph: 'number',
      slide: 'number',
      startMs: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.boxPx)) {
      $dara.Model.validateArray(this.boxPx);
    }
    if(Array.isArray(this.pageSizePx)) {
      $dara.Model.validateArray(this.pageSizePx);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetChunkResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The asset to which the chunk belongs.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * The 1-based logical sequence number within the published asset. Re-chunking may change the sequence number. You must pass back the chunkToken of this item when editing.
   * 
   * @example
   * 1
   */
  chunkSeq?: number;
  /**
   * @remarks
   * The number of UTF-16 code units in the chunk content, following the ChunkSize metric of EB.
   * 
   * @example
   * 512
   */
  chunkSize?: number;
  /**
   * @remarks
   * The opaque token to be passed back as-is during updates. It is verified against the current published result at the beginning of the request. An error is reported if it has expired. It does not follow new results of concurrent publishing after a pure start or stop operation. Do not parse or generate it manually.
   * 
   * @example
   * ct-0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  chunkToken?: string;
  /**
   * @remarks
   * The chunk type. TEXT indicates text content, IMAGE indicates a standalone image or an image in a document, and AUDIO and VIDEO indicate audio and video clips. If omitted, it is processed as TEXT.
   * 
   * @example
   * IMAGE
   */
  chunkType?: string;
  /**
   * @remarks
   * The content of the currently published chunk.
   * 
   * @example
   * Welcome to the product
   */
  content?: string;
  /**
   * @remarks
   * The text source. OCR indicates recognized text, CAPTION indicates image captions, OCR_AND_CAPTION indicates a combination of both, ASR indicates transcription, SUBTITLE indicates subtitles, MIXED indicates multiple sources, and NONE indicates no text.
   * 
   * @example
   * OCR
   */
  contentSource?: string;
  /**
   * @remarks
   * The time in ISO 8601 UTC format.
   * 
   * @example
   * 2026-10-27T02:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * Indicates whether the chunk is enabled. Disabled chunks do not participate in retrieval. Administrative permissions are still required for chunk O&M queries.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The name of the original file corresponding to the published chunk.
   * 
   * @example
   * guide.pdf
   */
  fileName?: string;
  /**
   * @remarks
   * The document page number, paragraph, full image, or the start and end time of audio and video.
   */
  location?: GetChunkResponseBodyDataLocation;
  /**
   * @remarks
   * The media access token. Valid for 15 minutes. Users with the agentcore:GetChunkMediaUrl permission for the target knowledge base can pass this token as-is to GetChunkMediaUrl to obtain the signed media URL for the chunk. Query again after it expires.
   * 
   * @example
   * mt-example
   */
  mediaToken?: string;
  /**
   * @remarks
   * Follows the EB location format, such as p.3 for PDF, s.2 for PPT, or the worksheet name for a spreadsheet. The previous location is not returned if manual editing invalidates the mapping.
   * 
   * @example
   * p.3
   */
  sourceLocation?: string;
  /**
   * @remarks
   * The hierarchical heading path where the chunk is located. This field is not returned if the location cannot be determined.
   * 
   * @example
   * Product Guide > Configuration
   */
  titlePath?: string;
  /**
   * @remarks
   * The time in ISO 8601 UTC format.
   * 
   * @example
   * 2026-10-27T02:05:00Z
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      chunkSeq: 'chunkSeq',
      chunkSize: 'chunkSize',
      chunkToken: 'chunkToken',
      chunkType: 'chunkType',
      content: 'content',
      contentSource: 'contentSource',
      createdAt: 'createdAt',
      enabled: 'enabled',
      fileName: 'fileName',
      location: 'location',
      mediaToken: 'mediaToken',
      sourceLocation: 'sourceLocation',
      titlePath: 'titlePath',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      chunkSeq: 'number',
      chunkSize: 'number',
      chunkToken: 'string',
      chunkType: 'string',
      content: 'string',
      contentSource: 'string',
      createdAt: 'string',
      enabled: 'boolean',
      fileName: 'string',
      location: GetChunkResponseBodyDataLocation,
      mediaToken: 'string',
      sourceLocation: 'string',
      titlePath: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    if(this.location && typeof (this.location as any).validate === 'function') {
      (this.location as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetChunkResponseBody extends $dara.Model {
  /**
   * @remarks
   * The stable result code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The details of the chunk with the specified sequence number in the currently published generation of the asset.
   */
  data?: GetChunkResponseBodyData;
  /**
   * @remarks
   * The actual HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The description of the data masking result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 01A00000-0000-0000-0000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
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
      data: GetChunkResponseBodyData,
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

