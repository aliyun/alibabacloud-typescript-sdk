// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMediaInfoResponseBodyMediaInfoWatermark extends $dara.Model {
  /**
   * @remarks
   * The cover URL of the watermarked media asset. This may be omitted.
   * 
   * @example
   * https://cdn.example.com/previews/fe3b2ee26aa271f1b3b1861cdce01201/cover.jpg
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
   * The duration, in milliseconds. This is returned when the watermarked media asset is available and the corresponding information exists.
   * 
   * @example
   * 5000
   */
  durationMs?: number;
  /**
   * @remarks
   * The common error code for watermark failure. This is returned only when the processing fails.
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
   * The file name of the watermarked media asset.
   * 
   * @example
   * travel-cup.png
   */
  fileName?: string;
  /**
   * @remarks
   * The size of the file, in bytes. This is returned when the watermarked media asset is available and the corresponding information exists.
   * 
   * @example
   * 245760
   */
  fileSize?: number;
  /**
   * @remarks
   * The temporary access URL of the watermarked file. This is returned only when the file is available. Query it again after it expires.
   * 
   * @example
   * https://cdn.example.com/assets/2030/01/07/08/image/fe3b2ee26aa271f1b3b1861cdce01201.png
   */
  fileUrl?: string;
  /**
   * @remarks
   * The height in pixels. This is returned when the watermarked media asset is available and the corresponding information exists.
   * 
   * @example
   * 1024
   */
  height?: number;
  /**
   * @remarks
   * The ID of the watermarked media asset. This is returned only when the watermark task is successful and both the original and watermarked media assets are available.
   * 
   * @example
   * fe3b2ee26aa271f1b3b1861cdce01201
   */
  mediaId?: string;
  /**
   * @remarks
   * The media type of the watermarked version.
   * 
   * @example
   * image
   */
  mediaType?: string;
  /**
   * @remarks
   * The watermark processing status. PROCESSING indicates that the watermark is being processed. SUCCESS indicates that the watermark is ready. FAILED indicates that the processing failed.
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
   * New travel mug product display
   */
  title?: string;
  /**
   * @remarks
   * The width in pixels. This is returned when the watermarked media asset is available and the corresponding information exists.
   * 
   * @example
   * 1024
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

export class GetMediaInfoResponseBodyMediaInfo extends $dara.Model {
  /**
   * @remarks
   * The temporary access URL of the cover image.
   * 
   * @example
   * https://cdn.example.com/previews/d493ec9b612371f1b3e6bb9d5492a201/cover.jpg
   */
  coverUrl?: string;
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1894003200000
   */
  creationTime?: number;
  /**
   * @remarks
   * The duration of the media or inspiration, in milliseconds.
   * 
   * @example
   * 5000
   */
  durationMs?: number;
  /**
   * @remarks
   * The additional attributes of the media asset.
   * 
   * @example
   * {}
   */
  dynamicMetadata?: { [key: string]: string };
  /**
   * @remarks
   * The file name. In the media asset query result, this is the downloadable name.
   * 
   * @example
   * travel-cup.png
   */
  fileName?: string;
  /**
   * @remarks
   * The size of the file, in bytes.
   * 
   * @example
   * 245760
   */
  fileSize?: number;
  /**
   * @remarks
   * The temporary access URL of the file. Do not treat this as a permanent URL. Query it again after it expires.
   * 
   * @example
   * https://cdn.example.com/assets/2030/01/07/08/image/d493ec9b612371f1b3e6bb9d5492a201.png
   */
  fileUrl?: string;
  /**
   * @remarks
   * The height in pixels. This value may be empty if media probing is not completed.
   * 
   * @example
   * 1024
   */
  height?: number;
  /**
   * @remarks
   * The business ID of the media asset.
   * 
   * @example
   * d493ec9b612371f1b3e6bb9d5492a201
   */
  mediaId?: string;
  /**
   * @remarks
   * The media type, such as `image` or `video`.
   * 
   * @example
   * image
   */
  mediaType?: string;
  /**
   * @remarks
   * The source type. Valid values are defined by the corresponding module.
   * 
   * @example
   * LocalUpload
   */
  sourceType?: string;
  /**
   * @remarks
   * The current status.
   * 
   * @example
   * Normal
   */
  status?: string;
  /**
   * @remarks
   * The display title. The file name extension is not included when the media asset is renamed.
   * 
   * @example
   * New travel mug product display
   */
  title?: string;
  /**
   * @remarks
   * The watermark processing status and available watermark version information. This is provided when watermark information is available. The outer `MediaId` identifies the original media asset.
   */
  watermark?: GetMediaInfoResponseBodyMediaInfoWatermark;
  /**
   * @remarks
   * The width in pixels. This value may be empty if media probing is not completed.
   * 
   * @example
   * 1024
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
      watermark: GetMediaInfoResponseBodyMediaInfoWatermark,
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

export class GetMediaInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the media asset.
   */
  mediaInfo?: GetMediaInfoResponseBodyMediaInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * This parameter is required.
   * 
   * @example
   * A799AB26-A957-53AB-8ECE-3EE8365A9759
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. The value is `true` if the request is successful.
   * 
   * This parameter is required.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      mediaInfo: 'MediaInfo',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mediaInfo: GetMediaInfoResponseBodyMediaInfo,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.mediaInfo && typeof (this.mediaInfo as any).validate === 'function') {
      (this.mediaInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

