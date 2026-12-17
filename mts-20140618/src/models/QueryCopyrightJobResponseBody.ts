// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryCopyrightJobResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The callback URL.
   * 
   * @example
   * http://callbacktest.com/callback
   */
  callback?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1627357322
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 1627357328
   */
  gmtModified?: number;
  /**
   * @remarks
   * The input video for watermarking.
   * 
   * @example
   * {"Bucket":"ivison-test","Location":"oss-cn-shanghai","Object":"gambling.mp4"}
   */
  input?: string;
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * bfb786c639894f4d80648792021e****
   */
  jobId?: string;
  /**
   * @remarks
   * The watermark level.
   * 
   * @example
   * 2
   */
  level?: number;
  /**
   * @remarks
   * The watermark information.
   * 
   * @example
   * T-Head Semiconductor(Shanghai)
   */
  message?: string;
  /**
   * @remarks
   * The output video with the watermark.
   * 
   * @example
   * {"Bucket":"ivison-test","Location":"oss-cn-shanghai","Object":"out.mp4"}
   */
  output?: string;
  /**
   * @remarks
   * The task result.
   * 
   * @example
   * {"Code":"success","Message":"ok"}
   */
  result?: string;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * success
   */
  status?: string;
  /**
   * @remarks
   * The user data.
   * 
   * @example
   * 123
   */
  userData?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 1346693***
   */
  userId?: number;
  static names(): { [key: string]: string } {
    return {
      callback: 'Callback',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      input: 'Input',
      jobId: 'JobId',
      level: 'Level',
      message: 'Message',
      output: 'Output',
      result: 'Result',
      status: 'Status',
      userData: 'UserData',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callback: 'string',
      gmtCreate: 'number',
      gmtModified: 'number',
      input: 'string',
      jobId: 'string',
      level: 'number',
      message: 'string',
      output: 'string',
      result: 'string',
      status: 'string',
      userData: 'string',
      userId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryCopyrightJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: QueryCopyrightJobResponseBodyData[];
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * ok
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 5CA6E020-4102-4FFF-AA56-5ED7ECD811A1
   */
  requestId?: string;
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  statusCode?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      statusCode: 'StatusCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': QueryCopyrightJobResponseBodyData },
      message: 'string',
      requestId: 'string',
      statusCode: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

