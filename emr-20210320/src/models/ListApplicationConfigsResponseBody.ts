// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListApplicationConfigsResponseBodyApplicationConfigs extends $dara.Model {
  /**
   * @remarks
   * The name of the application.
   * 
   * @example
   * HDFS
   */
  applicationName?: string;
  /**
   * @remarks
   * The effective status of the configuration value.
   * 
   * @example
   * EFFECT
   */
  configEffectState?: string;
  /**
   * @remarks
   * The name of the configuration file.
   * 
   * @example
   * hdfs-site.xml
   */
  configFileName?: string;
  /**
   * @remarks
   * The key of the configuration item.
   * 
   * @example
   * dfs.replication
   */
  configItemKey?: string;
  /**
   * @remarks
   * The value of the configuration item.
   * 
   * @example
   * 2
   */
  configItemValue?: string;
  /**
   * @remarks
   * The time when the configuration item was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1628589439114
   */
  createTime?: number;
  /**
   * @remarks
   * Indicates whether the configuration is custom.
   * 
   * @example
   * false
   */
  custom?: boolean;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * dfs.replication description
   */
  description?: string;
  /**
   * @remarks
   * The initial value.
   * 
   * @example
   * 2
   */
  initValue?: string;
  /**
   * @remarks
   * The user who modified the configuration item.
   * 
   * @example
   * 170906468757****
   */
  modifier?: string;
  /**
   * @remarks
   * The ID of the node group.
   * 
   * @example
   * ng-d555335ced5****
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The ID of the node.
   * 
   * @example
   * i-bp18y0ng3qqxog4mw****
   */
  nodeId?: string;
  /**
   * @remarks
   * The time when the configuration item was updated. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1628589439114
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      applicationName: 'ApplicationName',
      configEffectState: 'ConfigEffectState',
      configFileName: 'ConfigFileName',
      configItemKey: 'ConfigItemKey',
      configItemValue: 'ConfigItemValue',
      createTime: 'CreateTime',
      custom: 'Custom',
      description: 'Description',
      initValue: 'InitValue',
      modifier: 'Modifier',
      nodeGroupId: 'NodeGroupId',
      nodeId: 'NodeId',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationName: 'string',
      configEffectState: 'string',
      configFileName: 'string',
      configItemKey: 'string',
      configItemValue: 'string',
      createTime: 'number',
      custom: 'boolean',
      description: 'string',
      initValue: 'string',
      modifier: 'string',
      nodeGroupId: 'string',
      nodeId: 'string',
      updateTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListApplicationConfigsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of application configurations.
   */
  applicationConfigs?: ListApplicationConfigsResponseBodyApplicationConfigs[];
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * 1
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 9E3A7161-EB7B-172B-8D18-FFB06BA3****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      applicationConfigs: 'ApplicationConfigs',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationConfigs: { 'type': 'array', 'itemType': ListApplicationConfigsResponseBodyApplicationConfigs },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.applicationConfigs)) {
      $dara.Model.validateArray(this.applicationConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

