// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataQualityScanRunResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the run record for this data quality monitoring task. You can use this ID to query the [run details](https://api.aliyun.com/document/dataworks-public/2024-05-18/GetDataQualityScanRun) and [run logs](https://api.aliyun.com/document/dataworks-public/2024-05-18/GetDataQualityScanRunLog).
   * 
   * @example
   * 248840
   */
  id?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0bc14115***159376359
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

