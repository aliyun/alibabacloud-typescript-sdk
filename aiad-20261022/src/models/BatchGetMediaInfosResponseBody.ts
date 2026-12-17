// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class BatchGetMediaInfosResponseBodyMediaInfosWatermark extends $dara.Model {
  /**
   * @remarks
   * The cover URL of the watermarked media asset. This may be omitted.
   * 
   * @example
   * https://cdn.example.com/previews/fe3b2ee26aa271f1b3b1861cdce06002.jpg
   */
  coverUrl?: string;
  /**
   * @remarks
   * The display error message for watermark failure.
   * 
   * @example
   * Resource not found
   */
  displayErrorMessage?: string;
  /**
   * @remarks
   * The duration of the watermarked version in milliseconds. This is returned when the watermark is available and the duration is obtained.
   * 
   * @example
   * 5000
   */
  durationMs?: number;
  /**
   * @remarks
   * The common error code for watermark failure. This is returned only when the watermark processing fails.
   * 
   * @example
   * ResourceNotFound
   */
  errorCode?: string;
  /**
   * @remarks
   * The common English error message for watermark failure.
   * 
   * @example
   * The requested resource was not found
   */
  errorMessage?: string;
  /**
   * @remarks
   * The recommended download file name for the watermarked version. This is returned when the watermarked version is available.
   * 
   * @example
   * Travel Mug New Product Display.mp4
   */
  fileName?: string;
  /**
   * @remarks
   * The file size in bytes. This is returned when the watermarked media asset is available and the corresponding information exists.
   * 
   * @example
   * 2814080
   */
  fileSize?: number;
  /**
   * @remarks
   * The temporary access URL of the watermarked file. This is returned only when it is available. Query it again after it expires.
   * 
   * @example
   * https://cdn.example.com/assets/fe3b2ee26aa271f1b3b1861cdce06002.mp4
   */
  fileUrl?: string;
  /**
   * @remarks
   * The height in pixels. This is returned when the watermarked media asset is available and the corresponding information exists.
   * 
   * @example
   * 720
   */
  height?: number;
  /**
   * @remarks
   * The ID of the watermarked media asset. This is returned only when the watermark task is successful and both the original and watermarked media assets are available.
   * 
   * @example
   * fe3b2ee26aa271f1b3b1861cdce06002
   */
  mediaId?: string;
  /**
   * @remarks
   * The media type of the watermarked version.
   * 
   * @example
   * video
   */
  mediaType?: string;
  /**
   * @remarks
   * The watermark status. `PROCESSING` indicates that the watermark is being processed, `SUCCESS` indicates that the watermark is available, and `FAILED` indicates that the watermark processing failed.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The display title of the watermarked media asset.
   * 
   * @example
   * Travel Mug New Product Display
   */
  title?: string;
  /**
   * @remarks
   * The width in pixels. This is returned when the watermarked media asset is available and the corresponding information exists.
   * 
   * @example
   * 1280
   */
  width?: number;
  static names(): { [key: string]: string } {
    return {
      coverUrl: 'CoverUrl',
      displayErrorMessage: 'DisplayErrorMessage',
      durationMs: 'DurationMs',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      fileName: 'FileName',
      fileSize: 'FileSize',
      fileUrl: 'FileUrl',
      height: 'Height',
      mediaId: 'MediaId',
      mediaType: 'MediaType',
      status: 'Status',
      title: 'Title',
      width: 'Width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      coverUrl: 'string',
      displayErrorMessage: 'string',
      durationMs: 'number',
      errorCode: 'string',
      errorMessage: 'string',
      fileName: 'string',
      fileSize: 'number',
      fileUrl: 'string',
      height: 'number',
      mediaId: 'string',
      mediaType: 'string',
      status: 'string',
      title: 'string',
      width: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchGetMediaInfosResponseBodyMediaInfos extends $dara.Model {
  /**
   * @remarks
   * The temporary access URL of the media asset cover. This is provided when the media asset status is Normal and a cover exists.
   * 
   * @example
   * https://cdn.example.com/previews/d493ec9b612371f1b3e6bb9d54926602.jpg
   */
  coverUrl?: string;
  /**
   * @remarks
   * The creation time. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1894003200000
   */
  creationTime?: number;
  /**
   * @remarks
   * The duration of the media asset in milliseconds. This can be empty if no duration is available.
   * 
   * @example
   * 5000
   */
  durationMs?: number;
  /**
   * @remarks
   * The additional attributes of the media asset. You can read the asset type through MediaAssetType, such as Image or Video. If this attribute is missing, treat it as a null value.
   * 
   * @example
   * {}
   */
  dynamicMetadata?: { [key: string]: string };
  /**
   * @remarks
   * The recommended file name for downloading, which usually consists of the display title and the file extension.
   * 
   * @example
   * Travel Mug New Product Display.mp4
   */
  fileName?: string;
  /**
   * @remarks
   * The file size in bytes.
   * 
   * @example
   * 2949120
   */
  fileSize?: number;
  /**
   * @remarks
   * The temporary access URL of the media asset file. This is provided only when the media asset status is Normal and an available URL exists. You can query it again after the URL expires.
   * 
   * @example
   * https://cdn.example.com/assets/d493ec9b612371f1b3e6bb9d54926602.mp4
   */
  fileUrl?: string;
  /**
   * @remarks
   * The height in pixels. This may be empty if detection is not completed.
   * 
   * @example
   * 720
   */
  height?: number;
  /**
   * @remarks
   * The business ID of the media asset.
   * 
   * @example
   * d493ec9b612371f1b3e6bb9d54926602
   */
  mediaId?: string;
  /**
   * @remarks
   * The media type, such as `image` or `video`.
   * 
   * @example
   * video
   */
  mediaType?: string;
  /**
   * @remarks
   * The source of the media asset. For example, LocalUpload indicates local upload, RemoteImport indicates import by URL, and Generation indicates output from a generation task.
   * 
   * @example
   * Generation
   */
  sourceType?: string;
  /**
   * @remarks
   * The current status of the media asset. For example, Normal indicates normal, Uploading indicates uploading, Processing indicates processing, and Blocked indicates restricted. For returned media assets that are not in the Normal status, the file URL, cover URL, and watermark information are unavailable.
   * 
   * @example
   * Normal
   */
  status?: string;
  /**
   * @remarks
   * The display title. The extension is not included when the media asset is renamed.
   * 
   * @example
   * Travel Mug New Product Display
   */
  title?: string;
  /**
   * @remarks
   * Returned when the original media asset is available and watermark processing information exists. If the status is PROCESSING, you can query it later. If the status is SUCCESS, you can read the watermarked version. If the status is FAILED, you can view the error message.
   */
  watermark?: BatchGetMediaInfosResponseBodyMediaInfosWatermark;
  /**
   * @remarks
   * The width in pixels. This may be empty if detection is not completed.
   * 
   * @example
   * 1280
   */
  width?: number;
  static names(): { [key: string]: string } {
    return {
      coverUrl: 'CoverUrl',
      creationTime: 'CreationTime',
      durationMs: 'DurationMs',
      dynamicMetadata: 'DynamicMetadata',
      fileName: 'FileName',
      fileSize: 'FileSize',
      fileUrl: 'FileUrl',
      height: 'Height',
      mediaId: 'MediaId',
      mediaType: 'MediaType',
      sourceType: 'SourceType',
      status: 'Status',
      title: 'Title',
      watermark: 'Watermark',
      width: 'Width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      coverUrl: 'string',
      creationTime: 'number',
      durationMs: 'number',
      dynamicMetadata: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      fileName: 'string',
      fileSize: 'number',
      fileUrl: 'string',
      height: 'number',
      mediaId: 'string',
      mediaType: 'string',
      sourceType: 'string',
      status: 'string',
      title: 'string',
      watermark: BatchGetMediaInfosResponseBodyMediaInfosWatermark,
      width: 'number',
    };
  }

  validate() {
    if(this.dynamicMetadata) {
      $dara.Model.validateMap(this.dynamicMetadata);
    }
    if(this.watermark && typeof (this.watermark as any).validate === 'function') {
      (this.watermark as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchGetMediaInfosResponseBody extends $dara.Model {
  /**
   * @remarks
   * The IDs of the media assets whose details are not returned in this request. The request can still be successful even if some IDs appear in this list.
   */
  ignoredList?: string[];
  /**
   * @remarks
   * The media assets whose details can be returned, arranged in the relative order of the request. If the same visible media asset is requested multiple times, the corresponding duplicates appear in the result.
   */
  mediaInfos?: BatchGetMediaInfosResponseBodyMediaInfos[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * This parameter is required.
   * 
   * @example
   * 7C05EDF2-AC7B-5CD7-85D6-B8D8AD10A1D4
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the query is successful. If the value is true, some media assets may still be listed in IgnoredList.
   * 
   * This parameter is required.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      ignoredList: 'IgnoredList',
      mediaInfos: 'MediaInfos',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ignoredList: { 'type': 'array', 'itemType': 'string' },
      mediaInfos: { 'type': 'array', 'itemType': BatchGetMediaInfosResponseBodyMediaInfos },
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.ignoredList)) {
      $dara.Model.validateArray(this.ignoredList);
    }
    if(Array.isArray(this.mediaInfos)) {
      $dara.Model.validateArray(this.mediaInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

