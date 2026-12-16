// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CloneDataSourceRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the new data source. The name can contain letters, digits, and underscores (_), must start with a letter, and can be up to 60 characters in length. The name must be unique within the workspace and environment of the source data source.
   * 
   * This parameter is required.
   * 
   * @example
   * demo_holo_datasource
   */
  cloneDataSourceName?: string;
  /**
   * @remarks
   * The ID of the data source to clone. Call the [ListDataSources](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataSources) operation and select the data source ID for the corresponding environment from `PagingInfo.DataSources[].DataSource[].Id`.
   * 
   * This parameter is required.
   * 
   * @example
   * 1603612
   */
  id?: number;
  static names(): { [key: string]: string } {
    return {
      cloneDataSourceName: 'CloneDataSourceName',
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloneDataSourceName: 'string',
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

