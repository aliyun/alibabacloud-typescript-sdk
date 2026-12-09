// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePoliciesV2RequestAccounts extends $dara.Model {
  /**
   * @remarks
   * The name of the RAM role created in the account whose resources need to be backed up.
   * 
   * @example
   * hbrcrossrole
   */
  crossAccountRoleName?: string;
  /**
   * @remarks
   * The account association type, which is used to distinguish between the current account and cross-account scenarios.
   * 
   * @example
   * CROSS_ACCOUNT_BY_RD
   */
  crossAccountType?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID of the account whose resources need to be backed up.
   * 
   * @example
   * 1234567890123456
   */
  crossAccountUserId?: number;
  static names(): { [key: string]: string } {
    return {
      crossAccountRoleName: 'CrossAccountRoleName',
      crossAccountType: 'CrossAccountType',
      crossAccountUserId: 'CrossAccountUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      crossAccountRoleName: 'string',
      crossAccountType: 'string',
      crossAccountUserId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePoliciesV2Request extends $dara.Model {
  /**
   * @remarks
   * The scope of accounts to which the policy applies.
   * 
   * @example
   * SPECIFIED_ACCOUNT
   */
  accountScope?: string;
  /**
   * @remarks
   * The list of account information specified when querying policies.
   */
  accounts?: DescribePoliciesV2RequestAccounts[];
  /**
   * @remarks
   * The maximum number of entries to return for a single request.
   * 
   * Valid values: 10 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to retrieve the next page of policies.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the policy.
   * 
   * @example
   * po-000************2l6
   */
  policyId?: string;
  /**
   * @remarks
   * The scope used to filter rules when querying policies.
   * 
   * @example
   * BACKUP
   */
  ruleScope?: string;
  static names(): { [key: string]: string } {
    return {
      accountScope: 'AccountScope',
      accounts: 'Accounts',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      policyId: 'PolicyId',
      ruleScope: 'RuleScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountScope: 'string',
      accounts: { 'type': 'array', 'itemType': DescribePoliciesV2RequestAccounts },
      maxResults: 'number',
      nextToken: 'string',
      policyId: 'string',
      ruleScope: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.accounts)) {
      $dara.Model.validateArray(this.accounts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

