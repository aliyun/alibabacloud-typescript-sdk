// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAssetResponseBodyDataChunkConfigurationPreprocessRules extends $dara.Model {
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

export class GetAssetResponseBodyDataChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * This parameter is required when the strategy is BY_HEADING, and the value ranges from 1 to 6. Headings at or above this level are used as boundaries. Deeper headings are retained in the body text. Overlong sections fall back to paragraph or sentence splitting. Documents without headings fall back to intelligent splitting. This parameter is ignored for other strategies and is validated by the backend based on the strategy.
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * The value ranges from 1 to 6000 characters. This follows the character length metric of EB and is not the number of tokens. If this parameter is omitted, the server default value is used.
   * 
   * @example
   * 512
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * This parameter takes effect only when the strategy is BY_LENGTH. The unit is characters, and the default value is 0. The valid value must be greater than or equal to 0 and less than the valid maxChunkSize. The length after overlapping must not exceed the maximum chunk size. This parameter is ignored for other strategies and is validated by the backend based on the strategy.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules before splitting.
   */
  preprocessRules?: GetAssetResponseBodyDataChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * This parameter is required and cannot be empty when the strategy is BY_SEPARATOR. It matches the entire literal string without using regular expressions. This parameter is ignored for other strategies.
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * The saved chunking strategy. AUTO indicates automatic chunking, and BY_SEPARATOR indicates chunking by separator. BY_LENGTH and BY_HEADING are returned only for compatibility with historical configurations. Only AUTO and BY_SEPARATOR are accepted when creating or updating configurations in the first phase.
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
      preprocessRules: GetAssetResponseBodyDataChunkConfigurationPreprocessRules,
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

export class GetAssetResponseBodyDataLastError extends $dara.Model {
  /**
   * @remarks
   * The stable product error code. This does not return internal task identifiers, stacks, or storage addresses.
   * 
   * @example
   * ProcessingFailed
   */
  code?: string;
  /**
   * @remarks
   * The masked error summary that can be displayed to users.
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

export class GetAssetResponseBodyDataMetadata extends $dara.Model {
  /**
   * @remarks
   * The field name declared in metadataSchema. This field must be unique within the same request. Fields for fixed values and system variables are generated by the server and cannot be overwritten by clients.
   * 
   * This parameter is required.
   * 
   * @example
   * department
   */
  key?: string;
  /**
   * @remarks
   * A string parsed based on the schema type. If omitted or left empty during upload, no value is assigned and the field is populated by the schema. In UpdateAsset, omitting the field, setting it to null, or providing an empty string deletes the key, while unsubmitted keys remain unchanged. For the DATETIME type, ISO 8601 format with a time zone, yyyy-MM-dd HH:mm:ss, or yyyy-MM-dd is accepted.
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

export class GetAssetResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The stable ID of the asset. You can specify this ID when creating an asset. If assetId is not specified but clientToken is provided, the platform stably derives the ID based on the resource scope and clientToken. If neither is provided, a new asset is created for each request. If overwrite is set to true, a new upload session can be registered for the same asset, and the previously published version continues to be used until the new result is published.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * The number of currently published audio chunks.
   * 
   * @example
   * 0
   */
  audioChunkCount?: number;
  /**
   * @remarks
   * The effective chunking configuration used for the current asset processing. The explicitly uploaded configuration takes precedence over the knowledge base default values. Subsequent modifications to the knowledge base configuration do not change this snapshot.
   */
  chunkConfiguration?: GetAssetResponseBodyDataChunkConfiguration;
  /**
   * @remarks
   * The total number of chunks in the currently published result. The value is 0 before the first publication. The published result is still counted during re-chunking or editing.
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
   * The time in ISO 8601 UTC format.
   * 
   * @example
   * 2026-10-27T02:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The total duration of the audio or video in milliseconds.
   * 
   * @example
   * 3600000
   */
  durationMs?: number;
  /**
   * @remarks
   * If disabled, the asset does not participate in regular viewing, retrieval, and downloading. Management APIs are still controlled by management permissions.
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
   * The number of chunks for standalone images and embedded images in documents within the currently published result. The value is 0 if no images are published.
   * 
   * @example
   * 2
   */
  imageChunkCount?: number;
  /**
   * @remarks
   * The ID of the knowledge base to which the asset belongs.
   * 
   * @example
   * kb-001
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The masked error of the current upload or processing. This does not contain internal credentials, paths, or run identifiers.
   */
  lastError?: GetAssetResponseBodyDataLastError;
  /**
   * @remarks
   * The complete list of effective metadata key-value pairs, including constants and system variables. Patches that involve retrieval projections do not overwrite existing effective values until new results are published.
   * 
   * @example
   * [{"key":"department","value":"engineering"}]
   */
  metadata?: GetAssetResponseBodyDataMetadata[];
  /**
   * @remarks
   * The default value is the uploaded file name. You can call the UpdateAsset operation to modify the display name.
   * 
   * @example
   * guide.pdf
   */
  name?: string;
  /**
   * @remarks
   * The value is true if a published version exists and the asset is not disabled or deleted. The value may still be true if re-chunking or editing fails, and is false if the initial processing fails.
   * 
   * @example
   * true
   */
  publishedResultAvailable?: boolean;
  /**
   * @remarks
   * The size of the current original file in bytes. This parameter is not returned before the upload is confirmed. After confirmation, the actual size verified by the OSS HEAD request is returned.
   * 
   * @example
   * 102400
   */
  sizeBytes?: number;
  /**
   * @remarks
   * The last modification time of the source file in UTC epoch milliseconds. This parameter is not returned if the time is not provided.
   * 
   * @example
   * 1793066400000
   */
  sourceModifiedTime?: number;
  /**
   * @remarks
   * The import channel of the asset, such as UPLOAD or OSS. This is recorded by the platform based on the trusted access path and is not used to grant access permissions.
   * 
   * @example
   * UPLOAD
   */
  sourceType?: string;
  /**
   * @remarks
   * The URI of the original file source. This is used only for tracing, does not authorize downloads, and does not trigger server-side fetching.
   * 
   * @example
   * oss://source-bucket/path/guide.pdf
   */
  sourceUri?: string;
  /**
   * @remarks
   * The current upload or processing status of the document. Upload, rebuild, and chunk body editing are all polled through GetAsset. PENDING indicates waiting for processing. PROCESSING indicates that the document is being processed. COMPLETED indicates that the publication is complete. FAILED indicates that the final processing failed and lastError is returned. This does not indicate the result of a specific historical request. No readable result is available if the initial processing fails. During overwrite upload, rebuild, or editing, and after a failure, the published result remains readable if the enabled and deleted statuses allow it.
   * 
   * @example
   * PROCESSING
   */
  status?: string;
  /**
   * @remarks
   * The time in ISO 8601 UTC format.
   * 
   * @example
   * 2026-10-27T02:05:00Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * The number of published video chunks. Representative frames are not counted separately.
   * 
   * @example
   * 120
   */
  videoChunkCount?: number;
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
      audioChunkCount: 'audioChunkCount',
      chunkConfiguration: 'chunkConfiguration',
      chunkCount: 'chunkCount',
      contentType: 'contentType',
      createdAt: 'createdAt',
      durationMs: 'durationMs',
      enabled: 'enabled',
      fileName: 'fileName',
      imageChunkCount: 'imageChunkCount',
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
      videoChunkCount: 'videoChunkCount',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      audioChunkCount: 'number',
      chunkConfiguration: GetAssetResponseBodyDataChunkConfiguration,
      chunkCount: 'number',
      contentType: 'string',
      createdAt: 'string',
      durationMs: 'number',
      enabled: 'boolean',
      fileName: 'string',
      imageChunkCount: 'number',
      knowledgeBaseId: 'string',
      lastError: GetAssetResponseBodyDataLastError,
      metadata: { 'type': 'array', 'itemType': GetAssetResponseBodyDataMetadata },
      name: 'string',
      publishedResultAvailable: 'boolean',
      sizeBytes: 'number',
      sourceModifiedTime: 'number',
      sourceType: 'string',
      sourceUri: 'string',
      status: 'string',
      updatedAt: 'string',
      videoChunkCount: 'number',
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

export class GetAssetResponseBody extends $dara.Model {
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
   * The asset management properties, original file name, source, number of chunks, metadata, asset-level chunking configuration snapshot, and the current status, lastError, and publishedResultAvailable. This does not include chunkUpdate or clientToken.
   */
  data?: GetAssetResponseBodyData;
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
   * The description of the masked result.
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
      data: GetAssetResponseBodyData,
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

