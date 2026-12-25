// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImageTranslationPlusResponseBodyDataGenFilesResultList extends $dara.Model {
  /**
   * @remarks
   * The URL of the translated image.
   * 
   * @example
   * Image information
   */
  fileUrl?: string;
  /**
   * @remarks
   * The translation language.
   * 
   * @example
   * en
   */
  language?: string;
  static names(): { [key: string]: string } {
    return {
      fileUrl: 'FileUrl',
      language: 'Language',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileUrl: 'string',
      language: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImageTranslationPlusResponseBodyDataGenFiles extends $dara.Model {
  /**
   * @remarks
   * The editor details.
   * 
   * @example
   * Layer information
   */
  editInfo?: string;
  /**
   * @remarks
   * The layer information result.
   */
  resultList?: ImageTranslationPlusResponseBodyDataGenFilesResultList[];
  /**
   * @remarks
   * The URL of the image.
   * 
   * @example
   * image
   */
  srcImage?: string;
  static names(): { [key: string]: string } {
    return {
      editInfo: 'EditInfo',
      resultList: 'ResultList',
      srcImage: 'SrcImage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      editInfo: 'string',
      resultList: { 'type': 'array', 'itemType': ImageTranslationPlusResponseBodyDataGenFilesResultList },
      srcImage: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resultList)) {
      $dara.Model.validateArray(this.resultList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImageTranslationPlusResponseBodyDataResultList extends $dara.Model {
  /**
   * @remarks
   * The file path.
   * 
   * @example
   * https://img.alicdn.com/example.png
   */
  fileUrl?: string;
  static names(): { [key: string]: string } {
    return {
      fileUrl: 'FileUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImageTranslationPlusResponseBodyDataUsageMap extends $dara.Model {
  /**
   * @remarks
   * The number of processed images.
   * 
   * @example
   * 1
   */
  processedImageCount?: number;
  static names(): { [key: string]: string } {
    return {
      processedImageCount: 'ProcessedImageCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      processedImageCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImageTranslationPlusResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The editor protocol information. This parameter is returned only when UseImageEditor is set to true.
   */
  genFiles?: ImageTranslationPlusResponseBodyDataGenFiles[];
  /**
   * @remarks
   * The translated image result.
   */
  resultList?: ImageTranslationPlusResponseBodyDataResultList[];
  /**
   * @remarks
   * The ID of the asynchronous task. You can use this ID to poll the result by calling the queryTaskResult operation.
   * 
   * @example
   * task-abc123
   */
  taskId?: string;
  /**
   * @remarks
   * The usage information, which includes the number of processed images.
   * 
   * @example
   * {"ProcessedImageCount":1}
   */
  usageMap?: ImageTranslationPlusResponseBodyDataUsageMap;
  static names(): { [key: string]: string } {
    return {
      genFiles: 'GenFiles',
      resultList: 'ResultList',
      taskId: 'TaskId',
      usageMap: 'UsageMap',
    };
  }

  static types(): { [key: string]: any } {
    return {
      genFiles: { 'type': 'array', 'itemType': ImageTranslationPlusResponseBodyDataGenFiles },
      resultList: { 'type': 'array', 'itemType': ImageTranslationPlusResponseBodyDataResultList },
      taskId: 'string',
      usageMap: ImageTranslationPlusResponseBodyDataUsageMap,
    };
  }

  validate() {
    if(Array.isArray(this.genFiles)) {
      $dara.Model.validateArray(this.genFiles);
    }
    if(Array.isArray(this.resultList)) {
      $dara.Model.validateArray(this.resultList);
    }
    if(this.usageMap && typeof (this.usageMap as any).validate === 'function') {
      (this.usageMap as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImageTranslationPlusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. This parameter is not returned for successful calls.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The submission result of the asynchronous task.
   */
  data?: ImageTranslationPlusResponseBodyData;
  /**
   * @remarks
   * The error message. This parameter is not returned for successful calls.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * E1AD60F1-BAC7-546B-9533-E7AD02B16E3F
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful. Valid values:
   * - true: The call is successful.
   * - false: The call fails.
   * 
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ImageTranslationPlusResponseBodyData,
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

