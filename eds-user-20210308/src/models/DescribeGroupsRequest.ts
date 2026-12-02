// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGroupsRequest extends $dara.Model {
  /**
   * @remarks
   * > This parameter is not publicly available.
   * 
   * @example
   * ENTERPRISE
   */
  bizType?: string;
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * Specifies whether to exclude user groups that are associated with a logon policy.
   */
  excludeAttachedLoginPolicyGroups?: boolean;
  /**
   * @remarks
   * The ID of the user group.
   * 
   * @example
   * ug-16nf7xxh4o9gc****
   */
  groupId?: string;
  /**
   * @remarks
   * The name of the user group.
   * 
   * @example
   * TestGroup
   */
  groupName?: string;
  /**
   * @remarks
   * The ID of the identity provider used to filter user groups.
   * 
   * @example
   * idp-hlyexfvwert9m8****
   */
  idpId?: string;
  /**
   * @remarks
   * The ID of the logon policy used to filter user groups.
   * 
   * @example
   * up-example123456****
   */
  loginPolicyId?: string;
  /**
   * @remarks
   * The page number for paging in a paged query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size Settings for paging in a paged query. Maximum value: 100. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * > This parameter is not publicly available.
   * 
   * @example
   * co-0esnf80jab***
   */
  solutionId?: string;
  /**
   * @remarks
   * Specifies whether file approval is enabled.
   * 
   * @example
   * false
   */
  transferFileNeedApproval?: boolean;
  static names(): { [key: string]: string } {
    return {
      bizType: 'BizType',
      businessChannel: 'BusinessChannel',
      excludeAttachedLoginPolicyGroups: 'ExcludeAttachedLoginPolicyGroups',
      groupId: 'GroupId',
      groupName: 'GroupName',
      idpId: 'IdpId',
      loginPolicyId: 'LoginPolicyId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      solutionId: 'SolutionId',
      transferFileNeedApproval: 'TransferFileNeedApproval',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizType: 'string',
      businessChannel: 'string',
      excludeAttachedLoginPolicyGroups: 'boolean',
      groupId: 'string',
      groupName: 'string',
      idpId: 'string',
      loginPolicyId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      solutionId: 'string',
      transferFileNeedApproval: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

