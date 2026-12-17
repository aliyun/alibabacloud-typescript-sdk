// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoSuperResolutionJobRequest extends $dara.Model {
  /**
   * @remarks
   * The algorithm tier. This parameter is case-sensitive. If this parameter is not specified or is set to null, the default value is standard. Valid values: standard and pro.
   * 
   * @example
   * pro
   */
  algoType?: string;
  /**
   * @remarks
   * The idempotence token. The token can be up to 128 characters in length and cannot contain control characters. Reuse the original value for retries. Even if other parameters change, the same token returns the task ID of the first submission. Use a new value when creating a new task.
   * 
   * @example
   * 0ea79ae9-c1fd-4a98-b051-e254e7a3b427
   */
  clientToken?: string;
  /**
   * @remarks
   * The media asset ID of the source video. The video must be accessible to the current caller and in the Normal state. The file size must be greater than 0 and not exceed the current media asset size limit of 5 GiB. URLs are not accepted. The value cannot be empty or contain control characters. The length must be 1 to 128 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * 29fe30a0efa971f1ae2a7937aca6df02
   */
  mediaId?: string;
  /**
   * @remarks
   * The enhancement strength. This parameter applies only when AlgoType is set to pro. If this parameter is omitted or set to null, the default value is mid. If AlgoType is set to standard, you must omit this parameter or set it to null. Valid values: low, mid, and high.
   * 
   * @example
   * mid
   */
  strength?: string;
  /**
   * @remarks
   * The pixel count for the short side of the output video. The long side is scaled proportionally. If this parameter is not specified or is set to null, the default value is 1080. Valid values: 720, 1080, and 1440.
   * 
   * @example
   * 1080
   */
  targetResolution?: number;
  /**
   * @remarks
   * The custom data. Serialize a JSON object into a string with a maximum length of 8,192 characters. You can retrieve this value when querying the task. This operation does not support callbacks. Omit NotifyAddress.
   * 
   * @example
   * {"campaign":"spring-demo"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      algoType: 'AlgoType',
      clientToken: 'ClientToken',
      mediaId: 'MediaId',
      strength: 'Strength',
      targetResolution: 'TargetResolution',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algoType: 'string',
      clientToken: 'string',
      mediaId: 'string',
      strength: 'string',
      targetResolution: 'number',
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

