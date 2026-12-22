// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApplicationConfig extends $dara.Model {
  /**
   * @remarks
   * The application name. You can view the list of application names for each EMR release on the cluster creation page in the EMR console.
   * 
   * This parameter is required.
   * 
   * @example
   * HDFS
   */
  applicationName?: string;
  /**
   * @remarks
   * The configuration file name.
   * 
   * This parameter is required.
   * 
   * @example
   * hdfs-site.xml
   */
  configFileName?: string;
  /**
   * @remarks
   * The configuration item key.
   * 
   * This parameter is required.
   * 
   * @example
   * dfs.namenode.checkpoint.period
   */
  configItemKey?: string;
  /**
   * @remarks
   * The configuration item value.
   * 
   * @example
   * 3600s
   */
  configItemValue?: string;
  /**
   * @remarks
   * The configuration scope. Valid values:
   * - CLUSTER: Cluster level.
   * - NODE_GROUP: Node group level.
   * 
   * Default value: CLUSTER.
   * 
   * @example
   * NODE_GROUP
   */
  configScope?: string;
  /**
   * @remarks
   * The node group ID. This parameter takes effect when ConfigScope is set to NODE_GROUP. The NodeGroupId parameter takes precedence over NodeGroupName.
   * 
   * @example
   * ng-869471354ecd****
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The node group name. This parameter takes effect when ConfigScope is set to NODE_GROUP and NodeGroupId is empty.
   * 
   * @example
   * core-1
   */
  nodeGroupName?: string;
  static names(): { [key: string]: string } {
    return {
      applicationName: 'ApplicationName',
      configFileName: 'ConfigFileName',
      configItemKey: 'ConfigItemKey',
      configItemValue: 'ConfigItemValue',
      configScope: 'ConfigScope',
      nodeGroupId: 'NodeGroupId',
      nodeGroupName: 'NodeGroupName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationName: 'string',
      configFileName: 'string',
      configItemKey: 'string',
      configItemValue: 'string',
      configScope: 'string',
      nodeGroupId: 'string',
      nodeGroupName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

