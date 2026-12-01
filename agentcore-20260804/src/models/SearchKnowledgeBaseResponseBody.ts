// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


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
  static names(): { [key: string]: string } {
    return {
      fusion: 'fusion',
      keyword: 'keyword',
      rerank: 'rerank',
      vector: 'vector',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fusion: 'number',
      keyword: 'number',
      rerank: 'number',
      vector: 'number',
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
   * The chunk content that has passed permission, enablement status, and published version validations.
   * 
   * @example
   * Welcome to the product
   */
  content?: string;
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
      content: 'content',
      fileName: 'fileName',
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
      content: 'string',
      fileName: 'string',
      score: 'number',
      scores: SearchKnowledgeBaseResponseBodyDataChunksScores,
      sourceLocation: 'string',
      titlePath: 'string',
    };
  }

  validate() {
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

