// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryTraceM3u8JobRequest extends $dara.Model {
  /**
   * @remarks
   * The end of the creation time range. The value is a UNIX timestamp.
   * 
   * @example
   * 1527441303
   */
  createTimeEnd?: number;
  /**
   * @remarks
   * The start of the creation time range. The value is a UNIX timestamp.
   * 
   * @example
   * 1527441300
   */
  createTimeStart?: number;
  /**
   * @remarks
   * The job ID. You can obtain the job ID from the response parameters of the API operation used to submit a video tracing watermark M3U8 job.
   * 
   * @example
   * 88c6ca184c0e47098a5b665e2a12****
   */
  jobId?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      createTimeEnd: 'CreateTimeEnd',
      createTimeStart: 'CreateTimeStart',
      jobId: 'JobId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTimeEnd: 'number',
      createTimeStart: 'number',
      jobId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

