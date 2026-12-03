// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteCheckPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The array of policies to delete.
   * 
   * This parameter is required.
   */
  policyIds?: number[];
  /**
   * @remarks
   * The policy type of the custom check item rule. Valid values:
   * - **STANDARD**: standard
   * - **REQUIREMENT**: requirement
   * - **SECTION**: section
   * 
   * This parameter is required.
   * 
   * @example
   * STANDARD
   */
  policyType?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      policyIds: 'PolicyIds',
      policyType: 'PolicyType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      policyIds: { 'type': 'array', 'itemType': 'number' },
      policyType: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.policyIds)) {
      $dara.Model.validateArray(this.policyIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

