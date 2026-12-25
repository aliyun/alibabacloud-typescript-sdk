// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListChunksResponseBodyItemsLocation extends $dara.Model {
  /**
   * @remarks
   * The left, top, right, and bottom boundaries relative to the upper-left corner of the page. This parameter is omitted if the image cannot be located.
   * 
   * @example
   * [50,80,850,620]
   */
  boxPx?: number[];
  /**
   * @remarks
   * The start time in milliseconds relative to the beginning of the original media.
   * 
   * @example
   * 768000
   */
  endMs?: number;
  /**
   * @remarks
   * The sequence number of the image at the corresponding location, starting from 1.
   * 
   * @example
   * 1
   */
  figure?: number;
  /**
   * @remarks
   * page indicates a page, slide indicates a slide, paragraph indicates a paragraph, image indicates a full image, and time indicates a time interval.
   * 
   * @example
   * page
   */
  kind?: string;
  /**
   * @remarks
   * The time in milliseconds of the video frame matched by visual search.
   * 
   * @example
   * 754000
   */
  matchedFrameMs?: number;
  /**
   * @remarks
   * The page number starting from 1. This parameter is returned only when kind is set to page.
   * 
   * @example
   * 3
   */
  page?: number;
  /**
   * @remarks
   * The width and height of the page in pixels. This parameter is omitted if the page cannot be located.
   * 
   * @example
   * [1200,1600]
   */
  pageSizePx?: number[];
  /**
   * @remarks
   * The paragraph number starting from 1. This parameter is returned only when kind is set to paragraph.
   * 
   * @example
   * 5
   */
  paragraph?: number;
  /**
   * @remarks
   * The slide number starting from 1. This parameter is returned only when kind is set to slide.
   * 
   * @example
   * 2
   */
  slide?: number;
  /**
   * @remarks
   * The start time in milliseconds relative to the beginning of the original media.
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

export class ListChunksResponseBodyItems extends $dara.Model {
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
   * The logical sequence number starting from 1 within the published asset. Re-chunking may change the sequence number. You must pass back the chunkToken of this item when editing.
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
   * The opaque token that must be passed back exactly as received during updates. The token is validated against the current published results at the beginning of the request. An error is returned if the token has expired. The token does not track new concurrently published results after a simple start or stop operation. Do not parse or generate this token.
   * 
   * @example
   * ct-0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  chunkToken?: string;
  /**
   * @remarks
   * TEXT indicates body text, IMAGE indicates a standalone image or an image in a document, and AUDIO and VIDEO indicate audio and video clips.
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
   * OCR indicates recognized text, CAPTION indicates an image caption, OCR_AND_CAPTION indicates a combination of both, ASR indicates transcription, SUBTITLE indicates a subtitle, MIXED indicates multiple sources, and NONE indicates no text.
   * 
   * @example
   * OCR
   */
  contentSource?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 UTC format.
   * 
   * @example
   * 2026-10-27T02:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * Disabled chunks are not included in searches. Administrative permissions are still required for chunk O&M queries.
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
   * The document page number, paragraph, full image, or the start and end time of the audio or video.
   */
  location?: ListChunksResponseBodyItemsLocation;
  /**
   * @remarks
   * The token is valid for 15 minutes. Users with the agentcore:GetChunkMediaUrl permission on the target knowledge base can pass this token exactly as received to GetChunkMediaUrl to obtain the signed media URL for the chunk. Query again if the token expires.
   * 
   * @example
   * mt-example
   */
  mediaToken?: string;
  /**
   * @remarks
   * The location in the original file, following the EB format, such as p.3 for PDF, s.2 for PPT, or the worksheet name for spreadsheets. The old location is not returned if manual editing invalidates the mapping.
   * 
   * @example
   * p.3
   */
  sourceLocation?: string;
  /**
   * @remarks
   * The hierarchical title path where the chunk is located. This parameter is not returned if the location cannot be determined.
   * 
   * @example
   * Product Guide > Configuration
   */
  titlePath?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 UTC format.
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
      location: ListChunksResponseBodyItemsLocation,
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

export class ListChunksResponseBody extends $dara.Model {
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
   * The actual HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The currently published chunks. Chunks are sorted by chunkSeq within a single asset, and by assetId and chunkSeq across multiple assets.
   */
  items?: ListChunksResponseBodyItems[];
  /**
   * @remarks
   * The page size used for this request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The description of the masking result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The token used to retrieve the next page of results. Pass the nextToken value from the previous response to continue pagination. If the value is empty, all results have been returned.
   * 
   * @example
   * opaque-next-token
   */
  nextToken?: string;
  /**
   * @remarks
   * The request trace ID.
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
  /**
   * @remarks
   * The total number of chunks that match the filter conditions in the currently published generation of the asset. This parameter is returned only when assetId is specified and is not returned for cross-asset queries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      httpStatusCode: 'httpStatusCode',
      items: 'items',
      maxResults: 'maxResults',
      message: 'message',
      nextToken: 'nextToken',
      requestId: 'requestId',
      success: 'success',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      items: { 'type': 'array', 'itemType': ListChunksResponseBodyItems },
      maxResults: 'number',
      message: 'string',
      nextToken: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

