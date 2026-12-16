// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataQualityScanRunLogRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data quality monitoring run record. This parameter is required. You can obtain the ID from the `PageInfo.DataQualityScanRuns[].Id` field in the response of the [ListDataQualityScanRuns](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataQualityScanRuns) operation.
   * 
   * @example
   * 10001
   */
  id?: number;
  /**
   * @remarks
   * The starting position of the log, which is the offset relative to the beginning of the file, in bytes. Each query returns a maximum of 512 KB of content.
   * 
   * @example
   * 200
   */
  offset?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      offset: 'Offset',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      offset: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

