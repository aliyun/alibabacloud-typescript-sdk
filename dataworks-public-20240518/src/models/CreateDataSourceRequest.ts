// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataSourceRequest extends $dara.Model {
  /**
   * @remarks
   * The connection configuration of the data source. Pass a JSON string. You must specify the lowercase field name `envType` and set it to `Dev` for the development environment or `Prod` for the production environment. Specify other fields based on the data source type and connection mode. For more information, see [ConnectionProperties](https://www.alibabacloud.com/help/en/dataworks/developer-reference/data-source-connection-information-connectionproperties/).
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
   * The connection configuration mode. Valid values vary based on the `Type` parameter. For example, MySQL supports `InstanceMode` and `UrlMode`. The example shows the instance mode for Hologres over the Internet.
   * 
   * This parameter is required.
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
   * this is a holo datasource
   */
  description?: string;
  /**
   * @remarks
   * The name of the data source. The name can contain letters, digits, and underscores (_), and must start with a letter. It can be up to 60 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * demo_holo_datasource
   */
  name?: string;
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can log on to the [DataWorks console](https://dataworks.console.aliyun.com/overview) and go to the Workspace Management page to obtain the ID.
   * 
   * This parameter identifies the DataWorks workspace for the API call.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  projectId?: number;
  /**
   * @remarks
   * The type of the data source. More than 70 data source types are supported. For a list of data source types, see [Data source types](https://help.aliyun.com/document_detail/2852465.html).
   * 
   * This parameter is required.
   * 
   * @example
   * hologres
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      connectionProperties: 'ConnectionProperties',
      connectionPropertiesMode: 'ConnectionPropertiesMode',
      description: 'Description',
      name: 'Name',
      projectId: 'ProjectId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionProperties: 'string',
      connectionPropertiesMode: 'string',
      description: 'string',
      name: 'string',
      projectId: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

