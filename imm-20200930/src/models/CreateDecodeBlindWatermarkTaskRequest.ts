// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Notification } from "./Notification";


export class CreateDecodeBlindWatermarkTaskRequest extends $dara.Model {
  /**
   * @remarks
   * A parameter from the legacy DecodeBlindWatermark operation. The quality of the output image. Valid values: 70 to 100. Default value: 90.
   * 
   * A higher quality value results in a larger image size and better watermark extraction quality.
   * 
   * @example
   * 90
   */
  imageQuality?: number;
  /**
   * @remarks
   * A parameter from the legacy DecodeBlindWatermark operation. The watermark algorithm model. Valid values: FFT, FFT_FULL, DWT, and DWT_IBG. Default value: FFT.
   * 
   * If this parameter is left empty, the new version is used. Otherwise, the legacy version is used.
   * 
   * @example
   * FFT
   */
  model?: string;
  /**
   * @remarks
   * The message notification configuration. For more information, click Notification. For the format of asynchronous notification messages, see [Asynchronous notification message format](https://help.aliyun.com/document_detail/2743997.html).
   */
  notification?: Notification;
  /**
   * @remarks
   * A parameter from the legacy DecodeBlindWatermark operation. The OSS URI of the image before the blind watermark is added.
   * 
   * You do not need to set this parameter when the Model parameter is set to DWT or DWT_IBG.
   * 
   * The OSS URL format is `oss://<bucket>/<object>`, where `<bucket>` is the name of the OSS bucket that resides in the same region as the current project, and `<object>` is the full path of the file including the file name extension.
   * 
   * @example
   * oss://imm-test/testcases/watermarktestbefore.jpg
   */
  originalImageURI?: string;
  /**
   * @remarks
   * The name of the project. For more information, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * >Notice: The project name must be the same as the one used when adding the blind watermark ([EncodeBlindWatermark](https://help.aliyun.com/document_detail/2743655.html)). Otherwise, the extraction fails.
   * 
   * This parameter is required.
   * 
   * @example
   * immtest
   */
  projectName?: string;
  /**
   * @remarks
   * The OSS URL of the image.
   * 
   * The OSS URL format is `oss://<bucket>/<object>`, where `<bucket>` is the name of the OSS bucket that resides in the same region as the current project, and `<object>` is the full path of the file including the file name extension.
   * 
   * This parameter is required.
   * 
   * @example
   * oss://target/sampleobject.jpg
   */
  sourceURI?: string;
  /**
   * @remarks
   * The extraction level of the watermark, which controls the extraction precision. A higher level increases the processing time but improves the extraction quality. Valid values:
   * - low
   * - medium
   * - high
   * 
   * @example
   * low
   */
  strengthLevel?: string;
  /**
   * @remarks
   * A parameter from the legacy DecodeBlindWatermark operation. The OSS URI where the image is saved after the blind watermark is extracted.
   * 
   * The OSS URL format is `oss://<bucket>/<object>`, where `<bucket>` is the name of the OSS bucket that resides in the same region as the current project, and `<object>` is the full path of the file including the file name extension.
   * 
   * @example
   * oss://target/targetobject.jpg
   */
  targetURI?: string;
  /**
   * @remarks
   * The user-defined data. This data is returned in asynchronous message notifications to help you associate and process the notifications in your system. The maximum length is 2,048 bytes.
   * 
   * @example
   * test-data
   */
  userData?: string;
  /**
   * @remarks
   * The type of the embedded watermark. Valid values:
   * - text
   * 
   * Image watermarks are not supported. Therefore, you can only set this parameter to text.
   * 
   * @example
   * text
   */
  watermarkType?: string;
  static names(): { [key: string]: string } {
    return {
      imageQuality: 'ImageQuality',
      model: 'Model',
      notification: 'Notification',
      originalImageURI: 'OriginalImageURI',
      projectName: 'ProjectName',
      sourceURI: 'SourceURI',
      strengthLevel: 'StrengthLevel',
      targetURI: 'TargetURI',
      userData: 'UserData',
      watermarkType: 'WatermarkType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageQuality: 'number',
      model: 'string',
      notification: Notification,
      originalImageURI: 'string',
      projectName: 'string',
      sourceURI: 'string',
      strengthLevel: 'string',
      targetURI: 'string',
      userData: 'string',
      watermarkType: 'string',
    };
  }

  validate() {
    if(this.notification && typeof (this.notification as any).validate === 'function') {
      (this.notification as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

