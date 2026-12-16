// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataQualityScanRunRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data quality scan run. This parameter is required. You can obtain the ID from the PageInfo.DataQualityScanRuns[].Id parameter returned by the [ListDataQualityScanRuns](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataQualityScanRuns) operation.
   * 
   * @example
   * 1006059507
   */
  id?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

