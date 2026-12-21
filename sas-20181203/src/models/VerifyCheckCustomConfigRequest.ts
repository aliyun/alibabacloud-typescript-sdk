// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyCheckCustomConfigRequestCustomCheckConfigCloudAssetInstance extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the asset.
   * 
   * @example
   * i-0jl4mjgl261cfrz5****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * ap-southeast-1
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VerifyCheckCustomConfigRequestCustomCheckConfig extends $dara.Model {
  /**
   * @remarks
   * The definition rule for the custom check item.
   * 
   * @example
   * {"AssociatedData":{"ToDataList":[{"DataName":"ACS_ECS_Instance","PropertyPath":"InstanceId","FromPropertyPath":"InstanceId"}]},"MatchProperty":{"Operator":"AND","MatchProperties":[{"DataName":"ACS_ECS_Disk","PropertyPath":"DiskId","MatchOperator":"EQ","MatchPropertyValue":"testId"}]}}
   */
  checkRule?: string;
  /**
   * @remarks
   * The asset instance used to test the rule.
   */
  cloudAssetInstance?: VerifyCheckCustomConfigRequestCustomCheckConfigCloudAssetInstance;
  /**
   * @remarks
   * The asset subtype of the cloud service.
   * 
   * @example
   * DISK
   */
  instanceSubType?: string;
  /**
   * @remarks
   * The asset type of the cloud service. Valid values:
   * 
   * - **ECS**: cloud server.
   * - **SLB**: load balancing.
   * - **RDS**: RDS database.
   * - **MONGODB**: MongoDB database.
   * - **KVSTORE**: Redis database.
   * - **ACR**: Container Registry (ACR).
   * - **CSK**: Container Service for Kubernetes (CSK).
   * - **VPC**: Virtual Private Cloud (VPC).
   * - **ACTIONTRAIL**: ActionTrail.
   * - **CDN**: Content Delivery Network (CDN).
   * - **CAS**: SSL Certificates Service.
   * - **RDC**: Apsara Devops.
   * - **RAM**: Resource Access Management (RAM).
   * - **DDOS**: distributed denial of service.
   * - **WAF**: Web Application Firewall (WAF).
   * - **OSS**: Object Storage Service (OSS).
   * - **POLARDB**: PolarDB.
   * - **POSTGRESQL**: PostgreSQL.
   * - **MSE**: Microservices Engine (MSE).
   * - **NAS**: File Storage NAS.
   * - **SDDP**: Sensitive Data Discovery and Protection (SDDP).
   * - **EIP**: Elastic IP Address (EIP).
   * 
   * @example
   * ECS
   */
  instanceType?: string;
  /**
   * @remarks
   * The cloud asset vendor. Valid values:
   * - **ALIYUN**: Alibaba Cloud.
   * - **Tencent**: Tencent Cloud.
   * - **HUAWEICLOUD**: Huawei Cloud.
   * - **Azure**: Microsoft Azure.
   * - **AWS**: Amazon Web Services (AWS).
   * 
   * @example
   * ALIYUN
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      checkRule: 'CheckRule',
      cloudAssetInstance: 'CloudAssetInstance',
      instanceSubType: 'InstanceSubType',
      instanceType: 'InstanceType',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkRule: 'string',
      cloudAssetInstance: VerifyCheckCustomConfigRequestCustomCheckConfigCloudAssetInstance,
      instanceSubType: 'string',
      instanceType: 'string',
      vendor: 'string',
    };
  }

  validate() {
    if(this.cloudAssetInstance && typeof (this.cloudAssetInstance as any).validate === 'function') {
      (this.cloudAssetInstance as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VerifyCheckCustomConfigRequestCustomConfigs extends $dara.Model {
  /**
   * @remarks
   * The name of the custom configuration item for the check item. The name is unique within the same check item.
   * 
   * @example
   * IPList
   */
  name?: string;
  /**
   * @remarks
   * The operation type for the custom configuration item of the check item. Set this parameter to DELETE only when deleting the item. Do not set this parameter when creating or updating the item.
   * 
   * @example
   * DELETE
   */
  operation?: string;
  /**
   * @remarks
   * The user-configured value string of the custom configuration item for the check item.
   * 
   * @example
   * 10.12.4.XX
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      operation: 'Operation',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      operation: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VerifyCheckCustomConfigRequestRepairConfigs extends $dara.Model {
  /**
   * @remarks
   * The ID of the repair flow corresponding to the repair operation.
   * 
   * @example
   * 7fec0a3395b345c18f108ffc9fc0****
   */
  flowId?: string;
  /**
   * @remarks
   * The name of the repair parameter for the check item. The name is unique within the same check item.
   * 
   * @example
   * IPLists
   */
  name?: string;
  /**
   * @remarks
   * The operation type for the custom configuration item of the check item. Set this parameter to DELETE only when deleting the item. Do not set this parameter when creating or updating the item.
   * 
   * @example
   * DELETE
   */
  operation?: string;
  /**
   * @remarks
   * The user-configured value string of the repair configuration item for the check item.
   * 
   * @example
   * 172.26.49.XX
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      flowId: 'FlowId',
      name: 'Name',
      operation: 'Operation',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      flowId: 'string',
      name: 'string',
      operation: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VerifyCheckCustomConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * @example
   * 76
   */
  checkId?: number;
  /**
   * @remarks
   * The input parameters for custom check item validation.
   */
  customCheckConfig?: VerifyCheckCustomConfigRequestCustomCheckConfig;
  /**
   * @remarks
   * The list of custom parameter configuration items for the check item.
   */
  customConfigs?: VerifyCheckCustomConfigRequestCustomConfigs[];
  /**
   * @remarks
   * The repair parameters supported by the repair feature of the check item.
   */
  repairConfigs?: VerifyCheckCustomConfigRequestRepairConfigs[];
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The parameter validation type for Threat Detection Service. Valid values:
   * - **REPAIR_CONFIG**: repair and custom parameter validation (default).
   * - **CHECK_ITEM_CONFIG**: custom check item validation.
   * 
   * @example
   * REPAIR_CONFIG
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      customCheckConfig: 'CustomCheckConfig',
      customConfigs: 'CustomConfigs',
      repairConfigs: 'RepairConfigs',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      customCheckConfig: VerifyCheckCustomConfigRequestCustomCheckConfig,
      customConfigs: { 'type': 'array', 'itemType': VerifyCheckCustomConfigRequestCustomConfigs },
      repairConfigs: { 'type': 'array', 'itemType': VerifyCheckCustomConfigRequestRepairConfigs },
      resourceDirectoryAccountId: 'number',
      type: 'string',
    };
  }

  validate() {
    if(this.customCheckConfig && typeof (this.customCheckConfig as any).validate === 'function') {
      (this.customCheckConfig as any).validate();
    }
    if(Array.isArray(this.customConfigs)) {
      $dara.Model.validateArray(this.customConfigs);
    }
    if(Array.isArray(this.repairConfigs)) {
      $dara.Model.validateArray(this.repairConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

