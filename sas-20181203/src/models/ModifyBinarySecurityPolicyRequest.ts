// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyBinarySecurityPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster information.
   * 
   * This parameter is required.
   * 
   * @example
   * [{\"Namespaces\":[\"default\"],\"ClusterId\":\"c9f5b93a8da8f4341b77***********\"},{\"Namespaces\":[\"default\"],\"ClusterId\":\"cc12429dbb8f644f690b0***********\"}]
   */
  clusters?: string;
  /**
   * @remarks
   * The policy name.
   * 
   * This parameter is required. If this parameter is not specified, the service returns InvalidParam (HTTP 400).
   * 
   * @example
   * test-policy-04-11
   */
  name?: string;
  /**
   * @remarks
   * The policy content in JSON format. Valid keys:
   * - **policyMode**: the policy type. Default value: requireAttestor.
   * - **requiredAttestors**: the required attestors.
   * 
   * This parameter is required.
   * 
   * @example
   * {\"PolicyMode\":\"requireAttestor\",\"RequiredAttestors\":[\"test-xcs-04-11-****\"]}
   */
  policy?: string;
  /**
   * @remarks
   * The remark.
   * 
   * This parameter is required. If this parameter is not specified, the service returns InvalidParam (HTTP 400).
   * 
   * @example
   * Remark
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 115.213.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * Settings to enable or disable the policy. Valid values:
   * 
   * - **enabled**: enables the mitigation policies.
   * - **disabled**: disables the mitigation policies.
   * 
   * This parameter is required. If this parameter is not specified, the service returns InvalidParam (HTTP 400).
   * 
   * @example
   * enabled
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      clusters: 'Clusters',
      name: 'Name',
      policy: 'Policy',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      sourceIp: 'SourceIp',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusters: 'string',
      name: 'string',
      policy: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      sourceIp: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

