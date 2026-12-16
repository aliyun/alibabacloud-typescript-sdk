// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateComputeResourceRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON string for connection configurations. JSON properties use lower camel case and correspond to the Type and ConnectionPropertiesMode parameters. The required envType property specifies the development environment Dev or the production environment Prod. Specify a valid instance or project identifier that the calling identity has permissions to access. The backend reads the configurations of the instance or project.
   * 
   * When using the Hologres instance mode in Alibaba Cloud public cloud, you must also specify regionId, instanceId, database, and authType. For example, if you use the same account, you can use Executor for the development environment and PrimaryAccount for the production environment. If you select SubAccount for the production environment, you must also specify authIdentity. If you enable securityProtocol=authTypeSsl, you must specify sslMode=require.
   * 
   * When using the MaxCompute URL mode, specify project, regionId, endpointMode, and authType. For StarRocks, the instance mode uses regionId, instanceId, and instanceType, while the URL mode uses the connection endpoint. For the complete list of fields, refer to the configuration requirements of the corresponding compute engine.
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *   "envType": "Prod",
   *   "regionId": "cn-beijing",
   *   "instanceId": "hgprecn-cn-x0r3oun4k001",
   *   "database": "testdb",
   *   "authType": "PrimaryAccount",
   *   "securityProtocol": "authTypeNone"
   * }
   */
  connectionProperties?: string;
  /**
   * @remarks
   * The connection configuration mode of the compute resource. Select a mode based on the Type parameter. Common combinations in Alibaba Cloud public cloud are InstanceMode for hologres, UrlMode for odps, and InstanceMode or UrlMode for starrocks. After selecting a mode, configure the ConnectionProperties parameter accordingly.
   * 
   * This parameter is required.
   * 
   * @example
   * InstanceMode
   */
  connectionPropertiesMode?: string;
  /**
   * @remarks
   * The description of the compute resource. The description can be up to 3,000 characters in length.
   * 
   * @example
   * demo_holo_cs
   */
  description?: string;
  /**
   * @remarks
   * The name of the compute resource. The name can contain letters, digits, and underscores (_), and cannot start with a digit or an underscore. It can be up to 255 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * demo_holo_cs
   */
  name?: string;
  /**
   * @remarks
   * The ID of the DataWorks workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  projectId?: number;
  /**
   * @remarks
   * The type of the compute engine to bind. Common valid values include hologres for Hologres, odps for MaxCompute, and starrocks for StarRocks. The Type parameter determines the available ConnectionPropertiesMode and the corresponding connection properties.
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

