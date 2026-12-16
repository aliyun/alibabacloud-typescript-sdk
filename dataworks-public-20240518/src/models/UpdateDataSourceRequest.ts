// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDataSourceRequest extends $dara.Model {
  /**
   * @remarks
   * The connection configurations of the data source. Pass a JSON string. You must specify `envType`, which must be consistent with the current environment of the data source. Specify other fields based on the data source type and connection mode. For more information, see [Connection properties of data sources](https://www.alibabacloud.com/help/en/dataworks/developer-reference/data-source-connection-information-connectionproperties/).
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *   "envType": "Dev",
   *   "regionId": "cn-beijing",
   *   "instanceId": "hgprecn-cn-x0r3oun4k001",
   *   "database": "testdb",
   *   "securityProtocol": "authTypeNone",
   *   "authType": "Executor"
   * }
   */
  connectionProperties?: string;
  /**
   * @remarks
   * The connection configuration mode. If this parameter is not specified, the current mode of the data source is used. Example: Instance mode for Hologres over the Internet.
   * 
   * @example
   * InstanceMode
   */
  connectionPropertiesMode?: string;
  /**
   * @remarks
   * The description of the data source. The description can be up to 3,000 characters in length.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The ID of the data source to be updated. Call the [ListDataSources](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataSources) operation and obtain the data source ID for the corresponding environment from `PagingInfo.DataSources[].DataSource[].Id`.
   * 
   * This parameter is required.
   * 
   * @example
   * 16033
   */
  id?: number;
  /**
   * @remarks
   * The ID of the DataWorks workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 5678
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      connectionProperties: 'ConnectionProperties',
      connectionPropertiesMode: 'ConnectionPropertiesMode',
      description: 'Description',
      id: 'Id',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionProperties: 'string',
      connectionPropertiesMode: 'string',
      description: 'string',
      id: 'number',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

