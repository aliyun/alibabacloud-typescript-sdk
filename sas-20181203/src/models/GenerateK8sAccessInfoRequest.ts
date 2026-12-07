// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateK8sAccessInfoRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * None
   * 
   * @deprecated
   */
  aliyunYundunGatewayApiName?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * None
   * 
   * @deprecated
   */
  aliyunYundunGatewayPopName?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * None
   * 
   * @deprecated
   */
  aliyunYundunGatewayProjectName?: string;
  /**
   * @remarks
   * The SLS Logstore for the audit log.
   * 
   * @example
   * audit-cf6baf6afa106eca665296fdf68b65bf
   */
  auditLogStore?: string;
  /**
   * @remarks
   * The Simple Log Service (SLS) project for the audit log.
   * 
   * @example
   * k8s-log-custom-huxintest1018-2
   */
  auditProject?: string;
  /**
   * @remarks
   * The region of the audit log.
   * 
   * @example
   * cn-hangzhou
   */
  auditRegionId?: string;
  /**
   * @remarks
   * The multi-cloud cluster ID generated and synchronized by the server. This parameter is optional. If provided, the cluster must belong to the current trusted tenant and remain valid.
   * 
   * @example
   * cf3824769c85441b4bf3****
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the Kubernetes cluster.
   * 
   * @example
   * test
   */
  clusterName?: string;
  /**
   * @remarks
   * The CPU architecture, which can be the ARM architecture or the x86 architecture.
   * 
   * @example
   * arm
   */
  cpuArch?: string;
  /**
   * @remarks
   * The expected deployment profiles. The server re-verifies the authorization, directory, and actual capabilities.
   */
  deploymentProfileCodes?: string[];
  /**
   * @remarks
   * The expiration time for container access. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1711951508388
   */
  expireDate?: number;
  /**
   * @remarks
   * The ID of the host group.
   * 
   * @example
   * 11341690
   */
  groupId?: number;
  /**
   * @remarks
   * The new multi-cloud policy cloud-k8s-install-v2. If this parameter is omitted, the historical behavior is retained.
   * 
   * @example
   * cloud-k8s-install-v2
   */
  installPolicyVersion?: string;
  /**
   * @remarks
   * The cloud asset provider. Valid values:
   * - **Tencent**
   * - **HUAWEICLOUD**
   * - **Azure**
   * - **AWS** 
   * - **Other cloud assets**
   * 
   * @example
   * Tencent
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      aliyunYundunGatewayApiName: 'AliyunYundunGatewayApiName',
      aliyunYundunGatewayPopName: 'AliyunYundunGatewayPopName',
      aliyunYundunGatewayProjectName: 'AliyunYundunGatewayProjectName',
      auditLogStore: 'AuditLogStore',
      auditProject: 'AuditProject',
      auditRegionId: 'AuditRegionId',
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      cpuArch: 'CpuArch',
      deploymentProfileCodes: 'DeploymentProfileCodes',
      expireDate: 'ExpireDate',
      groupId: 'GroupId',
      installPolicyVersion: 'InstallPolicyVersion',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliyunYundunGatewayApiName: 'string',
      aliyunYundunGatewayPopName: 'string',
      aliyunYundunGatewayProjectName: 'string',
      auditLogStore: 'string',
      auditProject: 'string',
      auditRegionId: 'string',
      clusterId: 'string',
      clusterName: 'string',
      cpuArch: 'string',
      deploymentProfileCodes: { 'type': 'array', 'itemType': 'string' },
      expireDate: 'number',
      groupId: 'number',
      installPolicyVersion: 'string',
      vendor: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.deploymentProfileCodes)) {
      $dara.Model.validateArray(this.deploymentProfileCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

