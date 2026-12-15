// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpsertCollectionPolicyRequestCentralizeConfig extends $dara.Model {
  /**
   * @remarks
   * The destination Logstore for centralized shipping. The region of the Logstore must be the same as the value of destRegion, and the Logstore must belong to the destProject project.
   * 
   * @example
   * your-sls-logstore-in-beijing
   */
  destLogstore?: string;
  /**
   * @remarks
   * The destination project for centralized shipping. The region of the project must be the same as the value of destRegion.
   * 
   * @example
   * your-sls-project-in-beijing
   */
  destProject?: string;
  /**
   * @remarks
   * The destination region for centralized shipping.
   * 
   * @example
   * cn-beijing
   */
  destRegion?: string;
  /**
   * @remarks
   * The data retention period in days for the destination Logstore of centralized shipping. This parameter takes effect only when the destination Logstore does not exist and is created for the first time.
   * 
   * @example
   * 7
   */
  destTTL?: number;
  static names(): { [key: string]: string } {
    return {
      destLogstore: 'destLogstore',
      destProject: 'destProject',
      destRegion: 'destRegion',
      destTTL: 'destTTL',
    };
  }

  static types(): { [key: string]: any } {
    return {
      destLogstore: 'string',
      destProject: 'string',
      destRegion: 'string',
      destTTL: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpsertCollectionPolicyRequestDataConfig extends $dara.Model {
  /**
   * @remarks
   * The region to which global logs are collected. This parameter can be configured only when the log type is a global log type. For example, when productCode is sls, this parameter specifies the region to which global logs are collected during the initial configuration.
   * 
   * @example
   * cn-beijing
   */
  dataRegion?: string;
  static names(): { [key: string]: string } {
    return {
      dataRegion: 'dataRegion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataRegion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpsertCollectionPolicyRequestPolicyConfig extends $dara.Model {
  /**
   * @remarks
   * The collection of instance IDs. This parameter takes effect only when resourceMode is set to instanceMode. Only instances whose IDs are in this collection are collected.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The collection of regions to which the instances belong. This parameter takes effect only when resourceMode is set to attributeMode and supports wildcards. If this parameter is an empty array, no region-based filtering is applied, and all instances meet this filtering condition. Otherwise, only instances in the specified regions are collected. This parameter and resourceTags work together. An instance is collected only when it meets both conditions.
   */
  regions?: string[];
  /**
   * @remarks
   * The resource collection mode. If this parameter is set to all, all instances under the account are collected to the default Logstore. If this parameter is set to attributeMode, filtering is performed based on the region property and resource tags of the instances. If this parameter is set to instanceMode, filtering is performed based on the instance IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * all
   */
  resourceMode?: string;
  /**
   * @remarks
   * The resource tags. This parameter takes effect only when resourceMode is set to attributeMode. If this parameter is empty, no tag-based filtering is applied, and all instances meet this filtering condition. Otherwise, only instances that match all the specified resource tags are collected. This parameter and regions work together. An instance is collected only when it meets both conditions.
   * 
   * @example
   * {"tag1":"value1","tag2":"value2"}
   */
  resourceTags?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      instanceIds: 'instanceIds',
      regions: 'regions',
      resourceMode: 'resourceMode',
      resourceTags: 'resourceTags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      regions: { 'type': 'array', 'itemType': 'string' },
      resourceMode: 'string',
      resourceTags: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    if(Array.isArray(this.regions)) {
      $dara.Model.validateArray(this.regions);
    }
    if(this.resourceTags) {
      $dara.Model.validateMap(this.resourceTags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpsertCollectionPolicyRequestResourceDirectory extends $dara.Model {
  /**
   * @remarks
   * The account group type in the resource directory. Supports the all mode and the custom mode.
   * 
   * @example
   * all,custom
   */
  accountGroupType?: string;
  /**
   * @remarks
   * The list of member accounts when the resource directory is configured in custom mode.
   */
  members?: string[];
  static names(): { [key: string]: string } {
    return {
      accountGroupType: 'accountGroupType',
      members: 'members',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountGroupType: 'string',
      members: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.members)) {
      $dara.Model.validateArray(this.members);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpsertCollectionPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The centralized shipping configuration.
   */
  centralizeConfig?: UpsertCollectionPolicyRequestCentralizeConfig;
  /**
   * @remarks
   * Specifies whether to enable centralized shipping. Default value: false.
   * 
   * @example
   * false
   */
  centralizeEnabled?: boolean;
  /**
   * @remarks
   * The log type code.
   * 
   * This parameter is required.
   * 
   * @example
   * access_log
   */
  dataCode?: string;
  /**
   * @remarks
   * The data configuration. This parameter can be configured only when the log type is a global log type. For example, when productCode is sls, this parameter specifies the region to which global logs are collected during the initial configuration.
   */
  dataConfig?: UpsertCollectionPolicyRequestDataConfig;
  /**
   * @remarks
   * Specifies whether to enable the feature.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The collection rule configuration.
   * 
   * This parameter is required.
   */
  policyConfig?: UpsertCollectionPolicyRequestPolicyConfig;
  /**
   * @remarks
   * The policy name. The name must meet the following rules:
   * - The name can contain only lowercase letters, digits, hyphens (-), and underscores (_).
   * - The name must start with a letter.
   * - The name must be 3 to 63 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * your_log_policy
   */
  policyName?: string;
  /**
   * @remarks
   * The product code.
   * 
   * This parameter is required.
   * 
   * @example
   * oss
   */
  productCode?: string;
  /**
   * @remarks
   * The resource directory configuration. The account must have Resource Directory enabled and act as the management account or a delegated administrator.
   */
  resourceDirectory?: UpsertCollectionPolicyRequestResourceDirectory;
  static names(): { [key: string]: string } {
    return {
      centralizeConfig: 'centralizeConfig',
      centralizeEnabled: 'centralizeEnabled',
      dataCode: 'dataCode',
      dataConfig: 'dataConfig',
      enabled: 'enabled',
      policyConfig: 'policyConfig',
      policyName: 'policyName',
      productCode: 'productCode',
      resourceDirectory: 'resourceDirectory',
    };
  }

  static types(): { [key: string]: any } {
    return {
      centralizeConfig: UpsertCollectionPolicyRequestCentralizeConfig,
      centralizeEnabled: 'boolean',
      dataCode: 'string',
      dataConfig: UpsertCollectionPolicyRequestDataConfig,
      enabled: 'boolean',
      policyConfig: UpsertCollectionPolicyRequestPolicyConfig,
      policyName: 'string',
      productCode: 'string',
      resourceDirectory: UpsertCollectionPolicyRequestResourceDirectory,
    };
  }

  validate() {
    if(this.centralizeConfig && typeof (this.centralizeConfig as any).validate === 'function') {
      (this.centralizeConfig as any).validate();
    }
    if(this.dataConfig && typeof (this.dataConfig as any).validate === 'function') {
      (this.dataConfig as any).validate();
    }
    if(this.policyConfig && typeof (this.policyConfig as any).validate === 'function') {
      (this.policyConfig as any).validate();
    }
    if(this.resourceDirectory && typeof (this.resourceDirectory as any).validate === 'function') {
      (this.resourceDirectory as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

