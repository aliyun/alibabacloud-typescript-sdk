// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataQualityScanRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data quality scan. You can obtain the ID from the PageInfo.DataQualityScans[].Id parameter returned by the [ListDataQualityScans](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataQualityScans) operation.
   * 
   * @example
   * 10001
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

