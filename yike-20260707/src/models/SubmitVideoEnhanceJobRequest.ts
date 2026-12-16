// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoEnhanceJobRequest extends $dara.Model {
  /**
   * @remarks
   * The height of the output resolution in pixels. Valid values: 240 to 1920. This parameter must be used together with Width and cannot be specified together with TargetShortEdge.
   * 
   * @example
   * 1080
   */
  height?: number;
  /**
   * @remarks
   * The input video configuration. The value is a JSON string that contains the following fields:
   * - Type: the input type. Valid values: `OSS` (an OSS storage path) and `Media` (a media asset ID).
   * - Media: the OSS path or media asset ID.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Type":"OSS","Media":"oss://bucket/path.mp4"} 
   * {"Type":"Media","Media":"<Media asset ID>"}
   */
  input?: string;
  /**
   * @remarks
   * The job parameters. The value is a JSON string that contains the following fields:
   * - OutputFormat: the output format. Valid values: `mp4` and `mov`.
   * - EncodeParams: the encoding parameters. This is an object that contains the following fields: Codec (the codec, valid values: `H264` and `H265`) and Bitrate (the target bitrate in Mbit/s, valid values: 1 to 100).
   * 
   * @example
   * { "EncodeParams": {"Codec": "H265","Bitrate": 5 },"OutputFormat":"mov“}
   */
  jobParams?: string;
  /**
   * @remarks
   * The enhancement model. Set the value to `WonderVSR-Pro`, which is the proprietary generative enhancement model of Wanjing Yike.
   * 
   * @example
   * WonderVSR-Pro
   */
  model?: string;
  /**
   * @remarks
   * The name of the task.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The output configuration. The value is a JSON string that contains the following fields:
   * - Type: the output type, which specifies the storage destination for the generated result. Valid values: `Auto` (automatically registers the result as a media asset in Wanjing Yike) and `OSS` (a custom Alibaba Cloud OSS path).
   * - Media: the OSS path. This field is required when Type is set to `OSS`.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Type":"Auto"} 
   * {"Type":"OSS","Media":"oss://bucket/path.mp4"}
   */
  output?: string;
  /**
   * @remarks
   * The target short edge of the resolution. Valid values: `720` and `1080`.
   * > This parameter is required if Width and Height are not specified. In this case, the system automatically calculates the output Width and Height based on the aspect ratio of the input video.
   * 
   * @example
   * 720
   */
  targetShortEdge?: number;
  /**
   * @remarks
   * The custom user data. The value is a JSON string that is returned as-is in the callback result.
   * The system reserves the NotifyAddress field, which specifies the callback URL. The system sends a callback request to this URL after the task is completed.
   * 
   * @example
   * {"NotifyAddress": "http://xxx.callback.url"}
   */
  userData?: string;
  /**
   * @remarks
   * The width of the output resolution in pixels. Valid values: 240 to 1920. This parameter must be used together with Height and cannot be specified together with TargetShortEdge.
   * 
   * @example
   * 1920
   */
  width?: number;
  static names(): { [key: string]: string } {
    return {
      height: 'Height',
      input: 'Input',
      jobParams: 'JobParams',
      model: 'Model',
      name: 'Name',
      output: 'Output',
      targetShortEdge: 'TargetShortEdge',
      userData: 'UserData',
      width: 'Width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      height: 'number',
      input: 'string',
      jobParams: 'string',
      model: 'string',
      name: 'string',
      output: 'string',
      targetShortEdge: 'number',
      userData: 'string',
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

