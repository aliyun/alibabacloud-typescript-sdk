// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class BatchGetMediaInfosResponseBodyMediaInfosWatermark extends $dara.Model {
  /**
   * @remarks
   * 水印媒资封面地址，可能省略。
   */
  coverUrl?: string;
  /**
   * @remarks
   * 水印失败的展示错误信息。
   */
  displayErrorMessage?: string;
  /**
   * @remarks
   * 时长，毫秒。水印媒资可用且对应信息存在时返回。
   */
  durationMs?: number;
  /**
   * @remarks
   * 水印失败的公共错误码，仅失败时返回。
   */
  errorCode?: string;
  /**
   * @remarks
   * 水印失败的公共英文错误信息。
   */
  errorMessage?: string;
  /**
   * @remarks
   * 水印媒资文件名。
   */
  fileName?: string;
  /**
   * @remarks
   * 文件大小，字节。水印媒资可用且对应信息存在时返回。
   */
  fileSize?: number;
  /**
   * @remarks
   * 水印文件临时访问地址，仅可用时返回，失效后重新查询。
   */
  fileUrl?: string;
  /**
   * @remarks
   * 像素高度。水印媒资可用且对应信息存在时返回。
   */
  height?: number;
  /**
   * @remarks
   * 水印媒资 ID；仅水印任务成功且原始/水印媒资均可用时返回。
   */
  mediaId?: string;
  /**
   * @remarks
   * 水印媒资类型，使用媒资服务的返回值。
   */
  mediaType?: string;
  /**
   * @remarks
   * 水印交付状态：PROCESSING 处理中、SUCCESS 可用、FAILED 失败；与外层原始媒资状态独立。
   */
  status?: string;
  /**
   * @remarks
   * 水印媒资展示标题。
   */
  title?: string;
  /**
   * @remarks
   * 像素宽度。水印媒资可用且对应信息存在时返回。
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
   * 封面临时访问地址。
   */
  coverUrl?: string;
  /**
   * @remarks
   * 创建时间，Unix 毫秒时间戳。 单位毫秒（宽高不在此列）。
   */
  creationTime?: number;
  /**
   * @remarks
   * 媒体或灵感时长，毫秒。 单位毫秒（宽高不在此列）。
   */
  durationMs?: number;
  /**
   * @remarks
   * 可见动态元数据；默认仅允许的产品字段，不是任意内部元数据。
   */
  dynamicMetadata?: { [key: string]: string };
  /**
   * @remarks
   * 文件名；媒资查询结果中为可下载名称。
   */
  fileName?: string;
  /**
   * @remarks
   * 文件大小，字节。
   */
  fileSize?: number;
  /**
   * @remarks
   * 文件临时访问地址；不要视为永久 URL，失效后重新查询。
   */
  fileUrl?: string;
  /**
   * @remarks
   * 像素高度；尚未探测完成时可能为空。
   */
  height?: number;
  /**
   * @remarks
   * 媒资业务 ID。
   */
  mediaId?: string;
  /**
   * @remarks
   * 媒体类型；模型配置使用 image/video，媒资返回值以实际上游为准。
   */
  mediaType?: string;
  /**
   * @remarks
   * 来源类型；取值按对应模块定义。
   */
  sourceType?: string;
  /**
   * @remarks
   * 状态；不同模块的枚举见状态说明。
   */
  status?: string;
  /**
   * @remarks
   * 展示标题；媒资改名时不带扩展名。
   */
  title?: string;
  /**
   * @remarks
   * 独立水印处理信息。POP 保留外层原始媒资并附带本对象；水印功能关闭或没有映射记录时省略。本对象的成功或失败不改变原任务计费结算。
   */
  watermark?: BatchGetMediaInfosResponseBodyMediaInfosWatermark;
  /**
   * @remarks
   * 像素宽度；尚未探测完成时可能为空。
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
   * 未能返回详情的媒资 ID 列表。
   */
  ignoredList?: string[];
  /**
   * @remarks
   * 媒资详情列表。
   */
  mediaInfos?: BatchGetMediaInfosResponseBodyMediaInfos[];
  /**
   * @remarks
   * 本次请求标识。
   * 
   * This parameter is required.
   */
  requestId?: string;
  /**
   * @remarks
   * 成功响应固定为 true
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

