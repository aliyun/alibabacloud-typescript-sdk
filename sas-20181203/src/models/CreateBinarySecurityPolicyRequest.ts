// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateBinarySecurityPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster information.
   * 
   * This parameter is required.
   * 
   * @example
   * [{\"ClusterId\":\"cc12429dbb8f644f690b0623fb52b4737\",\"Namespaces\":[\"default\"]},{\"ClusterId\":\"c9f5b93a8da8f4341b774d79fdbcedb3c\",\"Namespaces\":[\"default\"]}]
   */
  clusters?: string;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * mv-test
   */
  name?: string;
  /**
   * @remarks
   * The content of the policy. The value is in JSON format. Valid keys:
   * - **policyMode**: the policy type. Default value: requireAttestor.
   * - **requiredAttestors**: the required attestors.
   * 
   * This parameter is required.
   * 
   * @example
   * {\"PolicyMode\":\"requireAttestor\",\"RequiredAttestors\":[\"test-xcs-04-12-heyuan\"]}
   */
  policy?: string;
  /**
   * @remarks
   * The remarks.
   * > Note: This parameter is actually required. If it is not provided, the API returns InvalidParam (HTTP 400) with the error message The parameter Remark should not be empty.
   * 
   * @example
   * remark test
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member account in the resource folder (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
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
   * 59.82.XXX.XXX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The status of the policy. Valid values:
   * - **enabled**: enables the policy.
   * - **disabled**: disables the policy.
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

