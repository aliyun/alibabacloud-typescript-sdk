// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateChunksResponseBodyDataChunkUpdateResults extends $dara.Model {
  /**
   * @remarks
   * The target sequence number for the current update.
   * 
   * @example
   * 1
   */
  chunkSeq?: number;
  /**
   * @remarks
   * The desensitized reason for failure. It does not contain internal task, execution, or physical storage identifiers.
   * 
   * @example
   * The target chunk does not exist
   */
  failureReason?: string;
  /**
   * @remarks
   * ACCEPTED indicates that the content editing has been accepted but not completed. SUCCEEDED indicates that pure enablement or disablement has been written to the target determined at the start of the request, or the content editing has been published. It is not guaranteed that concurrently published new results inherit the enablement or disablement. FAILED indicates that the item is not completed.
   * 
   * @example
   * SUCCEEDED
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the item is executed successfully. Returned only in the final state. The value is true for SUCCEEDED and false for FAILED. This field is not returned for ACCEPTED, and an accepted state cannot be considered a successful write. This field is independent of the top-level success that indicates request acceptance or query success.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      chunkSeq: 'chunkSeq',
      failureReason: 'failureReason',
      status: 'status',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkSeq: 'number',
      failureReason: 'string',
      status: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateChunksResponseBodyDataChunkUpdate extends $dara.Model {
  /**
   * @remarks
   * Only asynchronous content editing returns the clientToken of the original UpdateChunk for idempotent retries. GetAsset does not receive or return clientToken. Pure enablement or disablement does not create asynchronous receipts. Reusing the same token for different parameters within the same asset returns IdempotencyConflict.
   * 
   * @example
   * chunk-update-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The reserved expiration time for idempotent result retention. This field is not currently output and is not used as the basis for document status queries or automatic retries.
   * 
   * @example
   * 2026-11-03T02:05:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The number of FAILED items in the current request. When asynchronous content editing is still ACCEPTED, 0 cannot be considered as a successful modification.
   * 
   * @example
   * 0
   */
  failedCount?: number;
  /**
   * @remarks
   * The item-by-item results of the current UpdateChunk or UpdateChunks request. Pure enablement or disablement synchronously returns SUCCEEDED or FAILED, and partial success is allowed for batches. Content editing first returns ACCEPTED, and idempotent replay may return recorded processing results. Whether the current document is complete is determined by the status in GetAsset. The item-by-item results are independent of the top-level success.
   */
  results?: UpdateChunksResponseBodyDataChunkUpdateResults[];
  /**
   * @remarks
   * The number of chunks submitted in the current request. The value is 1 for UpdateChunk, and 1 to 100 for UpdateChunks.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'clientToken',
      expiresAt: 'expiresAt',
      failedCount: 'failedCount',
      results: 'results',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      expiresAt: 'string',
      failedCount: 'number',
      results: { 'type': 'array', 'itemType': UpdateChunksResponseBodyDataChunkUpdateResults },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateChunksResponseBodyDataLastError extends $dara.Model {
  /**
   * @remarks
   * The stable product error code. It does not return internal task identifiers, stacks, or storage addresses.
   * 
   * @example
   * ProcessingFailed
   */
  code?: string;
  /**
   * @remarks
   * The desensitized error summary that can be displayed to users.
   * 
   * @example
   * File parsing failed
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateChunksResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The target asset for processing.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * The item-by-item results returned by UpdateChunk or UpdateChunks. Synchronous enablement or disablement directly returns the final results. Asynchronous content editing returns the acceptance results, and idempotent replay returns the recorded request results. The current status of the document is queried by using GetAsset. GetAsset does not return this field. The item-by-item results are not represented by the top-level success of the operation.
   */
  chunkUpdate?: UpdateChunksResponseBodyDataChunkUpdate;
  /**
   * @remarks
   * The target knowledge base.
   * 
   * @example
   * kb-001
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The desensitized summary of the current processing error.
   */
  lastError?: UpdateChunksResponseBodyDataLastError;
  /**
   * @remarks
   * The availability of published results after considering disablement and tombstoning.
   * 
   * @example
   * true
   */
  publishedResultAvailable?: boolean;
  /**
   * @remarks
   * The acceptance or execution result of UpdateChunk or UpdateChunks. A synchronous response of COMPLETED for chunk enablement or disablement only indicates that the current write operation is complete, which does not change the original processing status of the asset. The acceptance and idempotent replay results of asynchronous content editing do not represent the current status of the document. Query the document status by using GetAsset.
   * 
   * @example
   * COMPLETED
   */
  status?: string;
  /**
   * @remarks
   * The update time in ISO 8601 UTC format.
   * 
   * @example
   * 2026-10-27T02:05:00Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * The target workspace.
   * 
   * @example
   * ws-001
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      chunkUpdate: 'chunkUpdate',
      knowledgeBaseId: 'knowledgeBaseId',
      lastError: 'lastError',
      publishedResultAvailable: 'publishedResultAvailable',
      status: 'status',
      updatedAt: 'updatedAt',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      chunkUpdate: UpdateChunksResponseBodyDataChunkUpdate,
      knowledgeBaseId: 'string',
      lastError: UpdateChunksResponseBodyDataLastError,
      publishedResultAvailable: 'boolean',
      status: 'string',
      updatedAt: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.chunkUpdate && typeof (this.chunkUpdate as any).validate === 'function') {
      (this.chunkUpdate as any).validate();
    }
    if(this.lastError && typeof (this.lastError as any).validate === 'function') {
      (this.lastError as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateChunksResponseBody extends $dara.Model {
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
   * A synchronous return value of COMPLETED indicates that the current write operation is complete, which does not change the original processing status of the asset. SUCCEEDED or FAILED is returned for each item. Partial success is allowed. Atomicity of the entire batch or inheritance of the current modification by concurrently published new results is not guaranteed. Polling is not required.
   */
  data?: UpdateChunksResponseBodyData;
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
   * The desensitized result description.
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
   * Indicates whether the request is successful. A value of true indicates that the request has been processed, but not that every item is successful. Check results and failedCount. A value of false indicates that the entire request is rejected due to token expiration or resource status.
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
      data: UpdateChunksResponseBodyData,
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

