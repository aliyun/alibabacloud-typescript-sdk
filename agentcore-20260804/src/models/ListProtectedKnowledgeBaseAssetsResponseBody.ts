// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProtectedKnowledgeBaseAssetsResponseBodyItemsChunkConfigurationPreprocessRules extends $dara.Model {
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

export class ListProtectedKnowledgeBaseAssetsResponseBodyItemsChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * The heading split level. This parameter is required when the strategy is BY_HEADING, and the value ranges from 1 to 6. Headings at or below this level are used as boundaries. Deeper headings are kept in the body text. Overlong sections fall back to paragraphs or sentences. Documents without headings fall back to intelligent splitting. It is ignored for other strategies and verified by the backend based on the strategy.
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * The maximum chunk length. The value ranges from 1 to 6000 characters. It follows the character length standard of EB and is not the number of tokens. If omitted, the server default value is used.
   * 
   * @example
   * 512
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * The overlap length. This parameter takes effect only when the strategy is BY_LENGTH. The unit is characters, and the default value is 0. The valid value must be greater than or equal to 0 and less than the valid maxChunkSize. The length after overlapping still does not exceed the maximum chunk length. It is ignored for other strategies and verified by the backend based on the strategy.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules before splitting.
   */
  preprocessRules?: ListProtectedKnowledgeBaseAssetsResponseBodyItemsChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * The separator. This parameter is required and cannot be empty when the strategy is BY_SEPARATOR. It matches the literal string as a whole and does not use regular expressions. It is ignored for other strategies.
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
      preprocessRules: ListProtectedKnowledgeBaseAssetsResponseBodyItemsChunkConfigurationPreprocessRules,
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

export class ListProtectedKnowledgeBaseAssetsResponseBodyItemsLastError extends $dara.Model {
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

export class ListProtectedKnowledgeBaseAssetsResponseBodyItemsMetadata extends $dara.Model {
  /**
   * @remarks
   * The field name declared in metadataSchema. It must be unique within the same request. Fixed value and system variable fields are generated by the server and cannot be overwritten by customers.
   * 
   * This parameter is required.
   * 
   * @example
   * department
   */
  key?: string;
  /**
   * @remarks
   * The string parsed according to the schema type. If omitted or empty during upload, it indicates that no value is assigned and it is filled by the schema. If omitted, null, or an empty string in UpdateAsset, it indicates that the key is deleted, and unsubmitted keys remain unchanged. DATETIME accepts ISO 8601 with time zone, yyyy-MM-dd HH:mm:ss, or yyyy-MM-dd.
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

export class ListProtectedKnowledgeBaseAssetsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The stable ID of the asset. You can specify it when creating an asset. If assetId is not specified but clientToken is provided, the platform stably derives it based on the resource scope and clientToken. If neither is provided, a new asset is created for each request. If overwrite is set to true, a new upload session can be registered for the same asset, and the old published version continues to be used before the new result is published.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * The effective chunk configuration used for the current asset processing. The explicit configuration uploaded takes precedence over the knowledge base default value. Subsequent modifications to the knowledge base configuration do not change this snapshot.
   */
  chunkConfiguration?: ListProtectedKnowledgeBaseAssetsResponseBodyItemsChunkConfiguration;
  /**
   * @remarks
   * The total number of chunks in the currently published result. The value is 0 before the first publication. During re-chunking or editing, the published result is still counted.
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
   * Indicates whether the asset is enabled. If disabled, it is excluded from normal viewing, retrieval, and downloading. Management APIs remain subject to management permissions.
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
   * The desensitized error of the current upload or processing. It does not contain internal credentials, paths, or run identifiers.
   */
  lastError?: ListProtectedKnowledgeBaseAssetsResponseBodyItemsLastError;
  /**
   * @remarks
   * The complete list of effective metadata key-value pairs, including constants and system variable results. Patches involving retrieval projections do not overwrite old effective values before new results are published.
   * 
   * @example
   * [{"key":"department","value":"engineering"}]
   */
  metadata?: ListProtectedKnowledgeBaseAssetsResponseBodyItemsMetadata[];
  /**
   * @remarks
   * The display name of the asset. The default value is the uploaded file name. You can call UpdateAsset to modify the display name.
   * 
   * @example
   * guide.pdf
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the published result is available. The value is true if a published version exists and the asset is not disabled or deleted. It may still be true if re-chunking or editing fails, and is false if the first processing fails.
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
   * The last modification time of the source file in UTC epoch milliseconds. This parameter is not returned if it is not provided.
   * 
   * @example
   * 1793066400000
   */
  sourceModifiedTime?: number;
  /**
   * @remarks
   * The import channel of the asset, such as UPLOAD or OSS. It is recorded by the platform based on the trusted access path and is not used to grant access permissions.
   * 
   * @example
   * UPLOAD
   */
  sourceType?: string;
  /**
   * @remarks
   * The URI of the original file source. It is used only for tracing, not for download authorization, and does not trigger server-side fetching.
   * 
   * @example
   * oss://source-bucket/path/guide.pdf
   */
  sourceUri?: string;
  /**
   * @remarks
   * The current upload or processing status of the document. Uploads, rebuilds, and chunk body edits are polled through GetAsset. PENDING indicates waiting for processing, PROCESSING indicates processing, COMPLETED indicates that the publication is complete, and FAILED indicates that the final processing failed and lastError is returned. It does not represent the result of a historical request. There is no readable result if the first processing fails. During overwrite uploads, rebuilds, or edits, and after failures, the published result remains readable if the enabled and deleted statuses allow it.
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
      chunkConfiguration: ListProtectedKnowledgeBaseAssetsResponseBodyItemsChunkConfiguration,
      chunkCount: 'number',
      contentType: 'string',
      createdAt: 'string',
      enabled: 'boolean',
      fileName: 'string',
      knowledgeBaseId: 'string',
      lastError: ListProtectedKnowledgeBaseAssetsResponseBodyItemsLastError,
      metadata: { 'type': 'array', 'itemType': ListProtectedKnowledgeBaseAssetsResponseBodyItemsMetadata },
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

export class ListProtectedKnowledgeBaseAssetsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. SUCCESS is returned if the request succeeds, and the corresponding error code is returned if the request fails.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code returned for the request.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The protected assets that are verified and visible on the current page.
   */
  items?: ListProtectedKnowledgeBaseAssetsResponseBodyItems[];
  /**
   * @remarks
   * The page size used for the request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The processing result of the request. If the request fails, check the cause based on the code parameter.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The token used to continue pagination. Pass this token as is to retrieve the next page. If it is empty, pagination ends. Do not use totalCount to determine the next page. Cross-page snapshots are not guaranteed during concurrent uploads, overwrites, deletions, or status changes.
   * 
   * @example
   * asset-020
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request. Provide this ID when troubleshooting issues.
   * 
   * @example
   * A4B61D85-7B55-4CE2-A1AC-117D60F34026
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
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
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      items: { 'type': 'array', 'itemType': ListProtectedKnowledgeBaseAssetsResponseBodyItems },
      maxResults: 'number',
      message: 'string',
      nextToken: 'string',
      requestId: 'string',
      success: 'boolean',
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

