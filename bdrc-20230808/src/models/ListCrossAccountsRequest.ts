// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCrossAccountsRequest extends $dara.Model {
  /**
   * @remarks
   * The owner of the cross-account management relationship.
   * 
   * @example
   * 123***7890
   */
  crossAccountOwnerId?: number;
  /**
   * @remarks
   * The cross-account management mode.
   * 
   * @example
   * MANUAL
   */
  managementMode?: string;
  /**
   * @remarks
   * The maximum number of results to return.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * cae**********699
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the cross-account management target.
   * 
   * @example
   * 123***7890
   */
  targetId?: string;
  /**
   * @remarks
   * The type of the cross-account management target.
   * 
   * @example
   * ACCOUNT
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      crossAccountOwnerId: 'CrossAccountOwnerId',
      managementMode: 'ManagementMode',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      targetId: 'TargetId',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      crossAccountOwnerId: 'number',
      managementMode: 'string',
      maxResults: 'number',
      nextToken: 'string',
      targetId: 'string',
      targetType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

