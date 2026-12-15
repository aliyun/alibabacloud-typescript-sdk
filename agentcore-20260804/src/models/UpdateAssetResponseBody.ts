// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAssetResponseBodyDataChunkConfigurationPreprocessRules extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to remove URLs and email addresses during parsing.
   * 
   * @example
   * false
   */
  removeUrlsAndEmails?: boolean;
  /**
   * @remarks
   * Specifies whether to replace consecutive spaces, line breaks, and tabs with a single space.
   * 
   * @example
   * true
   */
  replaceConsecutiveWhitespace?: boolean;
  static names(): { [key: string]: string } {
    return {
      removeUrlsAndEmails: 'removeUrlsAndEmails',
      replaceConsecutiveWhitespace: 'replaceConsecutiveWhitespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      removeUrlsAndEmails: 'boolean',
      replaceConsecutiveWhitespace: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAssetResponseBodyDataChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * The heading chunking level. This parameter is required when the strategy is BY_HEADING, and the value ranges from 1 to 6. Headings at or below this level are used as boundaries. Deeper headings are retained in the text. Overlong sections fall back to paragraphs or sentences. Documents without headings fall back to intelligent chunking. This parameter is ignored for other strategies and validated by the backend according to the strategy.
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * The maximum chunk size, which ranges from 1 to 6,000 characters. It follows the character length metric of EB and is not the number of tokens. If omitted, the server default value is used.
   * 
   * @example
   * 512
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * The overlap size. This parameter takes effect only for BY_LENGTH. The unit is characters, and the default value is 0. A valid value must be greater than or equal to 0 and less than the valid maxChunkSize. The length after overlapping must not exceed the maximum chunk size. This parameter is ignored for other strategies and validated by the backend according to the strategy.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules applied before chunking.
   */
  preprocessRules?: UpdateAssetResponseBodyDataChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * Required and non-empty when the strategy is BY_SEPARATOR. It matches the literal string as a whole and does not use regular expressions. This parameter is ignored for other strategies.
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * The saved chunking strategy. AUTO indicates automatic chunking, and BY_SEPARATOR indicates chunking by separator. BY_LENGTH and BY_HEADING are returned only for compatibility with historical configurations. When creating or updating a configuration, only AUTO and BY_SEPARATOR are accepted in the first phase.
   * 
   * This parameter is required.
   * 
   * @example
   * AUTO
   */
  strategy?: string;
  static names(): { [key: string]: string } {
    return {
      headingLevel: 'headingLevel',
      maxChunkSize: 'maxChunkSize',
      overlapSize: 'overlapSize',
      preprocessRules: 'preprocessRules',
      separator: 'separator',
      strategy: 'strategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      headingLevel: 'number',
      maxChunkSize: 'number',
      overlapSize: 'number',
      preprocessRules: UpdateAssetResponseBodyDataChunkConfigurationPreprocessRules,
      separator: 'string',
      strategy: 'string',
    };
  }

  validate() {
    if(this.preprocessRules && typeof (this.preprocessRules as any).validate === 'function') {
      (this.preprocessRules as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAssetResponseBodyDataLastError extends $dara.Model {
  /**
   * @remarks
   * The stable product error code. This code does not return internal task identifiers, stack traces, or storage addresses.
   * 
   * @example
   * ProcessingFailed
   */
  code?: string;
  /**
   * @remarks
   * The data masking error summary that can be displayed to users.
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

export class UpdateAssetResponseBodyDataMetadata extends $dara.Model {
  /**
   * @remarks
   * The name of the field declared in metadataSchema. It must not be duplicated in the same request. Fixed value and system variable fields are generated by the server and cannot be overwritten by customers.
   * 
   * This parameter is required.
   * 
   * @example
   * department
   */
  key?: string;
  /**
   * @remarks
   * The string parsed according to the schema type. Omitting the value or providing an empty value during upload indicates that no value is assigned, and it is populated by the schema. In UpdateAsset, omitting the value, setting it to null, or setting it to an empty string indicates that the key is deleted, and unsubmitted keys remain unchanged. For DATETIME, ISO 8601 with time zone, yyyy-MM-dd HH:mm:ss, or yyyy-MM-dd is accepted.
   * 
   * @example
   * engineering
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAssetResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The stable ID of the asset. You can specify this ID when creating an asset. If assetId is not specified but clientToken is provided, the platform stably derives the ID based on the resource scope and clientToken. If neither is provided, a new asset is created for each request. Setting overwrite=true allows you to register a new upload session for the same asset, and the previously published version continues to be used until the new result is published.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * The effective chunking configuration used for the current asset processing. Explicitly uploaded configurations take precedence over the default knowledge base values. Subsequent modifications to the knowledge base configuration do not change this snapshot.
   */
  chunkConfiguration?: UpdateAssetResponseBodyDataChunkConfiguration;
  /**
   * @remarks
   * The total number of chunks in the currently published result. This value is 0 before the first publication. During re-chunking or editing, the count still reflects the published result.
   * 
   * @example
   * 20
   */
  chunkCount?: number;
  /**
   * @remarks
   * The MIME type of the uploaded original file for the asset.
   * 
   * @example
   * application/pdf
   */
  contentType?: string;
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
   * Indicates whether the asset is enabled. If disabled, the asset is excluded from regular viewing, retrieval, and downloading. Management APIs remain subject to management permissions.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The file name of the currently uploaded original file. Modifying the display name does not change this value.
   * 
   * @example
   * guide.pdf
   */
  fileName?: string;
  /**
   * @remarks
   * The knowledge base to which the asset belongs.
   * 
   * @example
   * kb-001
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The data masking error for the current upload or processing. This error does not contain internal credentials, paths, or run identifiers.
   */
  lastError?: UpdateAssetResponseBodyDataLastError;
  /**
   * @remarks
   * The complete list of effective metadata key-value pairs, including constants and system variable results. Patches that involve retrieval projection do not overwrite the previously effective values until the new result is published.
   * 
   * @example
   * [{"key":"department","value":"engineering"}]
   */
  metadata?: UpdateAssetResponseBodyDataMetadata[];
  /**
   * @remarks
   * The name of the asset. By default, the uploaded file name is used. You can modify the display name by calling UpdateAsset.
   * 
   * @example
   * guide.pdf
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the published result is available. This value is true if a published version exists and the asset is neither disabled nor deleted. This value may still be true if re-chunking or editing fails, and is false if the first processing fails.
   * 
   * @example
   * true
   */
  publishedResultAvailable?: boolean;
  /**
   * @remarks
   * The size of the current original file in bytes. This value is not returned before the upload is confirmed. After confirmation, the actual size verified by the OSS HEAD request is returned.
   * 
   * @example
   * 102400
   */
  sizeBytes?: number;
  /**
   * @remarks
   * The last modification time of the source file in UTC epoch milliseconds. This value is not returned if it is not provided.
   * 
   * @example
   * 1793066400000
   */
  sourceModifiedTime?: number;
  /**
   * @remarks
   * The import channel of the asset, such as UPLOAD or OSS. This value is recorded by the platform based on the trusted access path and is not used to grant access permissions.
   * 
   * @example
   * UPLOAD
   */
  sourceType?: string;
  /**
   * @remarks
   * The URI of the original file source. This URI is used only for tracing. It does not grant download authorization or trigger server-side fetching.
   * 
   * @example
   * oss://source-bucket/path/guide.pdf
   */
  sourceUri?: string;
  /**
   * @remarks
   * The current upload or processing status of the document. Poll GetAsset for the status of uploads, rebuilds, and chunk text edits. PENDING indicates that the task is waiting to be processed. PROCESSING indicates that the task is being processed. COMPLETED indicates that the publication is complete. FAILED indicates a final failure, and lastError is returned. This status does not represent the result of a specific historical request. No readable result is available if the first processing fails. During overwrite uploads, rebuilds, or edits, and after a failure, the published result remains readable if the enabled and deletion statuses allow it.
   * 
   * @example
   * PROCESSING
   */
  status?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 UTC format.
   * 
   * @example
   * 2026-10-27T02:05:00Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * The workspace to which the asset belongs.
   * 
   * @example
   * ws-001
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      chunkConfiguration: 'chunkConfiguration',
      chunkCount: 'chunkCount',
      contentType: 'contentType',
      createdAt: 'createdAt',
      enabled: 'enabled',
      fileName: 'fileName',
      knowledgeBaseId: 'knowledgeBaseId',
      lastError: 'lastError',
      metadata: 'metadata',
      name: 'name',
      publishedResultAvailable: 'publishedResultAvailable',
      sizeBytes: 'sizeBytes',
      sourceModifiedTime: 'sourceModifiedTime',
      sourceType: 'sourceType',
      sourceUri: 'sourceUri',
      status: 'status',
      updatedAt: 'updatedAt',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      chunkConfiguration: UpdateAssetResponseBodyDataChunkConfiguration,
      chunkCount: 'number',
      contentType: 'string',
      createdAt: 'string',
      enabled: 'boolean',
      fileName: 'string',
      knowledgeBaseId: 'string',
      lastError: UpdateAssetResponseBodyDataLastError,
      metadata: { 'type': 'array', 'itemType': UpdateAssetResponseBodyDataMetadata },
      name: 'string',
      publishedResultAvailable: 'boolean',
      sizeBytes: 'number',
      sourceModifiedTime: 'number',
      sourceType: 'string',
      sourceUri: 'string',
      status: 'string',
      updatedAt: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.chunkConfiguration && typeof (this.chunkConfiguration as any).validate === 'function') {
      (this.chunkConfiguration as any).validate();
    }
    if(this.lastError && typeof (this.lastError as any).validate === 'function') {
      (this.lastError as any).validate();
    }
    if(Array.isArray(this.metadata)) {
      $dara.Model.validateArray(this.metadata);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAssetResponseBody extends $dara.Model {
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
   * Returns the management attributes, chunking configuration snapshot, and processing status. The metadata reflects the currently effective view. Patches that affect retrieval return the previously effective values until asynchronous publishing is complete. Acceptance of the request does not indicate that the new result is published. Poll the status in GetAsset until it reaches COMPLETED or FAILED. For the cause of a failure, see lastError.
   */
  data?: UpdateAssetResponseBodyData;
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
      data: UpdateAssetResponseBodyData,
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

