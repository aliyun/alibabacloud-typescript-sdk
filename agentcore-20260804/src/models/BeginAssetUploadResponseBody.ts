// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BeginAssetUploadResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The stable ID of the asset to which this upload belongs.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * The MIME type of the original file after platform verification or inference. When the upload signature is returned, it is consistent with the Content-Type in the headers and must be carried as-is during the upload.
   * 
   * @example
   * application/pdf
   */
  contentType?: string;
  /**
   * @remarks
   * The ISO 8601 UTC time. It is returned only with the uploadUrl of a valid UPLOADING session. You can obtain the refreshed signature when an idempotent replay of the client token (which must be explicitly provided and match the token saved by the most recent Begin operation) or source version deduplication hits a valid upload session. The expiration of the signature does not mean that the upload intent is expired.
   * 
   * @example
   * 2026-10-27T02:15:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The signed request headers that must be carried as-is during the upload. It is returned only with the uploadUrl of a valid UPLOADING session. It includes the Content-Type and the headers required for the non-overwrite constraint. Do not add, modify, or omit the headers that participate in the signature. Old upload URLs must not overwrite existing original file objects.
   * 
   * @example
   * {"Content-Type":"application/pdf"}
   */
  headers?: { [key: string]: string };
  /**
   * @remarks
   * The status of a newly registered upload is UPLOADING. An idempotent replay of the client token (which must be explicitly provided and match the token saved by the most recent Begin operation) or source version deduplication returns the actual status. A URL is issued only when the status is UPLOADING and the upload intent is valid. When a Begin operation with a sourceETag reuses the current upload target, it may return PENDING, PROCESSING, or COMPLETED, and no further upload or confirmation is required. A PENDING status submits the scheduling with the same taskKey without incrementing the processing generation. An explicit replay with the same clientToken and no sourceETag in the PENDING state still requires submitting the scheduling through CompleteAssetUpload. An identical version does not indicate that the processing is complete. If the idempotent match of the client token hits a FAILED status, the failed status is returned. If a new upload intent encounters a FAILED status or an expired upload intent, a new session is created according to the rules.
   * 
   * @example
   * UPLOADING
   */
  status?: string;
  /**
   * @remarks
   * The stable identifier of this upload session. It is required when you call CompleteAssetUpload after the PUT upload is complete. The current uploadId and processing generation are reused when the clientToken provided by the client matches the token saved by the most recent Begin operation and the canonicalized request is identical, or when a stable assetId and overwrite=true are specified and the sourceETag deduplication condition is met. Source version deduplication does not require a clientToken. Other valid new upload intents generate a new uploadId and internal original file path. If no clientToken is provided, cross-request retry idempotence is not guaranteed.
   * 
   * @example
   * upload-001
   */
  uploadId?: string;
  /**
   * @remarks
   * The short-term presigned PUT URL exclusively for the original file object of this asset. It uniformly uses the public endpoint of Object Storage Service (OSS) and is returned only when the status is UPLOADING and the upload intent is valid. An idempotent replay of the client token (which must be explicitly provided and match the token saved by the most recent Begin operation) or source version deduplication that hits a valid upload session refreshes the signature for the same object path. It is not used to overwrite an original file that has been confirmed as uploaded. It is not returned for PENDING, PROCESSING, COMPLETED, or FAILED statuses. Do not record it in common logs.
   * 
   * @example
   * https://example.com/tenants/1234567890123456/workspaces/ws-001/kb/kb-001/assets/asset-001/original/upload-001/source?signature=REDACTED
   */
  uploadUrl?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      contentType: 'contentType',
      expiresAt: 'expiresAt',
      headers: 'headers',
      status: 'status',
      uploadId: 'uploadId',
      uploadUrl: 'uploadUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      contentType: 'string',
      expiresAt: 'string',
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      status: 'string',
      uploadId: 'string',
      uploadUrl: 'string',
    };
  }

  validate() {
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BeginAssetUploadResponseBody extends $dara.Model {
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
   * The upload information. It includes the assetId, uploadId, actual status, and contentType, as well as the uploadUrl, headers, and expiresAt for a valid UPLOADING session. When a Begin operation with a sourceETag reuses the current upload target, it may return PENDING, PROCESSING, or COMPLETED. In this case, the upload URL is not returned, and no further upload or confirmation is required. Determine whether the upload is complete based on the status. An explicit replay with the same clientToken and no sourceETag in the PENDING state still requires submitting the scheduling through CompleteAssetUpload. After the PUT upload is complete, you must pass this uploadId back to CompleteAssetUpload. The uploadUrl uniformly uses the public endpoint of Object Storage Service (OSS). No fixed upload method or fixed size limit is returned. The expiration of the signature does not indicate that the upload intent is invalid.
   */
  data?: BeginAssetUploadResponseBodyData;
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
      data: BeginAssetUploadResponseBodyData,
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

