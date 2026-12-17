// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitCopyrightJobRequest extends $dara.Model {
  /**
   * @remarks
   * The callback URL for the node result. Currently, only HTTP URLs are supported.
   * 
   * @example
   * http://example.com/callback
   */
  callBack?: string;
  /**
   * @remarks
   * The description of the watermark information.
   * 
   * @example
   * Address: Chuanhe Road, Shangke Road, Pudong New Area, Shanghai
   */
  description?: string;
  /**
   * @remarks
   * The OSS URL of the media file to which you want to add a watermark. Currently, only video files are supported. The value is a JSON object. For more information, see [Input details](https://help.aliyun.com/document_detail/29253.html).
   * 
   * > - The region of the OSS bucket must be the same as the region where MPS is deployed.
   *   
   * - Bucket: the name of the OSS bucket for the input file.
   * - Location: the region where OSS is deployed. The region must be the same as the region where MPS is deployed.
   * - Object: the OSS object to be processed.
   * 
   * @example
   * {"Bucket":"example-bucket","Location":"oss-cn-shanghai","Object":"example.mp4"}
   */
  input?: string;
  /**
   * @remarks
   * The watermark level, which indicates the embedding channel. Valid values: 0 (u channel), 1 (uv channel), and 2 (yuv channel).
   * 
   * @example
   * 2
   */
  level?: number;
  /**
   * @remarks
   * The watermark information to be added.
   * 
   * This parameter is required.
   * 
   * @example
   * T-Head Semiconductor
   */
  message?: string;
  /**
   * @remarks
   * The OSS URL for the output file. The value is a JSON object.
   * 
   * > - The region of the OSS bucket must be the same as the region where MPS is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Bucket":"example-bucket","Location":"oss-cn-shanghai","Object":"example_result.mp4"}
   */
  output?: string;
  /**
   * @remarks
   * The parameters for the watermark job. The value is a JSON string. The following parameters are supported:
   * 
   * - algoType: the algorithm type. Default value: v1.
   *   - v1: long video copyright watermark. Only videos longer than 3 minutes are supported.
   *   - v2: short video copyright watermark.
   * 
   * @example
   * {"algoType":"v2"}
   */
  params?: string;
  /**
   * @remarks
   * The start time of watermark embedding, in seconds. If you do not specify this parameter, the default value is 0.
   * 
   * @example
   * 0
   */
  startTime?: number;
  /**
   * @remarks
   * The total duration of watermark embedding, in seconds. If you do not specify this parameter, the default value is the duration of the video.
   * 
   * @example
   * 10
   */
  totalTime?: number;
  /**
   * @remarks
   * The video URL that supports public network access. If you specify this parameter, it is preferentially used as the node input. Otherwise, the Input parameter is used.
   * 
   * @example
   * http://www.example.com/video/test.mp4
   */
  url?: string;
  /**
   * @remarks
   * The custom user data. The maximum length is 1,024 bytes.
   * 
   * @example
   * 123
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      callBack: 'CallBack',
      description: 'Description',
      input: 'Input',
      level: 'Level',
      message: 'Message',
      output: 'Output',
      params: 'Params',
      startTime: 'StartTime',
      totalTime: 'TotalTime',
      url: 'Url',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callBack: 'string',
      description: 'string',
      input: 'string',
      level: 'number',
      message: 'string',
      output: 'string',
      params: 'string',
      startTime: 'number',
      totalTime: 'number',
      url: 'string',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

