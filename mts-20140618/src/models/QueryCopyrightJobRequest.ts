// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryCopyrightJobRequest extends $dara.Model {
  /**
   * @remarks
   * The end creation time, in the UNIX timestamp format.
   * 
   * @example
   * 1627357325
   */
  createTimeEnd?: number;
  /**
   * @remarks
   * The start creation time, in the UNIX timestamp format.
   * 
   * @example
   * 1627357322
   */
  createTimeStart?: number;
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * 2a0697e35a7342859f733a9190c4****
   */
  jobId?: string;
  /**
   * @remarks
   * The watermark level, which indicates the embedding channel. Valid values: 0 (u channel), 1 (uv channels), and 2 (yuv channels).
   * 
   * @example
   * 2
   */
  level?: number;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 0
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 1
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      createTimeEnd: 'CreateTimeEnd',
      createTimeStart: 'CreateTimeStart',
      jobId: 'JobId',
      level: 'Level',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTimeEnd: 'number',
      createTimeStart: 'number',
      jobId: 'string',
      level: 'number',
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

