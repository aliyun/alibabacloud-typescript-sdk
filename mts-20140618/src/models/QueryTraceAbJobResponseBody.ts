// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryTraceAbJobResponseBodyData extends $dara.Model {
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
   * 1627357325
   */
  gmtModified?: number;
  /**
   * @remarks
   * The watermarked video input.
   * 
   * @example
   * {"Bucket":"ivison-test","Location":"oss-cn-shanghai","Object":"test.mp4"}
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
   * The watermark strength.
   * 
   * @example
   * 2
   */
  level?: number;
  /**
   * @remarks
   * The media ID.
   * 
   * @example
   * 437bd2b516ffda105d07b12a9a82****
   */
  mediaId?: string;
  /**
   * @remarks
   * The watermarked video output.
   * 
   * @example
   * {"Bucket":"ivison-test","Location":"oss-cn-shanghai","Object":"out.mp4"}
   */
  output?: string;
  /**
   * @remarks
   * The node result.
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
   * 13466****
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
      mediaId: 'MediaId',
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
      mediaId: 'string',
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

export class QueryTraceAbJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: QueryTraceAbJobResponseBodyData[];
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
   * 338CA33A-AE83-5DF4-B6F2-C6D3ED8143F5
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
      data: { 'type': 'array', 'itemType': QueryTraceAbJobResponseBodyData },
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

