// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitIProductionJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The job ID. Save this ID for use when calling other operations.
   * 
   * @example
   * 39f8e0bc005e4f309379701645f4****
   */
  jobId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 5210DBB0-E327-4D45-ADBC-0B83C8796E26
   */
  requestId?: string;
  /**
   * @remarks
   * The returned result. The result varies depending on the algorithm. For more information, see [Supplementary description of intelligent production operation parameters](https://help.aliyun.com/document_detail/352026.html).
   * 
   * @example
   * { "Code":"Success", "Details":[], "FunctionName":"ImageCartoonize", "JobId":"39f8e0bc005e4f309379701645f4****", "Message":"success", "State":"Success", "Type":"IProduction" }
   */
  result?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      requestId: 'RequestId',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      requestId: 'string',
      result: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

