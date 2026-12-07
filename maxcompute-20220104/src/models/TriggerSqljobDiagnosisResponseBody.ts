// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TriggerSQLJobDiagnosisResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the real-time diagnostic task. You can use this ID to call GetSQLJobDiagnosis to query the results.
   * 
   * @example
   * 5f6db3ed-0331-30a1-b657-b64621d1eb15
   */
  jobInsightId?: string;
  static names(): { [key: string]: string } {
    return {
      jobInsightId: 'jobInsightId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobInsightId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TriggerSQLJobDiagnosisResponseBody extends $dara.Model {
  /**
   * @remarks
   * The information about the real-time diagnostic task.
   */
  data?: TriggerSQLJobDiagnosisResponseBodyData;
  /**
   * @remarks
   * The error code. This parameter is empty if the request is successful.
   * 
   * @example
   * NO_PERMISSION
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This parameter is empty if the request is successful.
   * 
   * @example
   * Access denied.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The status code in the response body. This parameter is empty if the request is successful.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique ID of the request, which can be used for troubleshooting.
   * 
   * @example
   * 4C10A9B2-301D-4D8F-A772-7EC99C000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: TriggerSQLJobDiagnosisResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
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

