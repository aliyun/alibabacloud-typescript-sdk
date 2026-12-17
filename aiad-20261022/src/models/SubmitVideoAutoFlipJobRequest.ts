// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoAutoFlipJobRequest extends $dara.Model {
  /**
   * @remarks
   * The client token for idempotent submission. Keep the same value for retries of the same logical request, and use a new value for a new request. Maximum of 128 characters.
   * 
   * @example
   * be732f4a-e217-4d88-a8b2-7c235e56168c
   */
  clientToken?: string;
  /**
   * @remarks
   * The media asset ID of the source video. The video must be accessible to the current caller and in the Normal state. The file size must be greater than 0 and not exceed the current media asset size limit of 5 GiB. URLs are not accepted. The value cannot be blank or contain control characters. The length is 1 to 128 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * 29fe30a0efa971f1ae2a7937aca6df02
   */
  mediaId?: string;
  /**
   * @remarks
   * The height of the output video in pixels. This parameter is required and must be a positive integer. No default value. This parameter is not limited to portrait orientation or a 9:16 aspect ratio. Minimum value: 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1920
   */
  outputHeight?: number;
  /**
   * @remarks
   * The width of the output video in pixels. This parameter is required and must be a positive integer. No default value. Minimum value: 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1080
   */
  outputWidth?: number;
  /**
   * @remarks
   * The custom data in the JSON object string format, which can be retrieved when you query the job. Omit NotifyAddress or leave it empty. Maximum of 8,192 characters.
   * 
   * @example
   * {"campaign":"spring-demo"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      mediaId: 'MediaId',
      outputHeight: 'OutputHeight',
      outputWidth: 'OutputWidth',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      mediaId: 'string',
      outputHeight: 'number',
      outputWidth: 'number',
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

