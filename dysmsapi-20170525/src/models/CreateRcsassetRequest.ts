// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateRCSAssetRequest extends $dara.Model {
  /**
   * @remarks
   * The OSS key of the asset file. After you obtain the OSS configurations by calling the GetOSSInfoForUploadFile operation and upload the file directly to OSS, pass the returned ossKey value. This parameter is required and can be up to 512 characters in length.
   * 
   * For more information about how to upload a file to OSS and obtain the AssetFileOssKey, see [Upload files to OSS](https://www.alibabacloud.com/help/en/sms/upload-files-through-oss).
   * 
   * This parameter is required.
   * 
   * @example
   * media/image_20260101.jpg
   */
  assetFileOssKey?: string;
  /**
   * @remarks
   * The type of the asset file. This parameter is required. Valid values:
   * 
   * - **1**: Image. Supported formats include JPG, JPEG, PNG, BMP, and GIF. The maximum size is 20 MB.
   * - **2**: Audio. Supported formats include AMR, MP3, M4A, and AAC. The maximum size is 20 MB.
   * - **3**: Video. Supported formats include 3GP, MP4, and WEBM. The maximum size is 20 MB.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  assetFileType?: number;
  /**
   * @remarks
   * The signature name. This parameter is required and can be up to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud
   */
  signName?: string;
  /**
   * @remarks
   * The OSS key of the thumbnail file. This parameter is optional for images, but required for audio and video files. Supported formats include JPG, JPEG, PNG, and BMP. The maximum size is 64 KB. The value can be up to 512 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * media/thumb_20260101.jpg
   */
  thumbnailFileOssKey?: string;
  static names(): { [key: string]: string } {
    return {
      assetFileOssKey: 'AssetFileOssKey',
      assetFileType: 'AssetFileType',
      signName: 'SignName',
      thumbnailFileOssKey: 'ThumbnailFileOssKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetFileOssKey: 'string',
      assetFileType: 'number',
      signName: 'string',
      thumbnailFileOssKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

