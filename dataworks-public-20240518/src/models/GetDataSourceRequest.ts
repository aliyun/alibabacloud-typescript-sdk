// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataSourceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data source to query. You can call the [ListDataSources](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataSources) operation and obtain the data source ID for the corresponding environment from `PagingInfo.DataSources[].DataSource[].Id`.
   * 
   * This parameter is required.
   * 
   * @example
   * 16035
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

