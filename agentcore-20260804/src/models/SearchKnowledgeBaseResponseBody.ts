// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchKnowledgeBaseResponseBodyDataChunksLocation extends $dara.Model {
  /**
   * @remarks
   * The left, top, right, and bottom boundaries relative to the upper-left corner of the page, in that order. It is omitted if the image cannot be located.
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
   * page indicates a page, slide indicates a slide, paragraph indicates a paragraph, image indicates a full image, and time indicates a time interval.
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
   * The 1-based page number. It is returned only when kind is page.
   * 
   * @example
   * 3
   */
  page?: number;
  /**
   * @remarks
   * The width and height in that order. It is omitted if the page cannot be located.
   * 
   * @example
   * [1200,1600]
   */
  pageSizePx?: number[];
  /**
   * @remarks
   * The 1-based paragraph number. It is returned only when kind is paragraph.
   * 
   * @example
   * 5
   */
  paragraph?: number;
  /**
   * @remarks
   * The 1-based slide number. It is returned only when kind is slide.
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

export class SearchKnowledgeBaseResponseBodyDataChunksScores extends $dara.Model {
  /**
   * @remarks
   * The normalized score of the fusion stage. This score is not returned if the stage is not used.
   * 
   * @example
   * 0.85
   */
  fusion?: number;
  /**
   * @remarks
   * The normalized score of the keyword channel. This score is not returned if the channel is not used.
   * 
   * @example
   * 0.8
   */
  keyword?: number;
  /**
   * @remarks
   * The normalized score of the reranking stage. This score is not returned if the stage is not used.
   * 
   * @example
   * 0.92
   */
  rerank?: number;
  /**
   * @remarks
   * The normalized score for the vector channel. It is not returned if this stage is not involved.
   * 
   * @example
   * 0.9
   */
  vector?: number;
  /**
   * @remarks
   * The normalized score of the visual vector channel for the image-text model. This score is returned only when a visual vector match occurs.
   * 
   * @example
   * 0.85
   */
  visual?: number;
  static names(): { [key: string]: string } {
    return {
      fusion: 'fusion',
      keyword: 'keyword',
      rerank: 'rerank',
      vector: 'vector',
      visual: 'visual',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fusion: 'number',
      keyword: 'number',
      rerank: 'number',
      vector: 'number',
      visual: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchKnowledgeBaseResponseBodyDataChunks extends $dara.Model {
  /**
   * @remarks
   * The asset to which the matched chunk belongs.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * The display name of the matched asset.
   * 
   * @example
   * guide.pdf
   */
  assetName?: string;
  /**
   * @remarks
   * The 1-based logical sequence number within the published asset.
   * 
   * @example
   * 1
   */
  chunkSeq?: number;
  /**
   * @remarks
   * The opaque token passed back as-is during updates. It is validated against the current published results at the start of the request, and an error is returned if it has expired. It does not track concurrently published new results after a basic start or stop operation, and must not be parsed or generated manually.
   * 
   * @example
   * ct-0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  chunkToken?: string;
  /**
   * @remarks
   * TEXT indicates body text, IMAGE indicates a standalone image or an image in a document, and AUDIO and VIDEO indicate audio and video segments. If omitted, it is processed as TEXT.
   * 
   * @example
   * IMAGE
   */
  chunkType?: string;
  /**
   * @remarks
   * The chunk content that has passed permission, enablement status, and published version validations.
   * 
   * @example
   * Welcome to the product
   */
  content?: string;
  /**
   * @remarks
   * OCR indicates recognized text, CAPTION indicates image captions, OCR_AND_CAPTION indicates a combination of both, ASR indicates transcription, SUBTITLE indicates subtitles, MIXED indicates multiple sources, and NONE indicates no text.
   * 
   * @example
   * OCR
   */
  contentSource?: string;
  /**
   * @remarks
   * The MIME type of the media file corresponding to the signed URL.
   * 
   * @example
   * video/mp4
   */
  contentType?: string;
  /**
   * @remarks
   * The UTC time when the signed media URL expires.
   * 
   * @example
   * 2026-12-17T10:00:45Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The file name that matches the published original file. It is not affected by changes to the asset display name.
   * 
   * @example
   * guide.pdf
   */
  fileName?: string;
  /**
   * @remarks
   * The document page number, paragraph, full image, or audio and video start and end times.
   */
  location?: SearchKnowledgeBaseResponseBodyDataChunksLocation;
  /**
   * @remarks
   * Valid for 15 minutes. Users with the agentcore:GetChunkMediaUrl permission for the target knowledge base can pass this token as-is to GetChunkMediaUrl to obtain the signed media URL for the chunk. Query again after it expires.
   * 
   * @example
   * mt-example
   */
  mediaToken?: string;
  /**
   * @remarks
   * The signed media URL returned directly in URL mode. It is valid for 15 minutes, subject to expiresAt. Do not persist or log this URL.
   * 
   * @example
   * https://example.com/media/clip.mp4
   */
  mediaUrl?: string;
  /**
   * @remarks
   * The ranking score interpreted by scoreType. It is not guaranteed to be normalized and cannot be directly compared across different modes or queries.
   * 
   * @example
   * 0.0325
   */
  score?: number;
  /**
   * @remarks
   * The normalized score details for the vector, keyword, fusion, and reranking stages. Stages that are not involved are not returned.
   */
  scores?: SearchKnowledgeBaseResponseBodyDataChunksScores;
  /**
   * @remarks
   * The source location, such as a PDF page (for example, p.3), a PPT slide (for example, s.2), or a worksheet name. It is not returned if it cannot be mapped.
   * 
   * @example
   * p.3
   */
  sourceLocation?: string;
  /**
   * @remarks
   * The title hierarchy to which the matched chunk belongs. It is not returned if it cannot be located.
   * 
   * @example
   * Product Guide > Configuration
   */
  titlePath?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      assetName: 'assetName',
      chunkSeq: 'chunkSeq',
      chunkToken: 'chunkToken',
      chunkType: 'chunkType',
      content: 'content',
      contentSource: 'contentSource',
      contentType: 'contentType',
      expiresAt: 'expiresAt',
      fileName: 'fileName',
      location: 'location',
      mediaToken: 'mediaToken',
      mediaUrl: 'mediaUrl',
      score: 'score',
      scores: 'scores',
      sourceLocation: 'sourceLocation',
      titlePath: 'titlePath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      assetName: 'string',
      chunkSeq: 'number',
      chunkToken: 'string',
      chunkType: 'string',
      content: 'string',
      contentSource: 'string',
      contentType: 'string',
      expiresAt: 'string',
      fileName: 'string',
      location: SearchKnowledgeBaseResponseBodyDataChunksLocation,
      mediaToken: 'string',
      mediaUrl: 'string',
      score: 'number',
      scores: SearchKnowledgeBaseResponseBodyDataChunksScores,
      sourceLocation: 'string',
      titlePath: 'string',
    };
  }

  validate() {
    if(this.location && typeof (this.location as any).validate === 'function') {
      (this.location as any).validate();
    }
    if(this.scores && typeof (this.scores as any).validate === 'function') {
      (this.scores as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchKnowledgeBaseResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The final authorized and published candidates. The number of candidates may be less than topK. If a backend failure occurs, an error is returned instead of faking success with empty results.
   */
  chunks?: SearchKnowledgeBaseResponseBodyDataChunks[];
  /**
   * @remarks
   * The actual final ranking stage, such as keyword, vector, rrf, weighted, or rerank. This does not replace the score details.
   * 
   * @example
   * rrf
   */
  scoreType?: string;
  /**
   * @remarks
   * The server-side processing duration for this knowledge base retrieval, in milliseconds.
   * 
   * @example
   * 120
   */
  timeSpent?: number;
  static names(): { [key: string]: string } {
    return {
      chunks: 'chunks',
      scoreType: 'scoreType',
      timeSpent: 'timeSpent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunks: { 'type': 'array', 'itemType': SearchKnowledgeBaseResponseBodyDataChunks },
      scoreType: 'string',
      timeSpent: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.chunks)) {
      $dara.Model.validateArray(this.chunks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchKnowledgeBaseResponseBody extends $dara.Model {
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
   * Includes only published results that the caller has permission to access.
   */
  data?: SearchKnowledgeBaseResponseBodyData;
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
      data: SearchKnowledgeBaseResponseBodyData,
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

