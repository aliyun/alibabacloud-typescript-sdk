// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataSetRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The optional request token. The operation checks for duplicate records based on the primary key of the dataset.
   * 
   * @example
   * tf-t0-3-create-record
   */
  clientToken?: string;
  /**
   * @remarks
   * The ID of the dataset to which the record is written.
   * 
   * This parameter is required.
   * 
   * @example
   * dataset-demo
   */
  dataSetId?: string;
  /**
   * @remarks
   * The JSON object string, which must contain the primary key field of the dataset and its value.
   * 
   * This parameter is required.
   * 
   * @example
   * {"key":"tf-t0-3-record","value":"demo"}
   */
  dataSetRecordValues?: string;
  /**
   * @remarks
   * The language type. Valid values: zh (Chinese) and en (English).
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dataSetId: 'DataSetId',
      dataSetRecordValues: 'DataSetRecordValues',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dataSetId: 'string',
      dataSetRecordValues: 'string',
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

