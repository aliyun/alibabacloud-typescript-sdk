// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEgressProxyGatewaysRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key. The key can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * testKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value. The value can be up to 256 characters in length and cannot contain `http://` or `https://`.
   * 
   * @example
   * testValue
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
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

export class ListEgressProxyGatewaysRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the egress proxy configurations.
   */
  egressProxyConfigurationIds?: string[];
  /**
   * @remarks
   * The IDs of the egress proxy gateway instances.
   */
  egressProxyGatewayIds?: string[];
  /**
   * @remarks
   * The names of the egress proxy gateway instances.
   */
  egressProxyGatewayNames?: string[];
  /**
   * @remarks
   * The maximum number of entries to return per page during paging for a paged query. Valid values: 1 to 1000. Default value: 20.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to retrieve the next page of results. Valid values:
   * 
   * - Leave this parameter empty for the first query or when no subsequent query is required.
   * - If a subsequent query is required, set this parameter to the NextToken value returned from the previous API call.
   * 
   * @example
   * FFmyTO70tTpLG6I4FmYAXGKPd****
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfm4jcyx5e****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The number of entries to skip during paging for a paged query. The value must be greater than or equal to 0. Default value: 0.
   * 
   * @example
   * 0
   */
  skip?: number;
  /**
   * @remarks
   * Filters the results by the instance status. Valid values:
   * 
   * - **Provisioning**: The instance is being created.
   * 
   * - **Active**: The instance is running.
   * 
   * - **Configuring**: The instance is being reconfigured.
   * 
   * - **Inactive**: The instance is stopped.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The list of tags used to filter the results.
   */
  tag?: ListEgressProxyGatewaysRequestTag[];
  /**
   * @remarks
   * The IDs of the virtual private clouds (VPCs) to which the instances belong.
   */
  vpcIds?: string[];
  static names(): { [key: string]: string } {
    return {
      egressProxyConfigurationIds: 'EgressProxyConfigurationIds',
      egressProxyGatewayIds: 'EgressProxyGatewayIds',
      egressProxyGatewayNames: 'EgressProxyGatewayNames',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      resourceGroupId: 'ResourceGroupId',
      skip: 'Skip',
      status: 'Status',
      tag: 'Tag',
      vpcIds: 'VpcIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressProxyConfigurationIds: { 'type': 'array', 'itemType': 'string' },
      egressProxyGatewayIds: { 'type': 'array', 'itemType': 'string' },
      egressProxyGatewayNames: { 'type': 'array', 'itemType': 'string' },
      maxResults: 'number',
      nextToken: 'string',
      resourceGroupId: 'string',
      skip: 'number',
      status: 'string',
      tag: { 'type': 'array', 'itemType': ListEgressProxyGatewaysRequestTag },
      vpcIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.egressProxyConfigurationIds)) {
      $dara.Model.validateArray(this.egressProxyConfigurationIds);
    }
    if(Array.isArray(this.egressProxyGatewayIds)) {
      $dara.Model.validateArray(this.egressProxyGatewayIds);
    }
    if(Array.isArray(this.egressProxyGatewayNames)) {
      $dara.Model.validateArray(this.egressProxyGatewayNames);
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    if(Array.isArray(this.vpcIds)) {
      $dara.Model.validateArray(this.vpcIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

