// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchKnowledgeBaseResponseBodyDataChunksLocation extends $dara.Model {
  /**
   * @remarks
   * 相对于页面左上角，依次为左、上、右、下边界，无法定位时省略。
   * 
   * @example
   * [50,80,850,620]
   */
  boxPx?: number[];
  /**
   * @remarks
   * 相对原始媒体起点的毫秒数。
   * 
   * @example
   * 768000
   */
  endMs?: number;
  /**
   * @remarks
   * 图片在对应位置的序号，从 1 开始。
   * 
   * @example
   * 1
   */
  figure?: number;
  /**
   * @remarks
   * page 表示页，slide 表示幻灯片，paragraph 表示段落，image 表示整图，time 表示时间区间。
   * 
   * @example
   * page
   */
  kind?: string;
  /**
   * @remarks
   * 视觉检索命中视频画面的毫秒位置。
   * 
   * @example
   * 754000
   */
  matchedFrameMs?: number;
  /**
   * @remarks
   * 从 1 开始，仅在 kind 为 page 时返回。
   * 
   * @example
   * 3
   */
  page?: number;
  /**
   * @remarks
   * 依次为宽和高，无法定位页面时省略。
   * 
   * @example
   * [1200,1600]
   */
  pageSizePx?: number[];
  /**
   * @remarks
   * 从 1 开始，仅在 kind 为 paragraph 时返回。
   * 
   * @example
   * 5
   */
  paragraph?: number;
  /**
   * @remarks
   * 从 1 开始，仅在 kind 为 slide 时返回。
   * 
   * @example
   * 2
   */
  slide?: number;
  /**
   * @remarks
   * 相对原始媒体起点的毫秒数。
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
   * The normalized score for the fusion stage. It is not returned if this stage is not involved.
   * 
   * @example
   * 0.85
   */
  fusion?: number;
  /**
   * @remarks
   * The normalized score for the keyword channel. It is not returned if this stage is not involved.
   * 
   * @example
   * 0.8
   */
  keyword?: number;
  /**
   * @remarks
   * The normalized score for the reranking stage. It is not returned if this stage is not involved.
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
   * 图文模型的视觉向量通道归一化分数，仅视觉向量命中时返回。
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
   * An opaque token to be passed back as-is during updates. It is validated against the current published results at the beginning of the request, and an error is returned if it has expired. It does not track concurrently published new results after pure start-stop operations, and must not be parsed or generated manually.
   * 
   * @example
   * ct-0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  chunkToken?: string;
  /**
   * @remarks
   * TEXT 表示正文，IMAGE 表示独立图片或文档中的图片，AUDIO 和 VIDEO 表示音视频片段。省略时按 TEXT 处理。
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
   * OCR 为识别文字，CAPTION 为图注，OCR_AND_CAPTION 为两者合并，ASR 为转写，SUBTITLE 为字幕，MIXED 为多来源，NONE 为无文字。
   * 
   * @example
   * OCR
   */
  contentSource?: string;
  /**
   * @remarks
   * 签名地址对应媒体文件的 MIME 类型。
   * 
   * @example
   * video/mp4
   */
  contentType?: string;
  /**
   * @remarks
   * 媒体签名地址过期的 UTC 时间。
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
   * 文档页码、段落、整图或音视频起止时间。
   */
  location?: SearchKnowledgeBaseResponseBodyDataChunksLocation;
  /**
   * @remarks
   * 有效期 15 分钟。拥有目标知识库 agentcore:GetChunkMediaUrl 权限的用户可将此令牌原样传给 GetChunkMediaUrl，获取该切片的媒体签名地址。过期后请重新查询。
   * 
   * @example
   * mt-example
   */
  mediaToken?: string;
  /**
   * @remarks
   * URL 模式直返的媒体签名地址，有效期 15 分钟，以 expiresAt 为准。请勿持久保存或写入日志。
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
   * Retains the detailed normalized scores for the vector, keyword, fusion, and reranking stages. Stages not involved are not returned.
   */
  scores?: SearchKnowledgeBaseResponseBodyDataChunksScores;
  /**
   * @remarks
   * The source location, such as p.3 for PDF pages, s.2 for PPT slides, or a worksheet name. It is not returned if it cannot be mapped.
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
   * The final authorized and published candidates, which may be fewer than topK. Backend failures return an error rather than faking success with empty results.
   */
  chunks?: SearchKnowledgeBaseResponseBodyDataChunks[];
  /**
   * @remarks
   * Specifies the actual final ranking stage: keyword, vector, rrf, weighted, or rerank. This does not replace the detailed scores.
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
   * Contains only published results that the caller is authorized to access.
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

