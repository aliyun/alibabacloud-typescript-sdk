// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePoliciesV2ShrinkRequest extends $dara.Model {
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
  accountsShrink?: string;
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
      accountsShrink: 'Accounts',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      policyId: 'PolicyId',
      ruleScope: 'RuleScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountScope: 'string',
      accountsShrink: 'string',
      maxResults: 'number',
      nextToken: 'string',
      policyId: 'string',
      ruleScope: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

