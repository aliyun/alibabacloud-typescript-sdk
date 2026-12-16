// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TestDataSourceConnectivityRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data source to be tested. Call [ListDataSources](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataSources) and select the data source ID for the corresponding environment from PagingInfo.DataSources[].DataSource[].Id.
   * 
   * This parameter is required.
   * 
   * @example
   * 144544
   */
  dataSourceId?: number;
  /**
   * @remarks
   * The ID of the DataWorks workspace where the connectivity test is performed.
   * 
   * This parameter is required.
   * 
   * @example
   * 10001
   */
  projectId?: number;
  /**
   * @remarks
   * The ID of the resource group on which the connectivity test is performed. Select a resource group available to the workspace specified by ProjectId.
   * 
   * This parameter is required.
   * 
   * @example
   * Serverless_res_group_524257424564736_6831777003XXXXX
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      projectId: 'ProjectId',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'number',
      projectId: 'number',
      resourceGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

